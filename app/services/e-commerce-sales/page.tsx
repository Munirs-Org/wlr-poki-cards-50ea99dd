import type { Metadata } from "next";
import ECommerceHero from "../../components/e-commerce-hero";
import ECommerceWhy from "../../components/e-commerce-why";
import ECommerceGridFaq from "../../components/e-commerce-grid-faq";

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
      <ECommerceGridFaq />
    </>
  );
}
