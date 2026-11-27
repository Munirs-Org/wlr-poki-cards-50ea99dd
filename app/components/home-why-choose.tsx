import { Truck, BadgeCheck, BarChart3, UserCheck } from "lucide-react";
import { GeneratedImage_a53_home__features_1 } from "../../components/generated-assets";

const features = [
  {
    title: "Nationwide Delivery",
    body: "We have our passion-matched delivery of specific assortments nationwide, delivering collector orders to fans everywhere.",
    Icon: Truck,
  },
  {
    title: "Verified Quality Grading",
    body: "Verified quality and new market checks deliver high expert quality.",
    Icon: BadgeCheck,
  },
  {
    title: "Diverse Inventory",
    body: "Diverse inventory and compatibility to see diverse and collectory additions.",
    Icon: BarChart3,
  },
  {
    title: "Collector Expertise",
    body: "Collector expertise with locked and exact quality traits and collector truths.",
    Icon: UserCheck,
  },
];

export default function HomeWhyChoose() {
  return (
    <section className="w-full bg-[#faf3e8] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_2fr] md:gap-12">
          {/* Left illustration column */}
          <div className="flex items-start justify-center md:justify-start">
            <div className="h-44 w-44 overflow-hidden md:h-52 md:w-52">
              <GeneratedImage_a53_home__features_1 className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Right text column with 2x2 icon feature grid */}
          <div>
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#1a1a1a] md:text-[30px]">
              Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Oregon
            </h2>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.5] text-[#1a1a1a]">
              We differentiate ourselves for Pokemon Cards within Pokemon Card Sales/Ecommerce.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {features.map(({ title, body, Icon }) => (
                <div key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#e63946] text-white">
                    <Icon className="h-4.5 w-4.5" style={{ width: 18, height: 18 }} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold text-[#1a1a1a]">{title}</h3>
                    <p className="mt-1 text-[13px] leading-[1.5] text-[#4a3f35]">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
