import { Truck, BadgeCheck, Layers, UserRound } from "lucide-react";
import { GeneratedImage_a53_home__features_1 } from "../../components/generated-assets";

const features = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    text: "Secure, carefully packed delivery of your order, shipped nationwide from Oregon to collectors everywhere.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Quality Grading",
    text: "Every card is checked for verified quality and high-grade authenticity before it reaches you.",
  },
  {
    icon: Layers,
    title: "Diverse Inventory",
    text: "A broad inventory spanning singles, sealed booster packs, and collectibles for every kind of fan.",
  },
  {
    icon: UserRound,
    title: "Collector Expertise",
    text: "Collector expertise and honest guidance rooted in a genuine love of the hobby.",
  },
];

export default function HomeWhyChoose() {
  return (
    <section id="why-choose" className="w-full bg-[#faf3e8]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          {/* Left: illustration cluster + heading + intro */}
          <div>
            <div className="mb-6 h-44 w-full max-w-sm overflow-hidden rounded-[14px]">
              <GeneratedImage_a53_home__features_1 className="h-full w-full object-cover" />
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-tight text-[#1a1a1a] md:text-[26px]">
              Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Oregon
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#2b1d14]/80">
              As a different kind of Pokemon card store, Poki Cards pairs a curated
              selection with verified grading standards and nationwide delivery — so
              fans, collectors, and duelists can request a quote with total confidence.
            </p>
          </div>

          {/* Right: 2x2 feature grid */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e7434f] text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#1a1a1a]">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#2b1d14]/75">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
