import type { Metadata } from "next";
import HomeFaqCta from "./components/home-faq-cta";
import HomeFeatures from "./components/home-features";
import HomeHero from "./components/home-hero";
import HomeProductGrid from "./components/home-product-grid";
import HomeSteps from "./components/home-steps";

export const metadata: Metadata = {
  title: "Pokemon Card Sales/Ecommerce Oregon: Poki Cards HQ",
  description:
    "Discover pokemon card sales/ecommerce oregon with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Call us now.",
  keywords: ["pokemon card sales/ecommerce oregon", "Poki Cards"],
};

export default function Page() {
  return (
    <>
      <HomeHero />
      <HomeProductGrid />
      <HomeFeatures />
      <HomeSteps />
      <HomeFaqCta />
    </>
  );
}
