"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { GeneratedImage_a53_about__cta_1 } from "../../components/generated-assets";

const citiesLeft = ["Oregon", "Eugene", "Salem", "Portland", "Hillsboro"];
const citiesRight = ["Bend", "Beaverton", "Medford", "Springfield", "Corvallis"];

const pins = [
  { top: "16%", left: "38%" },
  { top: "24%", left: "30%" },
  { top: "33%", left: "26%" },
  { top: "46%", left: "52%" },
  { top: "62%", left: "30%" },
];

export default function AboutAreasCta() {
  const openQuote = () => {
    window.location.assign("/contact");
  };

  return (
    <section className="w-full" data-region="about-areas">
      {/* Service Areas / Coverage */}
      <div className="w-full bg-[#fff7ea] py-16 px-6 md:px-12">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2
              className="font-bold text-[#2b2b2b] mb-6"
              style={{ fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)", fontSize: "32px", lineHeight: 1.2 }}
            >
              Service Areas / Coverage
            </h2>
            <div className="grid grid-cols-2 gap-x-10 max-w-xs">
              <ul className="space-y-2">
                {citiesLeft.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-[#2b2b2b]" style={{ fontFamily: "var(--font-body, 'DM Sans', sans-serif)", fontSize: "16px" }}>
                    <span className="inline-block h-2 w-2 rounded-full bg-[#e7434f]" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {citiesRight.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-[#2b2b2b]" style={{ fontFamily: "var(--font-body, 'DM Sans', sans-serif)", fontSize: "16px" }}>
                    <span className="inline-block h-2 w-2 rounded-full bg-[#e7434f]" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 text-[#2b2b2b]/80" style={{ fontFamily: "var(--font-body, 'DM Sans', sans-serif)", fontSize: "16px", lineHeight: 1.6 }}>
              Statewide delivery across Oregon — quote availability and current pricing wherever you are.
            </p>
          </div>

          {/* Stylized Oregon state map illustration with pins */}
          <div className="relative flex justify-center md:justify-end">
            <svg viewBox="0 0 220 160" className="w-full max-w-md" role="img" aria-label="Illustrated map of Oregon with service location pins">
              <path
                d="M14 38 L60 30 L96 34 L118 30 L150 26 L176 34 L200 40 L206 60 L200 82 L192 104 L198 124 L182 138 L156 132 L128 138 L100 134 L74 140 L48 134 L26 140 L14 120 L18 96 L12 72 Z"
                fill="#f2c14e"
                stroke="#2b1d14"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </svg>
            {pins.map((p, i) => (
              <span
                key={i}
                className="absolute"
                style={{ top: p.top, left: `calc(50% - ${110 - 180 * 0}px + ${i * 0}px)` , display: "none" }}
                aria-hidden
              />
            ))}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full max-w-md">
                {pins.map((p, i) => (
                  <MapPin
                    key={i}
                    className="absolute h-7 w-7 text-[#e7434f] drop-shadow-sm"
                    fill="#e7434f"
                    stroke="#2b1d14"
                    style={{ top: p.top, left: p.left }}
                    aria-hidden
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Closing CTA Band */}
      <div className="w-full bg-[#ffefd2] py-14 px-6 md:px-12">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-[220px_1fr_auto] gap-8 items-center">
          <div className="h-36 w-36 md:h-44 md:w-44 overflow-hidden rounded-xl shrink-0">
            <GeneratedImage_a53_about__cta_1 className="h-full w-full object-cover" />
          </div>
          <div className="text-center">
            <h2
              className="font-bold text-[#2b1d14] mb-3"
              style={{ fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)", fontSize: "32px", lineHeight: 1.2 }}
            >
              Closing CTA Band
            </h2>
            <p className="text-[#2b1d14]" style={{ fontFamily: "var(--font-body, 'DM Sans', sans-serif)", fontSize: "16px", lineHeight: 1.6 }}>
              Ready to find your next great card?
              <br />
              We can help you track it down.
            </p>
          </div>
          <div className="flex justify-center">
            <button
              type="button"
              onClick={openQuote}
              className="rounded-full bg-[#2b1d14] px-8 py-3 text-white font-semibold hover:opacity-90 transition"
              style={{ fontFamily: "var(--font-body, 'DM Sans', sans-serif)", borderRadius: "999px" }}
            >
              get a quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
