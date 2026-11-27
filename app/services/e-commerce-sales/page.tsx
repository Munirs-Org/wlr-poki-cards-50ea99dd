import type { Metadata } from "next";
import ECommerceSalesHero from "../../components/e-commerce-sales-hero";
import ECommerceSalesContent from "../../components/e-commerce-sales-content";
import ECommerceSalesGrid from "../../components/e-commerce-sales-grid";
import ECommerceSalesFaqCta from "../../components/e-commerce-sales-faq-cta";

export const metadata: Metadata = {
  title: "Poki Cards: E Commerce / Sales (Certified Experts)",
  description:
    "Discover e commerce / sales with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Visit our pages online today.",
  keywords: ["e commerce / sales", "Poki Cards", "Pokemon cards Oregon"],
};

export default function ECommerceSalesPage() {
  return (
    <>
      <ECommerceSalesHero />
      <ECommerceSalesContent />
      <ECommerceSalesGrid />
      <ECommerceSalesFaqCta />
    </>
  );
}
