import { Truck, BadgeCheck, BarChart3, UserRoundCheck } from "lucide-react";

const highlights = [
  {
    title: "Nationwide Delivery",
    text: "We deliver our passion-matched quality cards to collectors and duelists in every corner of the country, carefully packed and fully insured.",
    icon: "truck",
  },
  {
    title: "Verified Quality Grading",
    text: "Verified quality and raw cards in high-grade condition, with grading clearly listed on every card we offer.",
    icon: "badge",
  },
  {
    title: "Diverse Inventory",
    text: "Diverse inventory across sets, eras and rarity tiers — from commons to rare holographics — for collectors and competitors alike.",
    icon: "chart",
  },
  {
    title: "Collector Expertise",
    text: "Collector expertise with locked-in knowledge of card values and current market pricing on every quote.",
    icon: "collector",
  },
] as const;

function HighlightIcon({ kind }: { kind: (typeof highlights)[number]["icon"] }) {
  if (kind === "badge" || kind === "collector") {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d92b2b] text-white">
        {kind === "badge" ? (
          <BadgeCheck className="h-5 w-5" strokeWidth={2} />
        ) : (
          <UserRoundCheck className="h-5 w-5" strokeWidth={2} />
        )}
      </span>
    );
  }
  if (kind === "truck") {
    return <Truck className="h-9 w-9 shrink-0 text-[#d92b2b]" strokeWidth={2} />;
  }
  return <BarChart3 className="h-9 w-9 shrink-0 text-[#d92b2b]" strokeWidth={2} />;
}

export default function TemplatesAreasFeatures() {
  return (
    <section className="w-full bg-[#fdf6ec] py-14 md:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 md:grid-cols-[1fr_1.9fr] md:gap-8 lg:px-8">
        {/* Left illustration */}
        <div
          role="img"
          aria-label="Illustration of a collector browsing cards at a computer with packages and a shield badge"
          className="flex items-start justify-center"
        >
          <svg
            viewBox="0 0 260 220"
            className="h-auto w-full max-w-[300px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* shield badge */}
            <circle cx="196" cy="52" r="30" fill="#d92b2b" />
            <path
              d="M196 36l6 6h9v9l6 6-6 6v9h-9l-6 6-6-6h-9v-9l-6-6 6-6v-9h9l6-6z"
              fill="#fdf6ec"
            />
            {/* cloud */}
            <path
              d="M40 44c0-10 8-17 18-17 3 0 6 1 8 2 3-7 10-12 18-12 11 0 20 9 20 20 0 1 0 2 0 3 5 1 8 5 8 10H40c0-2 0-4 0-6z"
              fill="#e9cfa3"
            />
            {/* collector */}
            <circle cx="72" cy="104" r="20" fill="#f5c9a2" />
            <path
              d="M52 104c0-14 9-24 20-24s20 10 20 24c0 0-8-6-20-6s-20 6-20 6z"
              fill="#2b2118"
            />
            <path d="M36 176c0-26 16-44 36-44s36 18 36 44H36z" fill="#d92b2b" />
            {/* computer / monitor */}
            <rect x="108" y="96" width="76" height="54" rx="6" fill="#2b2118" />
            <rect x="114" y="102" width="64" height="42" rx="3" fill="#fdf6ec" />
            <rect x="120" y="110" width="24" height="6" rx="3" fill="#d92b2b" />
            <rect x="120" y="122" width="40" height="4" rx="2" fill="#e9cfa3" />
            <rect x="120" y="131" width="34" height="4" rx="2" fill="#e9cfa3" />
            <rect x="138" y="150" width="16" height="10" fill="#2b2118" />
            <rect x="124" y="160" width="44" height="6" rx="3" fill="#2b2118" />
            {/* trading cards */}
            <rect
              x="150"
              y="70"
              width="26"
              height="36"
              rx="3"
              transform="rotate(-10 150 70)"
              fill="#ffffff"
              stroke="#2b2118"
              strokeWidth="2"
            />
            <rect
              x="156"
              y="76"
              width="14"
              height="12"
              rx="2"
              transform="rotate(-10 156 76)"
              fill="#e9cfa3"
            />
            {/* package boxes */}
            <rect x="196" y="140" width="44" height="36" rx="4" fill="#e9cfa3" />
            <rect x="196" y="152" width="44" height="8" fill="#d92b2b" />
            <rect x="214" y="140" width="8" height="36" fill="#2b2118" opacity="0.15" />
            <rect x="208" y="176" width="36" height="30" rx="4" fill="#fdf6ec" stroke="#2b2118" strokeWidth="2" />
            <rect x="208" y="188" width="36" height="7" fill="#d92b2b" />
            {/* small card near collector */}
            <rect x="96" y="132" width="20" height="28" rx="3" fill="#ffffff" stroke="#2b2118" strokeWidth="2" />
            <circle cx="106" cy="142" r="5" fill="#d92b2b" />
          </svg>
        </div>

        {/* Right content */}
        <div>
          <h2 className="font-bold text-[#2b2118] text-2xl md:text-[26px] leading-[1.2] tracking-tight">
            Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Oregon
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#2b2118]">
            We offer a different experience for collectors and duelists — Pokemon
            Cards built on verified quality, diverse inventory and nationwide
            delivery for Pokemon Card Sales/Ecommerce.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
            {highlights.map((h) => (
              <div key={h.title} className="flex items-start gap-3">
                <HighlightIcon kind={h.icon} />
                <div>
                  <h3 className="text-sm font-bold text-[#2b2118]">{h.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#2b2118] opacity-80">
                    {h.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
