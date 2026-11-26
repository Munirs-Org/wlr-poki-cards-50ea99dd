"use client";

import { useState } from "react";

const LOCATIONS: { name: string; query: string }[] = [
  { name: "Eugene", query: "Eugene, OR" },
  { name: "Salem", query: "Salem, OR" },
  { name: "Portland", query: "Portland, OR" },
  { name: "Hillsboro", query: "Hillsboro, OR" },
  { name: "Bend", query: "Bend, OR" },
  { name: "Beaverton", query: "Beaverton, OR" },
  { name: "Medford", query: "Medford, OR" },
  { name: "Springfield", query: "Springfield, OR" },
  { name: "Corvallis", query: "Corvallis, OR" },
];

export default function ContactMap() {
  const [active, setActive] = useState(0);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(
    LOCATIONS[active].query
  )}&output=embed`;

  return (
    <section className="w-full">
      {/* Headline band */}
      <div className="w-full bg-[#fdeccd]">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-8">
            <div>
              <h2 className="text-[30px] leading-[1.2] font-bold text-[#2b1d14]">
                Serving all of Oregon
              </h2>
              <p className="mt-2 text-base leading-[1.5] text-[#2b1d14]">
                Highlight, stylized, not an embed.
              </p>
            </div>
            <div className="hidden lg:block" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Live map — full viewport width edge-to-edge */}
      <div className="relative z-0 isolate w-full">
        <iframe
          title="Poki Cards service area map"
          src={src}
          className="block w-full h-[420px]"
          style={{ border: 0 }}
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Floating location selector pills — pinned at map edge */}
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10">
          <div className="pointer-events-auto flex flex-wrap gap-2">
            {LOCATIONS.map((loc, i) => (
              <button
                key={loc.name}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  active === i
                    ? "bg-[#e7434f] text-white"
                    : "bg-white/90 text-[#2b1d14] border border-[#f0dcc0] hover:bg-[#ffefd2]"
                }`}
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
