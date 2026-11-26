import {
  Truck,
  BadgeCheck,
  Layers,
  UserCheck,
  Search,
  Heart,
  ClipboardList,
  PackageCheck,
} from "lucide-react";
import { GeneratedImage_a53_service_area_master_template_10_pages__hero_1 } from "@/components/generated-assets";

const highlights = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    text: "We ship securely to collectors nationwide, with careful packaging on every order.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Quality Grading",
    text: "Every card is verified for quality and high collector standards before it ships.",
  },
  {
    icon: Layers,
    title: "Diverse Inventory",
    text: "A wide and constantly refreshed inventory across sets, eras, and rarities.",
  },
  {
    icon: UserCheck,
    title: "Collector Expertise",
    text: "Real collector expertise and a team that understands what collectors value.",
  },
];

const steps = [
  {
    icon: Search,
    numeral: "1.",
    title: "Browse Cards",
    text: "Browse our graded cards and booster packs right here on the Poki Cards site.",
  },
  {
    icon: Heart,
    numeral: "2.",
    title: "Select Favorites",
    text: "Select the cards you want and add your favorites to a quote list.",
  },
  {
    icon: ClipboardList,
    numeral: "3.",
    title: "Request a Quote",
    text: "Request a quote on availability and current pricing through our form.",
  },
  {
    icon: PackageCheck,
    numeral: "4.",
    title: "Confirm Order",
    text: "Confirm your order and we'll prepare it for secure nationwide delivery.",
  },
];

export default function TemplateWhySteps() {
  return (
    <>
      <section className="w-full bg-[#fdf6ec] py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="relative h-64 w-full overflow-hidden rounded-[10px] md:h-full">
            <GeneratedImage_a53_service_area_master_template_10_pages__hero_1 className="h-full w-full object-cover" />
          </div>
          <div>
            <h2 className="text-[#2b2118] text-[26px] font-bold leading-[1.2] md:text-[32px]">
              Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Oregon
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#2b2118]/80">
              We offer a diverse collection of Pokemon cards for fans, duelists,
              and collectors — with graded quality options and reliable
              nationwide service.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e7434f]">
                    <item.icon className="h-5 w-5 text-[#fdf6ec]" strokeWidth={2} />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-[#2b2118]">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#2b2118]/75">
                      {item.text}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#ffefd2] py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.title}>
              <div className="flex items-center gap-4">
                <span className="text-[44px] font-bold leading-none text-[#2b2118]">
                  {step.numeral}
                </span>
                <span className="flex h-14 w-14 items-center justify-center rounded-[10px] border-[1.5px] border-[#2b2118] bg-[#fdf6ec]">
                  <step.icon className="h-6 w-6 text-[#e7434f]" strokeWidth={2} />
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#2b2118]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2b2118]/75">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
