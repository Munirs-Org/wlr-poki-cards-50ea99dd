import type { Metadata } from "next";
import ServicesHero from "../components/services-hero";
import ServicesWhy from "../components/services-why";
import ServicesCapabilities from "../components/services-capabilities";
import ServicesFaq from "../components/services-faq";
import ServicesCta from "../components/services-cta";

export const metadata: Metadata = {
  title: "Pokemon Card Sales/Ecommerce Services | Poki Cards",
  description:
    "Discover pokemon card sales/ecommerce services with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Call us now.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesWhy />
      <ServicesCapabilities />
      <ServicesFaq />
      <ServicesCta />
    </>
  );
}
