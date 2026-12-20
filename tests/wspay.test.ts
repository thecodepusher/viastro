import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { beforeEach, test } from "node:test";
import {
  createWSPayFormData,
  formatAmountForWSPay,
  verifyWSPayCallbackSignature,
} from "@/lib/wspay";
import {
  createRentalResumeToken,
  rentalResumeExpiry,
  verifyRentalResumeToken,
  type RentalResumePayload,
} from "@/lib/wspay-resume";

const SHOP = "TESTSHOP";
const SECRET = "test-secret";
const sha512 = (value: string) =>
  createHash("sha512").update(value).digest("hex");

beforeEach(() => {
  process.env.WSPAY_SECRET_KEY = SECRET;
});

test("iznos ima dve decimale i zarez", () => {
  assert.equal(formatAmountForWSPay(24000), "24000,00");
  assert.equal(formatAmountForWSPay(179.9), "179,90");
});

test("potpis forme koristi iznos bez zareza", () => {
  const form = createWSPayFormData({
    shopId: SHOP,
    secretKey: SECRET,
    shoppingCartId: "VI1",
    totalAmount: 24000,
    returnUrl: "https://example.test/ok",
    returnErrorUrl: "https://example.test/error",
    cancelUrl: "https://example.test/cancel",
    authorizationType: "PreAuth",
  });
  assert.equal(form.TotalAmount, "24000,00");
  assert.equal(form.AuthorizationType, "PreAuth");
  assert.equal(
    form.Signature,
    sha512(`${SHOP}${SECRET}VI1${SECRET}2400000${SECRET}`),
  );
});

test("povratni poziv prolazi samo sa ispravnim potpisom", () => {
  const params = {
    Success: "1",
    ApprovalCode: "123456",
    ShoppingCartID: "VI1",
    Signature: sha512(`${SHOP}${SECRET}VI1${SECRET}1${SECRET}123456${SECRET}`),
  };
  assert.equal(verifyWSPayCallbackSignature(params, SHOP, SECRET), true);
  assert.equal(
    verifyWSPayCallbackSignature(
      { ...params, ShoppingCartID: "VI2" },
      SHOP,
      SECRET,
    ),
    false,
  );
  assert.equal(
    verifyWSPayCallbackSignature(
      { ...params, Signature: undefined },
      SHOP,
      SECRET,
    ),
    false,
  );
});

const payload = {
  exp: rentalResumeExpiry(),
  cartId: "VI1",
  lang: "sr",
  reservation: { totalPrice: 200, customerEmail: "kupac@example.test" },
} as unknown as RentalResumePayload;

test("link za uplatu najma vraca sacuvanu rezervaciju", () => {
  const token = createRentalResumeToken(payload);
  assert.deepEqual(verifyRentalResumeToken(token), payload);
});

test("izmenjen ili istekao link za uplatu se odbija", () => {
  const token = createRentalResumeToken(payload)!;
  const cheaper = Buffer.from(
    JSON.stringify({
      ...payload,
      reservation: { ...payload.reservation, totalPrice: 1 },
    }),
  ).toString("base64url");
  assert.equal(
    verifyRentalResumeToken(`${cheaper}.${token.split(".")[1]}`),
    null,
  );

  const expired = createRentalResumeToken({
    ...payload,
    exp: Date.now() - 1000,
  });
  assert.equal(verifyRentalResumeToken(expired), null);
});
