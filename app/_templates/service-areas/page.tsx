import type { Metadata } from "next";
import TemplateFaqCta from "../../components/template-faq-cta";
import TemplateHero from "../../components/template-hero";
import TemplateServicesGrid from "../../components/template-services-grid";
import TemplateWhySteps from "../../components/template-why-steps";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Poki Cards | Templates/Service Areas (Specialists)",
  description:
    "Discover templates/service areas by Poki. Serving clients with reliable poki cards solutions and verified quality standards in Eugene. Call today.",
};

export default function Page() {
  return (
    <>
      <TemplateHero />
      <TemplateServicesGrid />
      <TemplateWhySteps />
      <TemplateFaqCta />
    </>
  );
}