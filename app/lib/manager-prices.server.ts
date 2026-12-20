/**
 * Cene najma iz managera. Samo za server: šalje upite manageru i mejl kancelariji.
 *
 * Manager nema poziv za cenovnik, pa se cenovnik po danima slaže iz upita za više
 * dužina najma. Ne postoje rezervne cene u kodu: vozilo bez cene na sajtu piše
 * "Cena na upit", ne može da se rezerviše, a office@viastro.rs dobija mejl.
 */
import { format } from "date-fns";
import {
  ALLOWED_CAR_IDS,
  transformApiCars,
  type ApiAllModelsResponse,
  type DayPriceTier,
  type TransformedCar,
} from "./api-cars";
import { sendMissingPriceEmail } from "./email";
import { managerRequest } from "./manager-api";
import type { BaseLocale } from "@/locales/base-locale";

type QuotedRentals = {
  days: number;
  totals: Record<string, number>;
};

export type ManagerRentalPrice = { days: number; carPrice: number };

/**
 * Manager's price for the exact rental period. Null when the manager did not price
 * the car for these dates (booked, or no price list), and then nothing may be charged.
 */
export function managerRentalPrice(
  quote: QuotedRentals | null,
  carId: string,
): ManagerRentalPrice | null {
  const total = quote?.totals[carId];
  if (!quote || total == null || !(total > 0) || !(quote.days > 0)) return null;
  return { days: quote.days, carPrice: total };
}

const PRICE_TIER_CACHE_MS = 30 * 60 * 1000;
/** After 30 minutes old tiers are still shown while new ones load, for at most this long. */
const PRICE_TIER_STALE_MS = 2 * 60 * 60 * 1000;
/** Manager unreachable: retry sooner, and show no prices meanwhile. */
const PRICE_TIER_RETRY_MS = 2 * 60 * 1000;
const PROBE_DAYS = [1, 2, 3, 7, 8, 15, 16, 29, 30];
const PROBE_WEEKS = [3, 8, 16, 26, 52];
// Manager slows down parallel requests (about 1 s each), one at a time is fastest.
const PROBE_CONCURRENCY = 1;
const ALERT_INTERVAL_MS = 24 * 60 * 60 * 1000;

let priceTierCache: {
  expires: number;
  staleUntil: number;
  tiers: Record<string, DayPriceTier[]>;
} | null = null;
let priceTierInflight: Promise<Record<string, DayPriceTier[]>> | null = null;
const missingPriceAlerts = new Map<string, number>();

function managerDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}/${month}/${date.getFullYear()}`;
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function probeStart(weeksAhead: number): Date {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + weeksAhead * 7);
  const day = date.getDay();
  const toMonday = day === 0 ? 1 : day === 1 ? 0 : 8 - day;
  date.setDate(date.getDate() + toMonday);
  return date;
}

async function quoteModels(
  start: Date,
  days: number,
): Promise<Map<string, number> | null> {
  try {
    const response = await managerRequest({
      action: "get_available_models",
      date_from: `${managerDate(start)} 10:00`,
      date_to: `${managerDate(addDays(start, days))} 10:00`,
    });

    if (!response.ok) return null;
    const data = await response.json();
    if (!Array.isArray(data?.available_models) || data.days !== days) return null;

    const totals = new Map<string, number>();
    for (const model of data.available_models) {
      const total = Number(model.price);
      if (!Number.isFinite(total) || total <= 0) continue;
      totals.set(String(model.id), Math.round((total / days) * 100) / 100);
    }
    return totals;
  } catch {
    return null;
  }
}

async function mapPool<T>(
  items: T[],
  limit: number,
  task: (item: T) => Promise<void>,
): Promise<void> {
  let next = 0;
  const workers = Array.from(
    { length: Math.min(limit, items.length) },
    async () => {
      while (next < items.length) {
        const index = next;
        next += 1;
        await task(items[index]);
      }
    },
  );
  await Promise.all(workers);
}

function ratesDiffer(
  left: Map<string, number>,
  right: Map<string, number>,
): boolean {
  for (const [id, daily] of left) {
    const other = right.get(id);
    if (other != null && other !== daily) return true;
  }
  return false;
}

/** Builds day tiers for one car. Null unless the car was priced for every probed length. */
export function tiersFromQuotes(
  quotes: Map<number, Map<string, number>>,
  carId: string,
): DayPriceTier[] | null {
  if (PROBE_DAYS.some((days) => !quotes.get(days)?.has(carId))) return null;

  const samples = [...quotes.entries()]
    .flatMap(([days, totals]) => {
      const daily = totals.get(carId);
      return daily == null ? [] : [{ days, daily }];
    })
    .sort((a, b) => a.days - b.days);

  const tiers: DayPriceTier[] = [];
  for (const sample of samples) {
    const last = tiers[tiers.length - 1];
    if (!last || last.price !== sample.daily) {
      if (last) last.to = sample.days - 1;
      tiers.push({ from: sample.days, to: sample.days, price: sample.daily });
    } else {
      last.to = sample.days;
    }
  }

  const last = tiers[tiers.length - 1];
  if (last) last.to = null;
  return tiers;
}

async function collectDayQuotes(
  start: Date,
): Promise<Map<number, Map<string, number>>> {
  const quotes = new Map<number, Map<string, number>>();

  await mapPool(PROBE_DAYS, PROBE_CONCURRENCY, async (days) => {
    const quote = await quoteModels(start, days);
    if (quote) quotes.set(days, quote);
  });

  // A price change between two probed lengths that are not neighbours: find where it starts.
  for (let attempt = 0; attempt < 12; attempt++) {
    const sorted = [...quotes.keys()].sort((a, b) => a - b);
    let midpoint: number | null = null;

    for (let index = 1; index < sorted.length; index++) {
      const left = sorted[index - 1];
      const right = sorted[index];
      if (right <= left + 1) continue;
      const leftQuote = quotes.get(left);
      const rightQuote = quotes.get(right);
      if (!leftQuote || !rightQuote || !ratesDiffer(leftQuote, rightQuote)) {
        continue;
      }
      const middle = Math.floor((left + right) / 2);
      if (middle === left || middle === right || quotes.has(middle)) continue;
      midpoint = middle;
      break;
    }

    if (midpoint == null) break;
    const quote = await quoteModels(start, midpoint);
    if (!quote) break;
    quotes.set(midpoint, quote);
  }

  return quotes;
}

/**
 * Manager has no price list endpoint, so tiers are read from quotes for several rental
 * lengths. A booked car is left out of quotes, so later periods are tried, up to a year.
 */
async function loadApiDayPriceTiers(): Promise<Record<string, DayPriceTier[]>> {
  const tiers: Record<string, DayPriceTier[]> = {};
  let managerAnswered = false;

  for (const [index, weeks] of PROBE_WEEKS.entries()) {
    const missing = ALLOWED_CAR_IDS.filter((carId) => !tiers[carId]);
    if (missing.length === 0) break;

    const start = probeStart(weeks);
    if (index > 0) {
      const probe = await quoteModels(start, PROBE_DAYS[PROBE_DAYS.length - 1]);
      if (!probe) continue;
      managerAnswered = true;
      if (!missing.some((carId) => probe.has(carId))) continue;
    }

    const quotes = await collectDayQuotes(start);
    if (quotes.size > 0) managerAnswered = true;
    for (const carId of missing) {
      const built = tiersFromQuotes(quotes, carId);
      if (built) tiers[carId] = built;
    }
  }

  // Manager down: no prices and no alert, since nothing is missing in the manager.
  if (!managerAnswered) {
    const expires = Date.now() + PRICE_TIER_RETRY_MS;
    priceTierCache = { expires, staleUntil: expires, tiers: {} };
    return {};
  }

  priceTierCache = {
    expires: Date.now() + PRICE_TIER_CACHE_MS,
    staleUntil: Date.now() + PRICE_TIER_STALE_MS,
    tiers,
  };
  await alertMissingPrices(ALLOWED_CAR_IDS.filter((carId) => !tiers[carId]));
  return tiers;
}

async function alertMissingPrices(carIds: string[]): Promise<void> {
  const now = Date.now();
  const due = carIds.filter(
    (carId) => now - (missingPriceAlerts.get(carId) ?? 0) >= ALERT_INTERVAL_MS,
  );
  if (due.length === 0) return;

  try {
    const models: ApiAllModelsResponse = await (
      await managerRequest({ action: "get_all_models" })
    ).json();
    await sendMissingPriceEmail({
      cars: due.map((carId) => {
        const model = models.find((item) => item.id === carId);
        return {
          id: carId,
          name: model ? `${model.brand_name} ${model.model_name}` : `ID ${carId}`,
        };
      }),
      checkedUntil: managerDate(probeStart(PROBE_WEEKS[PROBE_WEEKS.length - 1])),
    });
    for (const carId of due) missingPriceAlerts.set(carId, now);
  } catch (error) {
    console.error("Failed to send missing price email:", error);
  }
}

function refreshDayPriceTiers(): Promise<Record<string, DayPriceTier[]>> {
  priceTierInflight ??= loadApiDayPriceTiers()
    .catch(() => ({}))
    .finally(() => {
      priceTierInflight = null;
    });
  return priceTierInflight;
}

/**
 * Day tiers per car from the manager, cached for 30 minutes. Cars without tiers are
 * absent. Building them takes several seconds, so after 30 minutes the old tiers are
 * returned at once while new ones load in the background.
 */
export async function getDayPriceTiers(): Promise<
  Record<string, DayPriceTier[]>
> {
  const now = Date.now();
  if (priceTierCache && now < priceTierCache.expires) {
    return priceTierCache.tiers;
  }
  if (priceTierCache && now < priceTierCache.staleUntil) {
    void refreshDayPriceTiers();
    return priceTierCache.tiers;
  }
  return refreshDayPriceTiers();
}

export async function fetchQuotedRentalTotals(
  pickupDate: string,
  pickupTime: string,
  dropoffDate: string,
  dropoffTime: string,
): Promise<QuotedRentals | null> {
  try {
    const response = await managerRequest({
      action: "get_available_models",
      date_from: `${format(new Date(pickupDate), "dd/MM/yyyy")} ${pickupTime}`,
      date_to: `${format(new Date(dropoffDate), "dd/MM/yyyy")} ${dropoffTime}`,
    });
    if (!response.ok) return null;
    const data = await response.json();
    if (!Array.isArray(data?.available_models) || !Number.isFinite(data.days)) {
      return null;
    }

    const totals: Record<string, number> = {};
    for (const model of data.available_models) {
      const total = Number(model.price);
      if (!Number.isFinite(total) || total <= 0) continue;
      totals[String(model.id)] = total;
    }
    return { days: data.days, totals };
  } catch {
    return null;
  }
}

export async function fetchAllCarModels(
  lang: BaseLocale,
): Promise<TransformedCar[]> {
  const res = await managerRequest({ action: "get_all_models" });

  const apiResponse: ApiAllModelsResponse = await res.json();
  // Bez cenovnika po danima: naplata ide po upitu za tačne datume.
  return transformApiCars(apiResponse, lang);
}
