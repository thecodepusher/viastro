import assert from "node:assert/strict";
import { test } from "node:test";
import { getBaseUrl, getPaymentOrigin } from "@/lib/seo";

const origin = (url: string) => getPaymentOrigin(new Request(url));

test("uplata ostaje na sajtu na kome je rezervacija zapoceta", () => {
  delete process.env.BASE_URL;
  const path = "/sr/rezervacija/pregled";
  assert.equal(origin(`https://viastro.rs${path}`), "https://viastro.rs");
  assert.equal(
    origin(`https://viastro.vercel.app${path}`),
    "https://viastro.vercel.app",
  );
  assert.equal(origin(`http://localhost:5432${path}`), "http://localhost:5432");
});

test("nepoznat domen se ne koristi za povratak sa uplate", () => {
  assert.equal(origin("https://evil.example/sr"), "https://viastro.rs");
  assert.equal(origin("https://viastro.vercel.app.evil.example/sr"), "https://viastro.rs");
});

test("SEO adrese i na test sajtu vode na viastro.rs", () => {
  assert.equal(
    getBaseUrl(new Request("https://viastro.vercel.app/sr")),
    "https://viastro.rs",
  );
});
