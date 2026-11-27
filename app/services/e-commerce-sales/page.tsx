import type { Metadata } from "next";
import ECommerceCta from "../../components/e-commerce-cta";
import ECommerceFaq from "../../components/e-commerce-faq";
import ECommerceFeatures from "../../components/e-commerce-features";
import ECommerceHero from "../../components/e-commerce-hero";
import ECommerceWhy from "../../components/e-commerce-why";

export const metadata: Metadata = {
  title: "Poki Cards: E Commerce / Sales (Certified Experts)",
  description:
    "Discover e commerce / sales with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Visit our pages online today.",
};

export default function ECommerceSalesPage() {
  return (
    <>
      <ECommerceHero />
      <ECommerceWhy />
      <ECommerceFeatures />
      <ECommerceFaq />
      <ECommerceCta />
    </>
  );
}
