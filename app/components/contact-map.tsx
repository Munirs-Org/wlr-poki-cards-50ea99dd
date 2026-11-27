"use client";

import { useState } from "react";

const CITIES = [
  { name: "Eugene", query: "Eugene, Oregon" },
  { name: "Salem", query: "Salem, Oregon" },
  { name: "Portland", query: "Portland, Oregon" },
  { name: "Hillsboro", query: "Hillsboro, Oregon" },
  { name: "Bend", query: "Bend, Oregon" },
  { name: "Beaverton", query: "Beaverton, Oregon" },
  { name: "Medford", query: "Medford, Oregon" },
  { name: "Springfield", query: "Springfield, Oregon" },
  { name: "Corvallis", query: "Corvallis, Oregon" },
];

function mapSrc(query: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export default function ContactMap() {
  const [active, setActive] = useState("Portland");
  const activeQuery =
    CITIES.find((c) => c.name === active)?.query ?? "Oregon";

  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#fdeccd" }}
      aria-label="Serving all of Oregon"
    >
      <div className="w-full px-6 md:px-12 py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-10">
          {/* Left: heading + subtext */}
          <div>
            <h2
              className="font-bold"
              style={{
                color: "#2b1d14",
                fontSize: "30px",
                lineHeight: 1.2,
                fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
              }}
            >
              Serving all of Oregon
            </h2>
            <p
              className="mt-3"
              style={{
                color: "#2b1d14",
                fontSize: "16px",
                lineHeight: 1.5,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              We deliver nationwide, with dedicated coverage across our Oregon
              communities — select a city to explore the live map.
            </p>
          </div>

          {/* Right: live interactive map, edge-to-edge */}
          <div className="relative z-0 isolate">
            <div className="w-full" style={{ height: "360px" }}>
              <iframe
                key={active}
                title="Poki Cards service area map"
                src={mapSrc(activeQuery)}
                style={{ border: 0, width: "100%", height: "100%" }}
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Floating location selector pills pinned at the map edge */}
            <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap gap-2">
              {CITIES.map((city) => {
                const isActive = city.name === active;
                return (
                  <button
                    key={city.name}
                    type="button"
                    onClick={() => setActive(city.name)}
                    aria-pressed={isActive}
                    className="px-3 py-1.5 text-sm transition-colors"
                    style={{
                      borderRadius: "8px",
                      backgroundColor: isActive ? "#e7434f" : "#ffffff",
                      color: isActive ? "#ffffff" : "#2b1d14",
                      border: "1px solid #f0dcc0",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {city.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
