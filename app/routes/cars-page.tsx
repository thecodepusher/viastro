import { data, useNavigate, useFetcher } from "react-router";
import { getLocale } from "@/lib/utils";
import { managerRequest } from "@/lib/manager-api";
import { type ApiAllModelsResponse } from "@/lib/api-cars";
import {
  getDayPriceTiers,
} from "@/lib/manager-prices.server";
import type { Route } from "./+types/cars-page";
import Cars from "@/components/Cars";
import Logos from "@/components/Logos";
import SEO from "@/components/SEO";
import { prefs } from "@/lib/prefs-cookie";
import {
  getBaseUrl,
  generateOrganizationSchema,
  generateBreadcrumbSchema,
  generateOpenGraphMeta,
} from "@/lib/seo";
import { publicPaths } from "@/lib/paths";

export async function loader({ context, params, request }: Route.LoaderArgs) {
  const lang = await getLocale(params.lang, request);
  const cookieHeader = request.headers.get("Cookie");
  const cookie = (await prefs.parse(cookieHeader)) || {};

  delete cookie.pickUpDate;
  delete cookie.pickUpTime;
  delete cookie.dropOffDate;
  delete cookie.dropOffTime;
  delete cookie.selectedCarId;
  delete cookie.wspayInProgress;
  delete cookie.wspayFormData;
  delete cookie.wspayReservation;

  const res = await managerRequest({ action: "get_all_models" });

  const apiResponse: ApiAllModelsResponse = await res.json();
  // Ne čeka se: cenovnik stiže naknadno u istom odgovoru, stranica se otvara odmah.
  const priceTiers = getDayPriceTiers();
  const baseUrl = getBaseUrl(request);
  const langCode = params.lang ?? "sr";

  const pageData = {
    langCode,
    lang,
    message: context.VALUE_FROM_EXPRESS,
    cars: apiResponse,
    priceTiers,
    baseUrl,
  };

  // data() umesto Response.json: cenovnik je obećanje i stiže naknadno u istom odgovoru.
  return data(pageData, {
    headers: {
      "Set-Cookie": await prefs.serialize(cookie),
    },
  });
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const selectedCarId = formData.get("selectedCarId");

  if (selectedCarId) {
    const cookieHeader = request.headers.get("Cookie");
    const cookie = (await prefs.parse(cookieHeader)) || {};
    cookie.selectedCarId = selectedCarId;

    return new Response(null, {
      status: 200,
      headers: {
        "Set-Cookie": await prefs.serialize(cookie),
      },
    });
  }

  return new Response(null, { status: 400 });
}

export function meta({ data }: Route.MetaArgs) {
  const baseUrl = data.baseUrl || getBaseUrl();

  return generateOpenGraphMeta({
    title: data.lang.seoCarsTitle,
    description: data.lang.seoCarsDescription,
    url: publicPaths.cars(data.langCode || "sr"),
    baseUrl,
    keywords: data.lang.seoCarsKeywords,
    imageAlt: "Viastro Car Fleet - Rent a Car in Belgrade",
  });
}

export default function CarsPage({ loaderData }: Route.ComponentProps) {
  const navigate = useNavigate();
  const fetcher = useFetcher();

  const schemas = [
    generateOrganizationSchema(loaderData.baseUrl, loaderData.langCode),
    generateBreadcrumbSchema(
      loaderData.baseUrl,
      [
        { name: loaderData.lang.home, url: `/${loaderData.langCode}` },
        { name: loaderData.lang.cars, url: publicPaths.cars(loaderData.langCode) },
      ],
      loaderData.langCode
    ),
  ];

  return (
    <div className="w-full">
      <SEO schemas={schemas} />
      <div className="mt-18">
        <Logos lang={loaderData.lang} />
        <Cars
          onSelect={(carId) => {
            const form = new FormData();
            form.append("selectedCarId", `${carId}`);
            fetcher.submit(form, { method: "post" });
            navigate(publicPaths.reservation(loaderData.langCode));
          }}
          lang={loaderData.lang}
          langCode={loaderData.langCode}
          cars={loaderData.cars}
          priceTiers={loaderData.priceTiers}
        />
      </div>
    </div>
  );
}
