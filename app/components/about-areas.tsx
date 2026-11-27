import { MapPin, Sparkles } from "lucide-react";

const colA = ["Oregon", "Eugene", "Salem", "Portland", "Hillsboro"];
const colB = ["Bend", "Beaverton", "Medford", "Springfield", "Corvallis"];

export default function AboutAreas() {
  return (
    <section className="w-full bg-[#fff7ea] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          {/* Left: heading + two-column city list */}
          <div className="md:pl-6">
            <h2 className="font-bold text-[#2b1d14] text-[32px] leading-[1.2]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Service Areas / Coverage
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-x-10 max-w-sm">
              <ul className="space-y-2">
                {colA.map((city) => (
                  <li key={city} className="flex items-center gap-2 text-[17px] font-semibold text-[#2b1d14]">
                    <span className="text-[#e7434f]">
                      <MapPin size={14} strokeWidth={2.5} />
                    </span>
                    {city}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {colB.map((city) => (
                  <li key={city} className="flex items-center gap-2 text-[17px] font-semibold text-[#2b1d14]">
                    <span className="text-[#e7434f]">
                      <MapPin size={14} strokeWidth={2.5} />
                    </span>
                    {city}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 text-[15px] text-[#2b1d14]/70">
              Statewide delivery across Oregon — request a quote for availability and current pricing in your area.
            </p>
          </div>

          {/* Right: Oregon state silhouette with red location pins */}
          <div className="relative flex justify-center md:justify-end">
            <svg viewBox="0 0 300 220" className="w-full max-w-md" role="img" aria-label="Map of Oregon with service area pins">
              {/* Oregon silhouette */}
              <path
                d="M28 38 L112 30 L118 40 L150 44 L172 38 L206 46 L262 44 L268 60 L272 96 L280 150 L276 178 L200 182 L140 178 L96 172 L60 164 L40 150 L34 110 L26 70 Z"
                fill="#f6d9a8"
                stroke="#2b1d14"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Red pins approximating the listed cities */}
              {[
                { x: 92, y: 92 }, // Portland / Hillsboro area
                { x: 104, y: 104 }, // Salem
                { x: 96, y: 124 }, // Eugene / Springfield
                { x: 168, y: 116 }, // Bend
                { x: 200, y: 96 }, // Pendleton-side coverage
                { x: 236, y: 148 }, // Medford
              ].map((p, i) => (
                <g key={i} transform={`translate(${p.x} ${p.y})`}>
                  <path
                    d="M0 -12 C-6 -12 -9 -7 -9 -3 C-9 3 0 12 0 12 C0 12 9 3 9 -3 C9 -7 6 -12 0 -12 Z"
                    fill="#e7434f"
                    stroke="#7a1f26"
                    strokeWidth="1.5"
                  />
                  <circle cx="0" cy="-3.5" r="3" fill="#fff7ea" />
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Small decorative card illustration bottom-left */}
        <div className="relative mt-8 flex items-start">
          <div className="relative -ml-1 flex h-24 w-40 items-center justify-center">
            <Sparkles size={18} className="absolute left-2 top-2 text-[#f2c14e]" aria-hidden />
            {/* small stylized card stack */}
            <div className="relative h-20 w-14 rotate-[-8deg] rounded-md border-2 border-[#2b1d14] bg-white shadow-sm">
              <div className="m-1.5 h-8 rounded-sm border border-[#f0dcc0] bg-[#ffefd2]" />
              <div className="mx-1.5 h-2 rounded-sm bg-[#f0dcc0]" />
              <div className="mx-1.5 mt-1 h-2 w-2/3 rounded-sm bg-[#f0dcc0]" />
            </div>
            <div className="relative -ml-4 h-20 w-14 rotate-[6deg] rounded-md border-2 border-[#2b1d14] bg-white shadow-sm">
              <div className="m-1.5 h-8 rounded-sm bg-[#e7434f]/20 border border-[#f0dcc0]" />
              <div className="mx-1.5 h-2 rounded-sm bg-[#f0dcc0]" />
              <div className="mx-1.5 mt-1 h-2 w-2/3 rounded-sm bg-[#f0dcc0]" />
            </div>
            <Sparkles size={14} className="absolute right-4 top-6 text-[#f2c14e]" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
