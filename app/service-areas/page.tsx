import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import Link from "next/link";
import type { Metadata } from "next";
import { GeneratedImage_a53_service_areas__cta_1 } from "@/components/generated-assets";
import ServiceAreasFeaturesFaq from "../components/service-areas-features-faq";
import ServiceAreasGrid from "../components/service-areas-grid";
import ServiceAreasHero from "../components/service-areas-hero";

export const metadata: Metadata = {
  title: "Service Areas Poki Cards by Poki Cards — Solutions",
  description:
    "Discover service areas poki cards with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Learn more online today.",
  keywords: ["service areas poki cards", "Poki Cards", "Oregon"],
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasGrid />
      <ServiceAreasFeaturesFaq />

      {/* Closing CTA Band */}
      <section className="w-full" style={{ backgroundColor: "#f7e8cf" }}>
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 md:flex-row md:justify-between md:gap-8">
          <div className="w-40 shrink-0 md:w-56">
            <GeneratedImage_a53_service_areas__cta_1 />
          </div>
          <div className="flex-1 text-center">
            <h2
              className="text-2xl font-bold"
              style={{
                fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
                color: "#2b1d14",
              }}
            >
              get a quote
            </h2>
            <p
              className="mx-auto mt-2 max-w-md text-sm"
              style={{ color: "#2b1d14" }}
            >
              Ready for expert card services in your Oregon community? Let us
              know what you are looking for!
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-full px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#2b2118" }}
          >
            get a quote
          </Link>
        </div>
      </section>
    
      <section data-wlr-cpt-hub-feed="service-areas" className="mx-auto max-w-6xl px-6 py-12">
        <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
      </section>
</>
  );
}
