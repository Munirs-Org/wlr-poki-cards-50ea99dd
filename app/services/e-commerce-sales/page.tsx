import type { Metadata } from "next";
import ECommerceCta from "../../components/e-commerce-cta";
import ECommerceFaq from "../../components/e-commerce-faq";
import ECommerceFeatureGrid from "../../components/e-commerce-feature-grid";
import ECommerceHero from "../../components/e-commerce-hero";
import ECommerceWhyChoose from "../../components/e-commerce-why-choose";

export const metadata: Metadata = {
  title: "Poki Cards: E Commerce / Sales (Certified Experts)",
  description:
    "Discover e commerce / sales with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Visit our pages online today.",
};

export default function ECommerceSalesPage() {
  return (
    <>
      <ECommerceHero />
      <ECommerceWhyChoose />
      <ECommerceFeatureGrid />
      <ECommerceFaq />
      <ECommerceCta />
    </>
  );
}
