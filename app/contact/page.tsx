"use client";

import { useState } from "react";
import type { Metadata } from "next";
import ContactFaqCta from "../components/contact-faq-cta";
import ContactForm from "../components/contact-form";
import ContactHero from "../components/contact-hero";

const mapLocations = [
  { label: "Oregon", q: "Oregon, USA" },
  { label: "Portland", q: "Portland, Oregon, USA" },
  { label: "Eugene", q: "Eugene, Oregon, USA" },
  { label: "Salem", q: "Salem, Oregon, USA" },
  { label: "Hillsboro", q: "Hillsboro, Oregon, USA" },
  { label: "Bend", q: "Bend, Oregon, USA" },
  { label: "Beaverton", q: "Beaverton, Oregon, USA" },
  { label: "Medford", q: "Medford, Oregon, USA" },
  { label: "Springfield", q: "Springfield, Oregon, USA" },
  { label: "Corvallis", q: "Corvallis, Oregon, USA" },
];

export default function ContactPage() {
  const [active, setActive] = useState(0);

  return (
    <>
      <ContactHero />
      <ContactForm />

      {/* Serving all of Oregon — full-viewport-width, edge-to-edge live map */}
      <section
        aria-labelledby="contact-map-heading"
        className="relative z-0 isolate w-full"
        id="serving-oregon"
      >
        <h2
          id="contact-map-heading"
          className="sr-only"
        >
          Serving all of Oregon
        </h2>
        <iframe
          title="Map of Poki Cards service areas across Oregon"
          src={`https://www.google.com/maps?q=${encodeURIComponent(
            mapLocations[active].q
          )}&output=embed`}
          className="block h-[420px] w-full sm:h-[520px]"
          style={{ border: 0 }}
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
        {/* Floating location selector pills pinned at the map edge */}
        <ul className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex flex-wrap justify-center gap-2 px-4">
          {mapLocations.map((loc, i) => (
            <li key={loc.label} className="pointer-events-auto">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold shadow-md transition-colors ${
                  active === i
                    ? "bg-[#e7434f] text-white"
                    : "bg-white text-[#2b1d14] hover:bg-[#ffefd2]"
                }`}
              >
                {loc.label}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <ContactFaqCta />
    </>
  );
}
