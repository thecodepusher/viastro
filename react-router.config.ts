import { vercelPreset } from "@vercel/react-router/vite";
import type { Config } from "@react-router/dev/config";

export default {
  ssr: true,
  presets: [vercelPreset()],
  // React Router odbija POST sa drugih domena. WSPay moze tako da vrati kupca posle placanja.
  allowedActionOrigins: ["form.wspay.biz", "formtest.wspay.biz"],
} satisfies Config;
