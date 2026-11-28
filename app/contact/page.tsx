import type { Metadata } from "next";
import ContactFaqCta from "../components/contact-faq-cta";
import ContactForm from "../components/contact-form";
import ContactHero from "../components/contact-hero";

export const metadata: Metadata = {
  title: "Poki Cards: Contact Poki Cards (Certified Experts)",
  description:
    "Discover contact poki cards with Poki Cards. Featuring verified standards and dedicated client care in Oregon. Visit our pages online today.",
  keywords: "contact poki cards",
};

const serviceCities = [
  "Portland",
  "Salem",
  "Eugene",
  "Bend",
  "Corvallis",
  "Medford",
];

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
      <section
        aria-labelledby="contact-map-heading"
        className="bg-background py-16"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h2
            id="contact-map-heading"
            className="text-2xl font-semibold text-foreground"
          >
            Serving duelists across Oregon
          </h2>
          <p className="mt-2 text-muted-foreground">
            Our experts cover communities statewide. Find your city below or
            reach out directly at 1234 123 1234.
          </p>
          <div
            role="img"
            aria-label="Static map of Oregon highlighting service areas"
            className="mt-8 flex items-center justify-center rounded-lg border border-border bg-surface-alt p-8 text-primary"
          >
            <svg
              viewBox="0 0 200 140"
              className="h-auto w-full max-w-md"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M8 22 L44 18 L74 24 L108 20 L142 28 L178 24 L192 40 L188 74 L176 104 L150 126 L118 122 L86 128 L54 120 L26 108 L12 78 L10 48 Z"
                fill="currentColor"
                fillOpacity="0.12"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {[
                { x: 40, y: 52, label: "Portland" },
                { x: 62, y: 72, label: "Salem" },
                { x: 84, y: 88, label: "Eugene" },
                { x: 132, y: 62, label: "Bend" },
                { x: 70, y: 40, label: "Corvallis" },
                { x: 148, y: 104, label: "Medford" },
              ].map((c) => (
                <g key={c.label}>
                  <circle cx={c.x} cy={c.y} r="5" fill="currentColor" />
                  <text
                    x={c.x + 8}
                    y={c.y + 4}
                    fontSize="9"
                    fill="currentColor"
                  >
                    {c.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          <ul className="mt-8 flex flex-wrap gap-3">
            {serviceCities.map((city) => (
              <li key={city}>
                <span className="inline-flex items-center rounded-full border border-border bg-muted px-4 py-2 text-sm text-foreground">
                  {city}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactFaqCta />
    </>
  );
}
