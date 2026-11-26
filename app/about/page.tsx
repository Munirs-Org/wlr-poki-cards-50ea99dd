import type { Metadata } from "next";
import AboutAreas from "../components/about-areas";
import AboutCta from "../components/about-cta";
import AboutHero from "../components/about-hero";
import AboutPrinciples from "../components/about-principles";
import AboutStory from "../components/about-story";

export const metadata: Metadata = {
  title: "About Poki Cards by Poki Cards — Certified Experts",
  description:
    "Discover about poki cards with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Connect with our team online today.",
  keywords: ["about poki cards", "Poki Cards", "Pokemon cards Oregon"],
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutPrinciples />
      <AboutAreas />
      <AboutCta />
    </>
  );
}
