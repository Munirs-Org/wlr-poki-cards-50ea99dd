import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import type { Metadata } from "next";
import ServiceAreasCta from "../components/service-areas-cta";
import ServiceAreasFaq from "../components/service-areas-faq";
import ServiceAreasGrid from "../components/service-areas-grid";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasWhyChoose from "../components/service-areas-why-choose";

export const metadata: Metadata = {
  title: "Service Areas Poki Cards by Poki Cards — Solutions",
  description:
    "Discover service areas poki cards with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Learn more online today.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasGrid />
      <ServiceAreasWhyChoose />
      <ServiceAreasFaq />
      <ServiceAreasCta />
    
      <section data-wlr-cpt-hub-feed="service-areas" className="mx-auto max-w-6xl px-6 py-12">
        <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
      </section>
</>
  );
}
