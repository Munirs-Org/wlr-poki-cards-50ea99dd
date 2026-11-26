import {
  Truck,
  BadgeCheck,
  BarChart3,
  UserRound,
} from "lucide-react";
import { GeneratedImage_a53_home__features_1 } from "../../components/generated-assets";

const features = [
  {
    title: "Nationwide Delivery",
    body: "We deliver ordered Pokemon cards to fans, collectors and duelists across the country, with careful packing and nationwide coverage.",
    Icon: Truck,
  },
  {
    title: "Verified Quality Grading",
    body: "Every card is listed with verified quality and high expertise, so you always know the graded standard you are requesting.",
    Icon: BadgeCheck,
  },
  {
    title: "Diverse Inventory",
    body: "A diverse inventory across card types and collectory tiers — from singles and booster packs to rare holographics and duelist decks.",
    Icon: BarChart3,
  },
  {
    title: "Collector Expertise",
    body: "Collector expertise with locked and exacting standards, backed by a team that knows the hobby and collector trusts.",
    Icon: UserRound,
  },
];

export default function HomeFeatures() {
  return (
    <section
      id="home__features"
      className="w-full bg-[#faf3e8]"
      aria-labelledby="home-features-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          {/* Left illustration */}
          <div className="relative min-h-[260px] overflow-hidden rounded-xl">
            <GeneratedImage_a53_home__features_1 className="h-full w-full object-cover" />
          </div>

          {/* Right content */}
          <div>
            <h2
              id="home-features-heading"
              className="font-display text-[26px] font-bold leading-[1.2] text-[#1a1a1a] md:text-[28px]"
            >
              Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Oregon
            </h2>
            <p className="mt-3 max-w-md text-[14px] leading-[1.5] text-[#1a1a1a]/80">
              We offer different collections of Pokemon cards for fans,
              collectors and duelists — with almost all cards available in
              different types of graded quality for Pokemon Card Sales/Ecommerce.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {features.map(({ title, body, Icon }) => (
                <div key={title} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e63946] text-white"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="text-[14px] font-bold leading-[1.3] text-[#1a1a1a]">
                      {title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[1.5] text-[#1a1a1a]/75">
                      {body}
                    </p>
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
