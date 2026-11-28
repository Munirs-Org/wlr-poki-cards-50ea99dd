import type { Metadata } from "next";
import ContactCta from "../components/contact-cta";
import ContactFaq from "../components/contact-faq";
import ContactForm from "../components/contact-form";
import ContactHero from "../components/contact-hero";
import ContactMap from "../components/contact-map";

export const metadata: Metadata = {
  title: "Poki Cards: Contact Poki Cards (Certified Experts)",
  description:
    "Discover contact poki cards with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Visit our pages online today.",
  keywords: ["contact poki cards", "Poki Cards", "Pokemon cards Oregon"],
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
      <ContactMap />
      <ContactFaq />
      <ContactCta />
    </>
  );
}
