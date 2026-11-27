import type { Metadata } from "next";
import TemplatesAreasHero from "../../components/_templates-areas-hero";
import TemplatesAreasGridSteps from "../../components/_templates-areas-grid-steps";
import TemplatesAreasFeatures from "../../components/_templates-areas-features";
import TemplatesAreasFaqCta from "../../components/_templates-areas-faq-cta";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Poki Cards | Templates/Service Areas (Specialists)",
  description:
    "Discover templates/service areas by Poki. Serving clients with reliable poki cards solutions and verified quality standards in Eugene. Call today.",
  keywords: " templates/service areas",
  openGraph: {
    title: "Poki Cards | Templates/Service Areas (Specialists)",
    description:
      "Discover templates/service areas by Poki. Serving clients with reliable poki cards solutions and verified quality standards in Eugene. Call today.",
  },
};

export default function TemplatesServiceAreasPage() {
  return (
    <>
      <h1 className="sr-only">Templates/Service Areas | Poki Cards</h1>
      <TemplatesAreasHero />
      <TemplatesAreasGridSteps />
      <TemplatesAreasFeatures />
      <TemplatesAreasFaqCta />
    </>
  );
}