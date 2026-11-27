import { Truck, ShieldCheck, BarChart3, User } from "lucide-react";

const highlights = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    text: "We have our passion meeted delivery onr specific messes in Nationwide Delivery.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Quality Grading",
    text: "Verified quality and raw qualities and high quality quality.",
  },
  {
    icon: BarChart3,
    title: "Diverse Inventory",
    text: "Diverse inventory and compatity to deal diverse and coffeetory in additives.",
  },
  {
    icon: User,
    title: "Collector Expertise",
    text: "Collector expertise with loked and cteecierties and collector truorts.",
  },
];

export default function WlrServiceAreasWhy() {
  return (
    <section className="w-full bg-[#fdf6ec] py-14 px-6">
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left: heading + intro copy over illustration */}
        <div className="flex gap-6 items-start">
          <div
            className="hidden sm:flex h-40 w-36 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#2b2118] bg-white"
            aria-hidden="true"
          >
            {/* Illustrated card bundle: stylized cards + pokeball + shield */}
            <svg viewBox="0 0 120 120" className="h-32 w-32">
              <circle cx="26" cy="24" r="14" fill="#e9cfa3" />
              <path d="M14 24h24" stroke="#2b2118" strokeWidth="2" />
              <rect x="34" y="26" width="34" height="46" rx="6" fill="#d92b2b" stroke="#2b2118" strokeWidth="2.5" />
              <circle cx="51" cy="44" r="11" fill="#fff" stroke="#2b2118" strokeWidth="2.5" />
              <path d="M40 44h22" stroke="#2b2118" strokeWidth="2.5" />
              <circle cx="51" cy="44" r="3" fill="#fff" stroke="#2b2118" strokeWidth="2" />
              <path d="M74 22l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#d92b2b" stroke="#2b2118" strokeWidth="2" />
              <rect x="80" y="46" width="30" height="40" rx="6" fill="#e9cfa3" stroke="#2b2118" strokeWidth="2.5" />
              <rect x="10" y="62" width="20" height="34" rx="5" fill="#fff" stroke="#2b2118" strokeWidth="2.5" />
              <circle cx="20" cy="74" r="5" fill="#d92b2b" stroke="#2b2118" strokeWidth="2" />
            </svg>
          </div>
          <div>
            <h2 className="text-[26px] font-bold leading-[1.2] text-[#2b2118]">
              Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Oregon
            </h2>
            <p className="mt-4 text-[14px] leading-[1.5] text-[#2b2118]">
              We different ulliffere-ilitators for Pokemon Cards hin+ Pokemon Card Sales/Ecommerce.
            </p>
          </div>
        </div>

        {/* Right: 2x2 grid of icon + title + text highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3 items-start">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#d92b2b] text-white"
                aria-hidden="true"
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={2} />
              </span>
              <div>
                <h3 className="text-[14px] font-bold text-[#2b2118]">{title}</h3>
                <p className="mt-1 text-[12px] leading-[1.5] text-[#2b2118]/80">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
