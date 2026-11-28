import { MapPin } from "lucide-react";

const citiesColumnOne = ["Oregon", "Eugene", "Salem", "Portland", "Hillsboro"];
const citiesColumnTwo = ["Bend", "Beaverton", "Medford", "Springfield", "Corvallis"];

export default function AboutServiceAreas() {
  return (
    <section className="w-full bg-[#fff7ea] py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* Left: heading + two-column city list */}
          <div>
            <h2 className="text-center font-bold text-[#2b1d14] md:text-left" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "32px", lineHeight: 1.2 }}>
              Service Areas / Coverage
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-x-10 gap-y-2 max-w-md">
              <ul className="space-y-2">
                {citiesColumnOne.map((city) => (
                  <li key={city} className="flex items-center gap-2 text-[#2b1d14]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e7434f]" aria-hidden="true" />
                    <span className="font-medium">{city}</span>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {citiesColumnTwo.map((city) => (
                  <li key={city} className="flex items-center gap-2 text-[#2b1d14]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e7434f]" aria-hidden="true" />
                    <span className="font-medium">{city}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 text-sm text-[#2b1d14]/70" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Statewide delivery across Oregon.
            </p>
          </div>

          {/* Right: Oregon state map illustration with location pins */}
          <div className="flex justify-center md:justify-end" aria-label="Illustrated Oregon state map with location pins">
            <svg viewBox="0 0 320 220" className="h-auto w-full max-w-md" role="img" aria-label="Oregon map illustration showing Poki Cards service areas">
              {/* Oregon state silhouette */}
              <path
                d="M42 58 L60 40 L110 34 L150 30 L200 26 L246 24 L268 40 L282 46 L280 74 L276 110 L272 150 L268 178 L262 190 L200 194 L150 190 L110 186 L80 182 L58 178 L52 150 L48 120 L44 90 Z"
                fill="#f6dfae"
                stroke="#2b1d14"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Pins */}
              {[
                { x: 118, y: 78, label: "Portland" },
                { x: 108, y: 96, label: "Salem" },
                { x: 96, y: 118, label: "Eugene" },
                { x: 130, y: 112, label: "Corvallis" },
                { x: 118, y: 132, label: "Springfield" },
                { x: 148, y: 150, label: "Medford" },
                { x: 210, y: 90, label: "Bend" },
                { x: 62, y: 82, label: "Hillsboro" },
                { x: 78, y: 92, label: "Beaverton" },
              ].map((pin) => (
                <g key={pin.label} transform={`translate(${pin.x}, ${pin.y})`}>
                  <path
                    d="M0 -14 C-7 -14 -11 -9 -11 -4 C-11 3 0 12 0 12 C0 12 11 3 11 -4 C11 -9 7 -14 0 -14 Z"
                    fill="#e7434f"
                    stroke="#2b1d14"
                    strokeWidth="2"
                  />
                  <circle cx="0" cy="-4" r="3.5" fill="#fff7ea" />
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
