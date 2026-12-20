import {
  wokringHours,
  PRICE_FOR_PICKUP_OFF_HOURS,
  getAditionalEquipment,
  locations,
  type LocaleTypes,
} from "./data";
import { differenceInMinutes, set } from "date-fns";
import type { TransformedCar } from "./api-cars";

export type WorkingHoursCheck = {
  notInWorkingHours: boolean;
  priceForOffHours: number;
  pickupOutsideHours: boolean;
  dropoffOutsideHours: boolean;
};

function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return Number.NaN;
  return hours * 60 + minutes;
}

function isInWorkingHours(day: number, time: string): boolean {
  const hours = wokringHours[day];
  if (!hours) return false;

  const value = timeToMinutes(time);
  if (!Number.isFinite(value)) return false;

  return value >= timeToMinutes(hours.from) && value <= timeToMinutes(hours.to);
}

export function calculateInWorkingHours(
  dropoffDate: string,
  pickupDate: string,
  dropoffTime: string,
  pickupTime: string,
): WorkingHoursCheck {
  const dropoffOutsideHours = !isInWorkingHours(
    new Date(dropoffDate).getDay(),
    dropoffTime,
  );
  const pickupOutsideHours = !isInWorkingHours(
    new Date(pickupDate).getDay(),
    pickupTime,
  );
  const outsideCount =
    Number(pickupOutsideHours) + Number(dropoffOutsideHours);

  return {
    notInWorkingHours: outsideCount > 0,
    priceForOffHours: PRICE_FOR_PICKUP_OFF_HOURS * outsideCount,
    pickupOutsideHours,
    dropoffOutsideHours,
  };
}

export const MIN_RENTAL_MINUTES = 30;

function dateAtTime(date: Date, time: string): Date {
  const [hours, minutes] = time.split(":").map((part) => parseInt(part, 10));
  return set(date, {
    hours: Number.isFinite(hours) ? hours : 0,
    minutes: Number.isFinite(minutes) ? minutes : 0,
    seconds: 0,
    milliseconds: 0,
  });
}

export function rentalMinutesBetween(
  pickupDate: Date,
  pickupTime: string,
  dropoffDate: Date,
  dropoffTime: string,
): number {
  return differenceInMinutes(
    dateAtTime(dropoffDate, dropoffTime),
    dateAtTime(pickupDate, pickupTime),
  );
}

export function meetsMinimumRental(
  pickupDate: string,
  pickupTime: string,
  dropoffDate: string,
  dropoffTime: string,
): boolean {
  return (
    rentalMinutesBetween(
      new Date(pickupDate),
      pickupTime,
      new Date(dropoffDate),
      dropoffTime,
    ) >= MIN_RENTAL_MINUTES
  );
}

/** Manager counts a started day only after a 60-minute grace period. */
export const RENTAL_GRACE_MINUTES = 60;

export function calculateRentalDays(
  pickupDate: string,
  pickupTime: string,
  dropoffDate: string,
  dropoffTime: string,
): number {
  const minutes = rentalMinutesBetween(
    new Date(pickupDate),
    pickupTime,
    new Date(dropoffDate),
    dropoffTime,
  );
  if (minutes <= 0) return 0;
  return Math.max(1, Math.ceil((minutes - RENTAL_GRACE_MINUTES) / 1440));
}

export function calculateReservationPrice(params: {
  car: TransformedCar;
  days: number;
  idExtras: string | null | undefined;
  priceForOffHours: number;
  langCode: LocaleTypes;
  carPrice: number;
}): {
  price: number;
  carPrice: number;
  depositeDiscount: number;
  extras: Array<{ id: number; name: string; price: number; perDay: boolean }>;
} {
  const { car, days, idExtras, priceForOffHours, langCode, carPrice } = params;

  let price = 0;
  let depositeDiscount = 0;
  const extras: Array<{
    id: number;
    name: string;
    price: number;
    perDay: boolean;
  }> = [];

  price += carPrice;

  if (priceForOffHours > 0) {
    price += priceForOffHours;
  }

  if (idExtras) {
    const ae = [...car.aditionalEquipment, ...getAditionalEquipment(langCode)];

    idExtras
      .split(",")
      .map((x) => +x)
      .forEach((x) => {
        const a = ae.find((a) => a.id == x);
        if (!a) {
          return;
        }

        depositeDiscount += a.depositeDiscount;
        let aPrice = 0;

        if (a.perDay) {
          if (a.maxPerDays && a.maxPerDays < days) {
            aPrice = a.price * a.maxPerDays;
          } else {
            aPrice = days * a.price;
          }
        } else {
          aPrice = a.price;
        }

        price += aPrice;
        extras.push({ ...a, price: aPrice });
      });
  }

  return {
    price,
    carPrice,
    depositeDiscount,
    extras,
  };
}

export function getReservationDataFromCookies(cookie: Record<string, any>): {
  carId: string;
  pickupDate: string;
  pickupTime: string;
  dropoffDate: string;
  dropoffTime: string;
  pickUpLocation: string;
  dropOffLocation: string;
  extras: string | null;
  pickup: (typeof locations)[number] | undefined;
  dropOff: (typeof locations)[number] | undefined;
} {
  return {
    carId: cookie.carId,
    pickupDate: cookie.pickUpDate,
    pickupTime: cookie.pickUpTime,
    dropoffDate: cookie.dropOffDate,
    dropoffTime: cookie.dropOffTime,
    pickUpLocation: cookie.pickUpLocation,
    dropOffLocation: cookie.dropOffLocation,
    extras: cookie.extras as string | null,
    pickup: locations.find((x) => x.id === +cookie.pickUpLocation),
    dropOff: locations.find((x) => x.id === +cookie.dropOffLocation),
  };
}
