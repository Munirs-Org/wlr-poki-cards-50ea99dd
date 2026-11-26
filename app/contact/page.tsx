import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactForm from "../components/contact-form";
import ContactMap from "../components/contact-map";
import ContactFaq from "../components/contact-faq";

export const metadata: Metadata = {
  title: "Poki Cards: Contact Poki Cards (Certified Experts)",
  description:
    "Discover contact poki cards with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Visit our pages online today.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
      <ContactMap />
      <ContactFaq />
    </>
  );
}
