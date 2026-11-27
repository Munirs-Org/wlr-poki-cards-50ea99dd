import type { Metadata } from "next";
import { GeneratedImage_a53_about__cta_1 } from "../../components/generated-assets";
import AboutAreasCta from "../components/about-areas-cta";
import AboutHero from "../components/about-hero";
import AboutPrinciples from "../components/about-principles";
import AboutStory from "../components/about-story";

export const metadata: Metadata = {
  title: "About Poki Cards by Poki Cards — Certified Experts",
  description:
    "Discover about poki cards with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Connect with our team online today.",
  keywords: ["about poki cards", "Poki Cards", "pokemon cards Oregon"],
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutPrinciples />
      <AboutAreasCta />
      <GeneratedImage_a53_about__cta_1 />
    </>
  );
}
