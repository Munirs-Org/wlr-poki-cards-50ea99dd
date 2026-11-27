import type { Metadata } from "next";
import WlrServiceAreasCta from "../../components/wlr-service-areas-cta";
import WlrServiceAreasFaq from "../../components/wlr-service-areas-faq";
import WlrServiceAreasGrid from "../../components/wlr-service-areas-grid";
import WlrServiceAreasHero from "../../components/wlr-service-areas-hero";
import WlrServiceAreasSteps from "../../components/wlr-service-areas-steps";
import WlrServiceAreasWhy from "../../components/wlr-service-areas-why";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Service Areas by Poki Cards — Center",
  description:
    "Discover wlr templates/service areas by Poki. Serving clients with reliable poki cards solutions and verified quality standards in Eugene. Call today.",
};

export default function Page() {
  return (
    <>
      <WlrServiceAreasHero />
      <WlrServiceAreasGrid />
      <WlrServiceAreasWhy />
      <WlrServiceAreasSteps />
      <WlrServiceAreasFaq />
      <WlrServiceAreasCta />
    </>
  );
}