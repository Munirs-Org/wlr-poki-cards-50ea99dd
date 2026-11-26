import type { Metadata } from "next";
import HomeCta from "./components/home-cta";
import HomeFaq from "./components/home-faq";
import HomeFeatures from "./components/home-features";
import HomeHero from "./components/home-hero";
import HomeProductGrid from "./components/home-product-grid";
import HomeSteps from "./components/home-steps";

export const metadata: Metadata = {
  title: "Pokemon Card Sales/Ecommerce Oregon: Poki Cards HQ",
  description:
    "Discover pokemon card sales/ecommerce oregon with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Call us now.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeProductGrid />
      <HomeFeatures />
      <HomeSteps />
      <HomeFaq />
      <HomeCta />
    </>
  );
}
