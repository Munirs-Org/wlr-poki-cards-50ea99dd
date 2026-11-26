import type { MetadataRoute } from "next";

// A33: PLATFORM-OWNED file (scaffold, never model output) — submitted to Search
// Console at production publish (gsc-provision.ts, DR-Q11). Generated code must
// not edit this file; add routes through the pipeline instead.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://wlr-poki-cards-50ea99dd.vercel.app/" },
    { url: "https://wlr-poki-cards-50ea99dd.vercel.app/about" },
    { url: "https://wlr-poki-cards-50ea99dd.vercel.app/contact" },
    { url: "https://wlr-poki-cards-50ea99dd.vercel.app/service-areas" },
    { url: "https://wlr-poki-cards-50ea99dd.vercel.app/services" },
    { url: "https://wlr-poki-cards-50ea99dd.vercel.app/services/e-commerce-sales" },
  ];
}
