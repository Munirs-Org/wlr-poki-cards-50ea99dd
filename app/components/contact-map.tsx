"use client";

import { useState } from "react";

const LOCATIONS = [
  "Portland",
  "Hillsboro",
  "Salem",
  "Eugene",
  "Bend",
  "Beaverton",
  "Springfield",
  "Corvallis",
  "Medford",
  "Oregon City",
] as const;

export default function ContactMap() {
  const [active, setActive] = useState<string>("Eugene");

  const src = `https://maps.google.com/maps?q=${encodeURIComponent(
    `${active}, Oregon`
  )}&z=8&output=embed`;

  return (
    <section className="w-full bg-[#fdeccd]">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-8 pt-12 pb-10 px-6 lg:px-12">
        <div>
          <h2 className="font-bold text-[#2b1d14] text-[30px] leading-[1.2]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Serving all of Oregon
          </h2>
          <p className="mt-3 text-[16px] leading-[1.5] text-[#2b1d14]/80">
            Browse the map and tap a city to see where Poki Cards delivers
            across the state. Nationwide shipping is available for every
            order.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {LOCATIONS.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setActive(city)}
              aria-pressed={active === city}
              className={`rounded-full px-4 py-1.5 text-sm font-medium border transition-colors ${
                active === city
                  ? "bg-[#e7434f] text-white border-[#e7434f]"
                  : "bg-white text-[#2b1d14] border-[#2b1d14] hover:bg-[#ffefd2]"
              }`}
              style={{ borderRadius: "999px" }}
            >
              {city}
            </button>
          ))}
        </div>
      </div>
      <div className="relative z-0 isolate w-full">
        <iframe
          title="Poki Cards service area map — Oregon"
          src={src}
          style={{ border: 0 }}
          width="100%"
          height="480"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="pointer-events-none absolute left-4 top-4 z-10 flex max-w-[280px] flex-col gap-1.5">
          <div className="pointer-events-auto flex flex-wrap gap-1.5">
            {LOCATIONS.slice(0, 5).map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setActive(city)}
                aria-pressed={active === city}
                className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm transition-colors ${
                  active === city
                    ? "bg-[#e7434f] text-white"
                    : "bg-white/95 text-[#2b1d14] hover:bg-white"
                }`}
              >
                {city}
              </button>
            ))}
          </div>
          <div className="pointer-events-auto flex flex-wrap gap-1.5">
            {LOCATIONS.slice(5).map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setActive(city)}
                aria-pressed={active === city}
                className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm transition-colors ${
                  active === city
                    ? "bg-[#e7434f] text-white"
                    : "bg-white/95 text-[#2b1d14] hover:bg-white"
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
