import { Truck, BadgeCheck, BarChart3, User } from "lucide-react";
import { GeneratedImage_a53_home__features_1 } from "../../components/generated-assets";

const features = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    text: "We ship Pokemon cards to fans and collectors across the nation with careful, secure packaging.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Quality Grading",
    text: "Verified quality and new availability on high quality grading.",
  },
  {
    icon: BarChart3,
    title: "Diverse Inventory",
    text: "Diverse inventory and compatibility to suit diverse and collector in additers.",
  },
  {
    icon: User,
    title: "Collector Expertise",
    text: "Collector expertise with looked and ecatmoustets and collector truuists.",
  },
];

export default function HomeFeatures() {
  return (
    <section className="w-full bg-[#faf3e8]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-14 md:grid-cols-[320px_1fr] md:gap-12">
        {/* Left illustration */}
        <div className="relative flex items-center justify-center">
          <GeneratedImage_a53_home__features_1 className="h-full w-full object-cover" />
        </div>

        {/* Right content */}
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-tight text-[#1a1a1a] md:text-[26px]">
            Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Oregon
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#1a1a1a]/80">
            We differentiate ourselves for Pokemon Cards fans, collectors and
            duelists looking for Pokemon Card Sales/Ecommerce.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e63946] text-white">
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#1a1a1a]">
                      {f.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#1a1a1a]/70">
                      {f.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
