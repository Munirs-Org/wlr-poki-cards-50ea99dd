import type { Metadata } from "next";
import HomeHero from "./components/home-hero";
import HomeOfferings from "./components/home-offerings";
import HomeWhyChoose from "./components/home-why-choose";
import HomeHowItWorks from "./components/home-how-it-works";
import HomeFaq from "./components/home-faq";
import HomeCta from "./components/home-cta";

export const metadata: Metadata = {
  title: "Pokemon Card Sales/Ecommerce Oregon: Poki Cards HQ",
  description:
    "Discover pokemon card sales/ecommerce oregon with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Call us now.",
  keywords: "pokemon card sales/ecommerce oregon",
};

export default function Page() {
  return (
    <>
      <HomeHero />
      <HomeOfferings />
      <HomeWhyChoose />
      <HomeHowItWorks />
      <HomeFaq />
      <HomeCta />
    </>
  );
}
