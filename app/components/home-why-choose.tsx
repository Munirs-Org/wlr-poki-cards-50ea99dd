import Link from "next/link";
import { Truck, BadgeCheck, BarChart3, UserCheck } from "lucide-react";
import { GeneratedImage_a53_home__features_1 } from "../../components/generated-assets";

const features = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    body: "We deliver carefully packed Pokemon cards to collectors across Oregon and nationwide.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Quality Grading",
    body: "Every card is checked for verified quality grading and high-quality condition.",
  },
  {
    icon: BarChart3,
    title: "Diverse Inventory",
    body: "A diverse inventory to suit diverse collectors, from singles to sealed product.",
  },
  {
    icon: UserCheck,
    title: "Collector Expertise",
    body: "Collector expertise with a knowledgeable team collectors trust.",
  },
];

export default function HomeWhyChoose() {
  return (
    <section className="w-full bg-[#faf3e8] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left illustration block */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-[14px] border border-[#d9c9ae] bg-[#ffefd2]">
              <GeneratedImage_a53_home__features_1 className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Center heading + paragraph */}
          <div className="lg:col-span-4">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-bold leading-[1.2] text-[#1a1a1a] md:text-[30px]">
              Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Oregon
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#2b1d14]/80">
              We offer a wide range of Pokemon Card Sales/Ecommerce options for
              fans, collectors, and duelists — with graded quality across
              nearly every card and nationwide delivery on every order.
            </p>
          </div>

          {/* Right 2x2 feature mini-grid */}
          <div className="lg:col-span-4">
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
              {features.map((f) => (
                <div key={f.title} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e7434f] text-white">
                    <f.icon className="h-4.5 w-4.5" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold text-[#1a1a1a]">
                      {f.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-snug text-[#2b1d14]/75">
                      {f.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-[#2b2118] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1a1a1a]"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
