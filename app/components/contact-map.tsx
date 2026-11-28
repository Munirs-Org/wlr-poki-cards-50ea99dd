"use client";

import { useState } from "react";

const LOCATIONS = [
  { name: "Eugene", q: "Eugene, Oregon" },
  { name: "Salem", q: "Salem, Oregon" },
  { name: "Portland", q: "Portland, Oregon" },
  { name: "Hillsboro", q: "Hillsboro, Oregon" },
  { name: "Bend", q: "Bend, Oregon" },
  { name: "Beaverton", q: "Beaverton, Oregon" },
  { name: "Medford", q: "Medford, Oregon" },
  { name: "Springfield", q: "Springfield, Oregon" },
  { name: "Corvallis", q: "Corvallis, Oregon" },
] as const;

export default function ContactMap() {
  const [active, setActive] = useState<string>("Portland");
  const current = LOCATIONS.find((l) => l.name === active) ?? LOCATIONS[2];

  return (
    <section className="relative z-0 isolate w-full bg-[#fdeccd]">
      <div className="px-6 pt-12 pb-8">
        <h2
          className="text-[#2b1d14] font-bold"
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "30px", lineHeight: 1.2 }}
        >
          Serving all of Oregon
        </h2>
        <p className="mt-2 text-[#2b1d14]/80 text-base" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Poki Cards delivers to collectors and duelists across the state — request a quote from your city below.
        </p>
      </div>

      <div className="relative w-full" style={{ height: "480px" }}>
        <iframe
          title={`Map of ${current.name}, Oregon — Poki Cards delivery coverage`}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(current.q)}&z=11&output=embed`}
          style={{ border: 0 }}
          className="absolute inset-0 h-full w-full"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-wrap justify-center gap-2 p-4">
          <div className="pointer-events-auto flex max-w-full flex-wrap justify-center gap-2 rounded-xl border border-[#f0dcc0] bg-[#fff7ea]/95 p-2 shadow-lg backdrop-blur">
            {LOCATIONS.map((loc) => (
              <button
                key={loc.name}
                type="button"
                onClick={() => setActive(loc.name)}
                aria-pressed={active === loc.name}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  active === loc.name
                    ? "bg-[#e7434f] text-white"
                    : "bg-white text-[#2b1d14] border border-[#f0dcc0] hover:border-[#e7434f]"
                }`}
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {loc.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
