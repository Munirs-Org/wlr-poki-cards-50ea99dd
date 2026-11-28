import type { Metadata } from "next";
import HomeHero from "./components/home-hero";
import HomeOfferings from "./components/home-offerings";
import HomeWhyChoose from "./components/home-why-choose";
import HomeSteps from "./components/home-steps";
import HomeFaq from "./components/home-faq";
import HomeCta from "./components/home-cta";

export const metadata: Metadata = {
  title: "Pokemon Card Sales/Ecommerce Oregon: Poki Cards HQ",
  description:
    "Discover pokemon card sales/ecommerce oregon with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Call us now.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeOfferings />
      <HomeWhyChoose />
      <HomeSteps />
      <HomeFaq />
      <HomeCta />
    </>
  );
}
