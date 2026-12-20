import assert from "node:assert/strict";
import { test } from "node:test";
import {
  calculateCarPrice,
  calculateInWorkingHours,
  calculateRentalDays,
  calculateReservationPrice,
  meetsMinimumRental,
  quotedCarPrice,
} from "@/lib/helpers";
import { resolvePromoCode } from "@/constants/promo-codes";
import { fullProtection, type TransformedCar } from "@/lib/api-cars";

const car = {
  prices: [
    { from: 1, to: 2, price: 90 },
    { from: 3, to: 7, price: 80 },
    { from: 8, to: null, price: 75 },
  ],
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

test("cena prati cenovni rang po broju dana", () => {
  assert.equal(calculateCarPrice(car, 2), 180);
  assert.equal(calculateCarPrice(car, 3), 240);
  assert.equal(calculateCarPrice(car, 7), 560);
  assert.equal(calculateCarPrice(car, 40), 3000);
  assert.equal(calculateCarPrice(car, 0), 0);
});

test("zapoceti dan se racuna kao ceo", () => {
  assert.equal(
    calculateRentalDays("2026-06-01", "10:00", "2026-06-03", "10:00"),
    2,
  );
  assert.equal(
    calculateRentalDays("2026-06-01", "10:00", "2026-06-03", "10:30"),
    3,
  );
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
  });
  assert.equal(result.carPrice, 180);
  assert.equal(result.price.toFixed(2), "225.98");
  assert.equal(result.depositeDiscount, 250);
});

test("cena iz managera vazi samo za isti broj dana", () => {
  const quote = { days: 3, totals: { "16": 230 } };
  assert.equal(quotedCarPrice(quote, "16", 3, 240), 230);
  assert.equal(quotedCarPrice(quote, "16", 4, 320), 320);
  assert.equal(quotedCarPrice(null, "16", 3, 240), 240);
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
