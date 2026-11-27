import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasCityGrid from "../components/service-areas-city-grid";
import ServiceAreasFeatures from "../components/service-areas-features";
import ServiceAreasFaqCta from "../components/service-areas-faq-cta";

export const metadata: Metadata = {
  title: "Service Areas Poki Cards by Poki Cards — Solutions",
  description:
    "Discover service areas poki cards with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Learn more online today.",
  keywords: ["service areas poki cards", "Poki Cards", "Oregon pokemon cards"],
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasCityGrid />
      <ServiceAreasFeatures />
      <ServiceAreasFaqCta />
    
      <section data-wlr-cpt-hub-feed="service-areas" className="mx-auto max-w-6xl px-6 py-12">
        <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
      </section>
</>
  );
}
