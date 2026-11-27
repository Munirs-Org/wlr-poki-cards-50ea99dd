import type { Metadata } from "next";
import ContactFaqCta from "../components/contact-faq-cta";
import ContactForm from "../components/contact-form";
import ContactHero from "../components/contact-hero";
import ContactMap from "../components/contact-map";

export const metadata: Metadata = {
  title: "Poki Cards: Contact Poki Cards (Certified Experts)",
  description:
    "Discover contact poki cards with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Visit our pages online today.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <div id="quote-form">
        <ContactForm />
      </div>
      <ContactMap />
      <ContactFaqCta />
    </>
  );
}
