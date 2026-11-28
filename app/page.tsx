import type { Metadata } from "next";
import HomeCta from "./components/home-cta";
import HomeFaq from "./components/home-faq";
import HomeHero from "./components/home-hero";
import HomeOfferingsGrid from "./components/home-offerings-grid";
import HomeSteps from "./components/home-steps";
import HomeWhyChoose from "./components/home-why-choose";

export const metadata: Metadata = {
  title: "Pokemon Card Sales/Ecommerce Oregon: Poki Cards HQ",
  description:
    "Discover pokemon card sales/ecommerce oregon with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Call us now.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeOfferingsGrid />
      <HomeWhyChoose />
      <HomeSteps />
      <HomeFaq />
      <HomeCta />
    </>
  );
}
