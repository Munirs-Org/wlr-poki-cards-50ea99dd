import type { Metadata } from "next";
import ServicesHero from "../components/services-hero";
import ServicesFeatures from "../components/services-features";
import ServicesCapabilities from "../components/services-capabilities";
import ServicesFaqCta from "../components/services-faq-cta";

export const metadata: Metadata = {
  title: "Pokemon Card Sales/Ecommerce Services | Poki Cards",
  description:
    "Discover pokemon card sales/ecommerce services with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Call us now.",
  keywords: "pokemon card sales/ecommerce services",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesFeatures />
      <ServicesCapabilities />
      <ServicesFaqCta />
    </>
  );
}
