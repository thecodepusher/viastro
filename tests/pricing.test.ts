import assert from "node:assert/strict";
import { test } from "node:test";
import {
  calculateInWorkingHours,
  calculateRentalDays,
  calculateReservationPrice,
  meetsMinimumRental,
} from "@/lib/helpers";
import {
  managerRentalPrice,
  tiersFromQuotes,
} from "@/lib/manager-prices.server";
import { resolvePromoCode } from "@/constants/promo-codes";
import { fullProtection, type TransformedCar } from "@/lib/api-cars";

const car = {
  aditionalEquipment: [
    {
      ...fullProtection,
      price: 12.99,
      depositeDiscount: 250,
      perDay: true,
      maxPerDays: null,
    },
  ],
} as unknown as TransformedCar;

test("dani se broje kao u manageru: novi dan tek posle sat vremena", () => {
  const days = (dropoffDate: string, dropoffTime: string) =>
    calculateRentalDays("2027-02-01", "10:00", dropoffDate, dropoffTime);
  assert.equal(days("2027-02-01", "10:30"), 1);
  assert.equal(days("2027-02-02", "10:00"), 1);
  assert.equal(days("2027-02-02", "11:00"), 1);
  assert.equal(days("2027-02-02", "11:30"), 2);
  assert.equal(days("2027-02-03", "11:00"), 2);
  assert.equal(days("2027-02-08", "11:00"), 7);
  assert.equal(days("2027-02-08", "11:30"), 8);
});

test("cenovnik se slaze iz managerovih cena za razne duzine najma", () => {
  const daily: Record<number, number> = {
    1: 75, 2: 75, 3: 70, 7: 70, 8: 65, 15: 65, 16: 60, 29: 60, 30: 55,
  };
  const quotes = new Map(
    Object.entries(daily).map(([days, price]) => [
      Number(days),
      new Map([["16", price]]),
    ]),
  );
  assert.deepEqual(tiersFromQuotes(quotes, "16"), [
    { from: 1, to: 2, price: 75 },
    { from: 3, to: 7, price: 70 },
    { from: 8, to: 15, price: 65 },
    { from: 16, to: 29, price: 60 },
    { from: 30, to: null, price: 55 },
  ]);
});

test("vozilo bez cene za neku duzinu najma nema cenovnik", () => {
  const quotes = new Map([
    [1, new Map([["16", 75]])],
    [3, new Map([["16", 70]])],
  ]);
  assert.equal(tiersFromQuotes(quotes, "16"), null);
  assert.equal(tiersFromQuotes(new Map(), "16"), null);
});

test("najkraci najam je pola sata", () => {
  assert.equal(
    meetsMinimumRental("2026-06-01", "10:00", "2026-06-01", "10:30"),
    true,
  );
  assert.equal(
    meetsMinimumRental("2026-06-01", "10:00", "2026-06-01", "10:00"),
    false,
  );
});

test("van radnog vremena se naplacuje posebno za preuzimanje i vracanje", () => {
  // 2026-06-01 je ponedeljak, 2026-06-07 je nedelja
  const during = calculateInWorkingHours(
    "2026-06-02T12:00:00",
    "2026-06-01T12:00:00",
    "17:00",
    "08:00",
  );
  assert.equal(during.priceForOffHours, 0);

  const outside = calculateInWorkingHours(
    "2026-06-07T12:00:00",
    "2026-06-01T12:00:00",
    "10:00",
    "20:00",
  );
  assert.equal(outside.priceForOffHours, 40);
});

test("Full Protection se naplacuje po danu i smanjuje depozit", () => {
  const result = calculateReservationPrice({
    car,
    days: 2,
    idExtras: String(fullProtection.id),
    priceForOffHours: 20,
    langCode: "sr",
    carPrice: 180,
  });
  assert.equal(result.carPrice, 180);
  assert.equal(result.price.toFixed(2), "225.98");
  assert.equal(result.depositeDiscount, 250);
});

test("naplata ide samo po ceni iz managera", () => {
  const quote = { days: 3, totals: { "16": 210 } };
  assert.deepEqual(managerRentalPrice(quote, "16"), { days: 3, carPrice: 210 });
  // Bez cene iz managera nema naplate, ni po nekoj rezervnoj ceni.
  assert.equal(managerRentalPrice(quote, "10"), null);
  assert.equal(managerRentalPrice(null, "16"), null);
  assert.equal(managerRentalPrice({ days: 3, totals: { "16": 0 } }, "16"), null);
  assert.equal(managerRentalPrice({ days: 0, totals: { "16": 210 } }, "16"), null);
});

test("promo kod daje 10% bez obzira na velika slova i razmake", () => {
  const promo = resolvePromoCode("  BARBER10 ", 199.99);
  assert.equal(promo.valid, true);
  assert.equal(promo.discountedPrice, 179.99);
  assert.equal(promo.discountAmount, 20);
});

test("nevazeci promo kod ne menja cenu", () => {
  for (const code of ["", "nepostojeci", undefined, null]) {
    const promo = resolvePromoCode(code, 200);
    assert.equal(promo.valid, false);
    assert.equal(promo.discountedPrice, 200);
  }
});
