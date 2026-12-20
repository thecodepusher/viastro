import { prefs } from "@/lib/prefs-cookie";

import { useEffect } from "react";
import { redirect, useFetcher } from "react-router";
import { getLocale } from "@/lib/utils";
import { managerRequest } from "@/lib/manager-api";
import Cars from "@/components/Cars";
import { format } from "date-fns";
import {
  type ApiCarsResponse,
  type ApiAllModelsResponse,
  transformApiCars,
  type TransformedCar,
} from "@/lib/api-cars";
import type { Route } from "./+types/vehicle";
import { getBaseUrl, generateOpenGraphMeta } from "@/lib/seo";
import { publicPaths } from "@/lib/paths";
import { trackEvent } from "@/lib/analytics";
import {
  getDayPriceTiers,
} from "@/lib/manager-prices.server";

export async function loader({ request, params }: Route.LoaderArgs) {
  const cookieHeader = request.headers.get("Cookie");
  const lang = await getLocale(params.lang, request);
  const cookie = (await prefs.parse(cookieHeader)) || {};
  delete cookie.wspayInProgress;
  delete cookie.wspayFormData;
  delete cookie.wspayReservation;
  const pickupDate = new Date(cookie.pickUpDate);
  const pickupTime = cookie.pickUpTime;
  const dropoffDate = new Date(cookie.dropOffDate);
  const dropoffTime = cookie.dropOffTime;

  // Bez izabranih datuma (direktan ulazak na stranicu) vrati korisnika na izbor datuma
  if (
    isNaN(pickupDate.getTime()) ||
    isNaN(dropoffDate.getTime()) ||
    !pickupTime ||
    !dropoffTime
  ) {
    return redirect(publicPaths.reservation(params.lang ?? "sr"));
  }

  const [allModelsRes, availableRes] = await Promise.all([
    managerRequest({ action: "get_all_models" }),
    managerRequest({
      action: "get_available_models",
      date_from: `${format(pickupDate, "dd/MM/yyyy")} ${pickupTime}`,
      date_to: `${format(dropoffDate, "dd/MM/yyyy")} ${dropoffTime}`,
    }),
  ]);
  // Ne čeka se: cenovnik stiže naknadno u istom odgovoru, stranica se otvara odmah.
  const priceTiers = getDayPriceTiers();
  const allModels: ApiAllModelsResponse = await allModelsRes.json();
  const availableResponse: ApiCarsResponse = await availableRes.json();
  // Vozilo bez cene iz managera za ove datume ne može da se rezerviše.
  const availableCarIds = availableResponse.available_models
    .filter((car) => Number(car.price) > 0)
    .map((car) => car.id);
  const transformedCars = transformApiCars(
    allModels,
    lang,
    availableResponse.days,
    availableCarIds,
  );

  const selectedCarId = cookie.selectedCarId
    ? parseInt(cookie.selectedCarId as string, 10)
    : null;

  let sortedCars = [...transformedCars];
  if (selectedCarId) {
    const selectedCarIndex = sortedCars.findIndex(
      (car) => car.id === selectedCarId
    );
    if (selectedCarIndex !== -1) {
      const selectedCar = sortedCars[selectedCarIndex];
      sortedCars.splice(selectedCarIndex, 1);
      sortedCars.unshift(selectedCar);
    }
  }

  const baseUrl = getBaseUrl(request);

  return {
    cars: sortedCars,
    priceTiers,
    selectedCarId,
    lang,
    langCode: params.lang ?? "sr",
    baseUrl,
  };
}

export async function action({ request, params }: Route.ActionArgs) {
  const formData = await request.formData();
  const carId = formData.get("carId");
  const cookieHeader = request.headers.get("Cookie");
  const cookie = (await prefs.parse(cookieHeader)) || {};
  cookie.carId = carId;

  return redirect(publicPaths.reservationExtras(params.lang ?? "sr"), {
    headers: {
      "Set-Cookie": await prefs.serialize(cookie),
    },
  });
}

export function meta({ data }: Route.MetaArgs) {
  const baseUrl = data.baseUrl || getBaseUrl();

  return generateOpenGraphMeta({
    title: data.lang.seoReservationSelectVehicleTitle,
    description: data.lang.seoReservationSelectVehicleDescription,
    url: publicPaths.reservationVehicle(data.langCode || "sr"),
    baseUrl,
    keywords: data.lang.seoReservationSelectVehicleKeywords,
    imageAlt: "Viastro - Select Vehicle",
  });
}

export default function Vehicle({ loaderData }: Route.ComponentProps) {
  const fetcher = useFetcher();
  const loadingCarId = fetcher.formData?.get("carId")
    ? Number(fetcher.formData.get("carId"))
    : null;

  useEffect(() => {
    const cars = loaderData.cars as TransformedCar[];
    trackEvent("view_item_list", {
      step: "vehicle",
      item_count: cars.length,
      available_count: cars.filter((car) => car.available).length,
    });
  }, [loaderData.cars]);

  return (
    <div className="w-full">
      <Cars
        cars={loaderData.cars as TransformedCar[]}
        selectedCarId={loaderData.selectedCarId}
        isLoading={fetcher.state !== "idle"}
        loadingCarId={loadingCarId}
        onSelect={(carId) => {
          const cars = loaderData.cars as TransformedCar[];
          const car = cars.find((item) => item.id === carId);
          trackEvent("select_car", {
            step: "vehicle",
            car_id: car?.exnternalId ?? String(carId),
            car_name: car?.customName || car?.name,
            value: car?.price ?? undefined,
            currency: "EUR",
          });
          const form = new FormData();
          form.append("carId", `${carId}`);

          fetcher.submit(form, { method: "post" });
        }}
        lang={loaderData.lang}
        langCode={loaderData.langCode}
        priceTiers={loaderData.priceTiers}
        fromreservationPage
      />
    </div>
  );
}
