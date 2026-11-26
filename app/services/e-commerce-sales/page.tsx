import type { Metadata } from "next";
import ECommerceSalesFaqCta from "../../components/e-commerce-sales-faq-cta";
import ECommerceSalesGrid from "../../components/e-commerce-sales-grid";
import ECommerceSalesHero from "../../components/e-commerce-sales-hero";
import ECommerceSalesValue from "../../components/e-commerce-sales-value";

export const metadata: Metadata = {
  title: "Poki Cards: E Commerce / Sales (Certified Experts)",
  description:
    "Discover e commerce / sales with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Visit our pages online today.",
};

export default function ECommerceSalesPage() {
  return (
    <>
      <ECommerceSalesHero />
      <ECommerceSalesValue />
      <ECommerceSalesGrid />
      <ECommerceSalesFaqCta />
    </>
  );
}
