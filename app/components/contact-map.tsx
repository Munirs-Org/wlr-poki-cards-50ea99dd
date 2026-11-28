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
];

// Approximate relative positions (percent) of cities on a stylized Oregon map.
const CITY_POINTS: Record<string, { x: number; y: number }> = {
  Portland: { x: 30, y: 22 },
  Hillsboro: { x: 24, y: 24 },
  Beaverton: { x: 28, y: 27 },
  Salem: { x: 28, y: 36 },
  Corvallis: { x: 26, y: 44 },
  Eugene: { x: 26, y: 52 },
  Springfield: { x: 32, y: 53 },
  Bend: { x: 48, y: 44 },
  Medford: { x: 18, y: 82 },
};

export default function ContactMap() {
  const [active, setActive] = useState("Eugene");
  const point = CITY_POINTS[active] ?? { x: 50, y: 50 };

  return (
    <section className="w-full">
      <div className="w-full bg-[#fdeccd]">
        <div className="w-full px-6 py-10">
          <h2 className="font-bold text-[#2b1d14] text-[30px] leading-[1.2]">
            Serving all of Oregon
          </h2>
          <p className="mt-1 text-[#2b1d14] text-[16px] leading-[1.5]">
            Select a city to explore the area Poki Cards serves.
          </p>
        </div>
      </div>

      <div className="relative w-full h-[70vh] min-h-[420px] z-0 isolate bg-[#fdeccd]">
        {/* Self-contained static Oregon region map — no network requests */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          role="img"
          aria-label={`Stylized map of Oregon highlighting ${active}`}
          className="absolute inset-0 w-full h-full"
        >
          {/* Oregon state silhouette */}
          <path
            d="M6,14 L74,10 L96,26 L94,58 L88,72 L84,90 L20,92 L10,70 L4,40 Z"
            fill="#f7e3bd"
            stroke="#2b1d14"
            strokeWidth="0.6"
          />
          {LOCATIONS.map((city) => {
            const p = CITY_POINTS[city];
            const isActive = city === active;
            return (
              <g key={city}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isActive ? 2.4 : 1.4}
                  fill={isActive ? "#e7434f" : "#2b1d14"}
                />
                <text
                  x={p.x + 3}
                  y={p.y + 1.2}
                  fontSize="3"
                  fill="#2b1d14"
                  fontWeight={isActive ? 700 : 400}
                >
                  {city}
                </text>
              </g>
            );
          })}
          {/* Highlight ring for the active city */}
          <circle
            cx={point.x}
            cy={point.y}
            r="4.5"
            fill="none"
            stroke="#e7434f"
            strokeWidth="0.6"
          />
        </svg>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-wrap gap-2 p-4 justify-start">
          {LOCATIONS.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setActive(city)}
              aria-pressed={active === city}
              className={`pointer-events-auto rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                active === city
                  ? "bg-[#e7434f] text-white shadow-md"
                  : "bg-white/90 text-[#2b1d14] shadow-sm hover:bg-white"
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
