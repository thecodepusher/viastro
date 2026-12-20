import { prefs } from "@/lib/prefs-cookie";
import { redirect, useNavigation } from "react-router";
import { useEffect, useRef, useState } from "react";
import { PRICE_FOR_PICKUP_OFF_HOURS, type LocaleTypes } from "@/lib/data";
import { format } from "date-fns";
import {
  calculateCarPrice,
  calculateInWorkingHours,
  calculateRentalDays,
  calculateReservationPrice,
  fetchAllCarModels,
  fetchQuotedRentalTotals,
  getReservationDataFromCookies,
  quotedCarPrice,
} from "@/lib/helpers";
import { getLocale } from "@/lib/utils";
import type { Route } from "./+types/review";
import {
  getBaseUrl,
  getPaymentOrigin,
  generateOpenGraphMeta,
} from "@/lib/seo";
import {
  createWSPayFormData,
  generateShoppingCartId,
  getWSPayAuthorizationUrl,
  ensureHttpsUrl,
} from "@/lib/wspay";
import { createWSPaySession } from "@/lib/wspay-session";
import {
  createRentalResumeToken,
  depositCookieHeader,
  rentalResumeExpiry,
  snapshotReservation,
} from "@/lib/wspay-resume";
import { CostSummary } from "@/components/Reservation/Review/CostSummary";
import { ReviewForm } from "@/components/Reservation/Review/ReviewForm";
import { publicPaths } from "@/lib/paths";
import {
  ALLOWED_PROMO_CODES,
  normalizePromoCode,
  resolvePromoCode,
} from "@/constants/promo-codes";
import {
  savePendingPurchase,
  trackEvent,
} from "@/lib/analytics";

export async function loader({ request, params }: Route.LoaderArgs) {
  const cookieHeader = request.headers.get("Cookie");
  const cookie = (await prefs.parse(cookieHeader)) || {};

  const lang = await getLocale(params.lang, request);
  const reservationData = getReservationDataFromCookies(cookie);
  const hasSchedule = Boolean(
    reservationData.pickupDate &&
      reservationData.pickupTime &&
      reservationData.dropoffDate &&
      reservationData.dropoffTime,
  );
  const [transformedCars, quote] = await Promise.all([
    fetchAllCarModels(lang),
    hasSchedule
      ? fetchQuotedRentalTotals(
          reservationData.pickupDate,
          reservationData.pickupTime,
          reservationData.dropoffDate,
          reservationData.dropoffTime,
        )
      : Promise.resolve(null),
  ]);

  const car = transformedCars.find(
    (x) => x.exnternalId === reservationData.carId,
  );

  if (
    !car ||
    !reservationData.pickupDate ||
    !reservationData.pickupTime ||
    !reservationData.dropoffDate ||
    !reservationData.dropoffTime
  ) {
    return redirect(publicPaths.reservationVehicle(params.lang ?? "sr"));
  }

  const {
    notInWorkingHours,
    priceForOffHours,
    pickupOutsideHours,
    dropoffOutsideHours,
  } = calculateInWorkingHours(
    reservationData.dropoffDate,
    reservationData.pickupDate,
    reservationData.dropoffTime,
    reservationData.pickupTime,
  );

  const days = calculateRentalDays(
    reservationData.pickupDate,
    reservationData.pickupTime,
    reservationData.dropoffDate,
    reservationData.dropoffTime,
  );

  const { price, carPrice, depositeDiscount, extras } =
    calculateReservationPrice({
      car,
      days,
      idExtras: reservationData.extras,
      priceForOffHours,
      langCode: params.lang as LocaleTypes,
      carPriceOverride: quotedCarPrice(
        quote,
        car.exnternalId,
        days,
        calculateCarPrice(car, days),
      ),
    });

  const baseUrl = getBaseUrl(request);

  return {
    depositeDiscount,
    days,
    price,
    lang,
    carPrice,
    extras,
    car,
    pickup: reservationData.pickup,
    notInWorkingHours,
    priceForOffHours,
    pickupOutsideHours,
    dropoffOutsideHours,
    dropOff: reservationData.dropOff,
    pickupDate: reservationData.pickupDate,
    pickupTime: reservationData.pickupTime,
    dropoffDate: reservationData.dropoffDate,
    dropoffTime: reservationData.dropoffTime,
    langCode: params.lang ?? "sr",
    baseUrl,
  };
}

export async function action({ request, params }: Route.ActionArgs) {
  const cookieHeader = request.headers.get("Cookie");
  const cookie = (await prefs.parse(cookieHeader)) || {};
  const formData = await request.formData();

  const customerEmail = formData.get("email");
  const firstName = formData.get("first_name");
  const lastName = formData.get("last_name");
  const phone = formData.get("phone");

  if (
    typeof customerEmail !== "string" ||
    typeof firstName !== "string" ||
    typeof lastName !== "string" ||
    typeof phone !== "string"
  ) {
    return Response.json(
      { error: "Missing contact information." },
      { status: 400 },
    );
  }

  const lang = await getLocale(params.lang, request);
  const langCode = (params.lang as LocaleTypes) || "sr";
  const reservationData = getReservationDataFromCookies(cookie);
  const hasSchedule = Boolean(
    reservationData.pickupDate &&
      reservationData.pickupTime &&
      reservationData.dropoffDate &&
      reservationData.dropoffTime,
  );
  const [transformedCars, quote] = await Promise.all([
    fetchAllCarModels(lang),
    hasSchedule
      ? fetchQuotedRentalTotals(
          reservationData.pickupDate,
          reservationData.pickupTime,
          reservationData.dropoffDate,
          reservationData.dropoffTime,
        )
      : Promise.resolve(null),
  ]);

  const car = transformedCars.find(
    (x) => x.exnternalId === reservationData.carId,
  );

  if (!car) {
    return redirect(publicPaths.reservationVehicle(params.lang ?? "sr"));
  }

  if (
    !reservationData.pickupDate ||
    !reservationData.pickupTime ||
    !reservationData.dropoffDate ||
    !reservationData.dropoffTime
  ) {
    return Response.json(
      { error: "Reservation timing details are missing." },
      { status: 400 },
    );
  }

  const { notInWorkingHours, priceForOffHours, pickupOutsideHours, dropoffOutsideHours } =
    calculateInWorkingHours(
      reservationData.dropoffDate,
      reservationData.pickupDate,
      reservationData.dropoffTime,
      reservationData.pickupTime,
    );

  const days = calculateRentalDays(
    reservationData.pickupDate,
    reservationData.pickupTime,
    reservationData.dropoffDate,
    reservationData.dropoffTime,
  );

  const { price, carPrice, depositeDiscount, extras } =
    calculateReservationPrice({
      car,
      days,
      idExtras: reservationData.extras,
      priceForOffHours,
      langCode,
      carPriceOverride: quotedCarPrice(
        quote,
        car.exnternalId,
        days,
        calculateCarPrice(car, days),
      ),
    });

  const pickupDateFormatted = reservationData.pickupDate
    ? format(new Date(reservationData.pickupDate), "dd/MM/yyyy")
    : "N/A";
  const dropOffDateFormatted = reservationData.dropoffDate
    ? format(new Date(reservationData.dropoffDate), "dd/MM/yyyy")
    : "N/A";
  const depositAfterDiscount = Math.max(car.deposite - depositeDiscount, 0);

  const extrasDescriptions = extras.map(
    (extra) => `${extra.name} - ${extra.price.toFixed(2)}€`,
  );
  if (pickupOutsideHours) {
    extrasDescriptions.push(
      `${lang.afterHoursPickupFee} - ${PRICE_FOR_PICKUP_OFF_HOURS.toFixed(2)}€`,
    );
  }
  if (dropoffOutsideHours) {
    extrasDescriptions.push(
      `${lang.afterHoursDropoffFee} - ${PRICE_FOR_PICKUP_OFF_HOURS.toFixed(2)}€`,
    );
  }

  const promoCodeRaw = formData.get("promo_code");
  const promo = resolvePromoCode(
    typeof promoCodeRaw === "string" ? promoCodeRaw : "",
    price,
  );
  const rentalTotal = promo.discountedPrice;

  const shopId =
    process.env.WSPAY_SHOP_ID ||
    (typeof import.meta !== "undefined"
      ? import.meta.env?.WSPAY_SHOP_ID
      : undefined);
  const secretKey =
    process.env.WSPAY_SECRET_KEY ||
    (typeof import.meta !== "undefined"
      ? import.meta.env?.WSPAY_SECRET_KEY
      : undefined);
  const testModeEnv =
    process.env.WSPAY_TEST_MODE ||
    (typeof import.meta !== "undefined"
      ? import.meta.env?.WSPAY_TEST_MODE
      : undefined);
  const isTestMode = testModeEnv !== "false";

  if (!shopId || !secretKey) {
    return Response.json(
      {
        error: "Payment gateway configuration error. Please contact support.",
      },
      { status: 500 },
    );
  }

  const shoppingCartId = generateShoppingCartId();

  const baseUrl = getPaymentOrigin(request);

  const reservationDataObj = {
    carId: reservationData.carId,
    pickUpLocation: reservationData.pickUpLocation,
    dropOffLocation: reservationData.dropOffLocation,
    pickUpDate: reservationData.pickupDate,
    pickUpTime: reservationData.pickupTime,
    dropOffDate: reservationData.dropoffDate,
    dropOffTime: reservationData.dropoffTime,
    extras: reservationData.extras,
    extrasDescriptions,
    customerEmail,
    firstName,
    lastName,
    phone,
    shoppingCartId,
    totalPrice: rentalTotal,
    originalTotalPrice: price,
    promoCode: promo.valid ? promo.code : undefined,
    promoDiscountPercent: promo.valid ? promo.percent : undefined,
    promoDiscountAmount: promo.valid ? promo.discountAmount : undefined,
    carPrice,
    days,
    depositeDiscount,
    carName: car.name,
    pickupName: reservationData.pickup?.name ?? "N/A",
    dropOffName: reservationData.dropOff?.name ?? "N/A",
    pickupDateFormatted,
    dropOffDateFormatted,
    depositAfterDiscount,
    notInWorkingHours,
    carDeposit: car.deposite,
    depositAmount: depositAfterDiscount,
    needsTotalPayment: true,
    lang: langCode,
  };

  const wspayUrl = getWSPayAuthorizationUrl(isTestMode);

  const sessionId = createWSPaySession(shoppingCartId, reservationDataObj);

  const returnUrlWithSession = ensureHttpsUrl(
    `${baseUrl}${publicPaths.wspay.success(langCode)}?sessionId=${sessionId}`,
    isTestMode,
  );
  const returnErrorUrlWithSession = ensureHttpsUrl(
    `${baseUrl}${publicPaths.wspay.error(langCode)}?sessionId=${sessionId}`,
    isTestMode,
  );
  const cancelUrlWithSession = ensureHttpsUrl(
    `${baseUrl}${publicPaths.wspay.cancel(langCode)}?sessionId=${sessionId}`,
    isTestMode,
  );

  const depositAmount =
    depositAfterDiscount * Number(process.env.WSPAY_EURO_EXCHANGE_RATE || 1);

  const wspayFormDataWithSession = createWSPayFormData({
    shopId,
    secretKey,
    shoppingCartId,
    totalAmount: depositAmount,
    returnUrl: returnUrlWithSession,
    returnErrorUrl: returnErrorUrlWithSession,
    cancelUrl: cancelUrlWithSession,
    customerFirstName: firstName,
    customerLastName: lastName,
    customerEmail,
    customerPhone: phone,
    lang: langCode.toUpperCase(),
    returnMethod: "GET",
    authorizationType: "PreAuth",
  });

  const wspayFormDataEncoded = encodeURIComponent(
    JSON.stringify({
      url: wspayUrl,
      formData: wspayFormDataWithSession,
    }),
  );

  const depositToken = createRentalResumeToken({
    exp: rentalResumeExpiry(),
    cartId: shoppingCartId,
    lang: langCode,
    reservation: snapshotReservation(reservationDataObj),
  });
  const headers = new Headers();
  if (depositToken) {
    headers.append("Set-Cookie", depositCookieHeader(depositToken));
  }

  return redirect(
    `${publicPaths.wspay.redirect(langCode)}?sessionId=${sessionId}&formData=${wspayFormDataEncoded}`,
    { headers },
  );
}
export function meta({ data }: Route.MetaArgs) {
  const baseUrl = data.baseUrl || getBaseUrl();

  return generateOpenGraphMeta({
    title: data.lang.seoReservationReviewTitle,
    description: data.lang.seoReservationReviewDescription,
    url: publicPaths.reservationReview(data.langCode || "sr"),
    baseUrl,
    keywords: data.lang.seoReservationReviewKeywords,
    imageAlt: "Viastro - Review Reservation",
  });
}

export default function Review({ loaderData }: Route.ComponentProps) {
  const navigation = useNavigation();
  const isSubmitting = navigation.state !== "idle";
  const [promoCode, setPromoCode] = useState("");
  const promo = resolvePromoCode(promoCode, loaderData.price);
  const rentalAmount = promo.discountedPrice;
  const originalPrice = loaderData.price;
  const lastPromoEvent = useRef("");
  const paymentInfoSent = useRef(false);

  useEffect(() => {
    trackEvent("begin_checkout", {
      step: "review",
      value: originalPrice,
      currency: "EUR",
      car_id: loaderData.car.exnternalId,
      car_name: loaderData.car.customName || loaderData.car.name,
      days: loaderData.days,
      extras_count: loaderData.extras.length,
    });
  }, [
    loaderData.car.customName,
    loaderData.car.exnternalId,
    loaderData.car.name,
    loaderData.days,
    loaderData.extras.length,
    originalPrice,
  ]);

  useEffect(() => {
    const normalized = normalizePromoCode(promoCode);
    if (!normalized) {
      lastPromoEvent.current = "";
      return;
    }

    if (promo.valid) {
      const appliedKey = `applied:${promo.code}`;
      if (lastPromoEvent.current === appliedKey) {
        return;
      }

      lastPromoEvent.current = appliedKey;
      trackEvent("promo_applied", {
        step: "review",
        promo_code: promo.code,
        discount_percent: promo.percent,
        value: promo.discountedPrice,
        currency: "EUR",
      });
      return;
    }

    const isTypingPrefix = ALLOWED_PROMO_CODES.some((code) =>
      normalizePromoCode(code).startsWith(normalized),
    );
    if (isTypingPrefix || lastPromoEvent.current === "invalid") {
      return;
    }

    lastPromoEvent.current = "invalid";
    trackEvent("promo_invalid", { step: "review" });
  }, [
    promo.code,
    promo.discountedPrice,
    promo.percent,
    promo.valid,
    promoCode,
  ]);

  useEffect(() => {
    if (navigation.state === "idle") {
      paymentInfoSent.current = false;
      return;
    }

    if (navigation.state !== "submitting" || paymentInfoSent.current) {
      return;
    }

    paymentInfoSent.current = true;
    const payload = {
      transaction_id: `va_${Date.now()}`,
      value: rentalAmount,
      currency: "EUR" as const,
      car_id: loaderData.car.exnternalId,
      car_name: loaderData.car.customName || loaderData.car.name,
      days: loaderData.days,
      extras_count: loaderData.extras.length,
      promo_applied: promo.valid,
    };
    savePendingPurchase(payload);
    trackEvent("add_payment_info", payload);
  }, [
    loaderData.car.customName,
    loaderData.car.exnternalId,
    loaderData.car.name,
    loaderData.days,
    loaderData.extras.length,
    navigation.state,
    promo.valid,
    rentalAmount,
  ]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const detail = promo.valid
      ? {
          price: promo.discountedPrice,
          originalPrice,
          discountPercent: promo.percent,
        }
      : { price: originalPrice };

    (window as any).__extrasTotalPrice = detail.price;
    window.dispatchEvent(new CustomEvent("extrasPriceUpdated", { detail }));
  }, [promo.valid, promo.discountedPrice, promo.percent, originalPrice]);

  useEffect(() => {
    return () => {
      if (typeof window === "undefined") {
        return;
      }

      (window as any).__extrasTotalPrice = originalPrice;
      window.dispatchEvent(
        new CustomEvent("extrasPriceUpdated", { detail: originalPrice }),
      );
    };
  }, [originalPrice]);

  return (
    <div className="w-full bg-surface">
      <div className="mx-auto w-full max-w-7xl px-0 sm:px-4">
        <CostSummary
          pickup={loaderData.pickup}
          dropOff={loaderData.dropOff}
          pickupDate={loaderData.pickupDate}
          pickupTime={loaderData.pickupTime}
          dropoffDate={loaderData.dropoffDate}
          dropoffTime={loaderData.dropoffTime}
          car={loaderData.car}
          carPrice={loaderData.carPrice}
          price={loaderData.price}
          discountedPrice={promo.discountedPrice}
          promoApplied={promo.valid}
          promoDiscountPercent={promo.percent}
          depositeDiscount={loaderData.depositeDiscount}
          extras={loaderData.extras}
          pickupOutsideHours={loaderData.pickupOutsideHours}
          dropoffOutsideHours={loaderData.dropoffOutsideHours}
          lang={loaderData.lang}
        />

        <ReviewForm
          lang={loaderData.lang}
          langCode={loaderData.langCode}
          isSubmitting={isSubmitting}
          depositAmount={Math.max(
            loaderData.car.deposite - loaderData.depositeDiscount,
            0,
          )}
          rentalAmount={rentalAmount}
          originalRentalAmount={originalPrice}
          promoCode={promoCode}
          onPromoCodeChange={setPromoCode}
          promoApplied={promo.valid}
          promoDiscountPercent={promo.percent}
        />
      </div>
    </div>
  );
}
