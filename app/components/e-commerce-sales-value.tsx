import {
  ShieldCheck,
  Truck,
  Boxes,
  Heart,
} from "lucide-react";
import { GeneratedImage_a53_e_commerce_sales__content_1 } from "../../components/generated-assets";

const bullets = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    text: "We handle secure shipping across Oregon and the entire USA.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Quality",
    text: "Transparent grading standards for every listing.",
  },
  {
    icon: Boxes,
    title: "Massive Inventory",
    text: "Rare holographics, modern packs, and sealed decks.",
  },
  {
    icon: Heart,
    title: "Collector Focus",
    text: "Expert knowledge to help you find that perfect card.",
  },
];

export default function ECommerceSalesValue() {
  return (
    <section className="w-full bg-[#fff7ea] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12 items-center">
          {/* Left photo */}
          <div className="relative overflow-hidden rounded-[16px] border border-[#f0dcc0] h-72 md:h-96">
            <GeneratedImage_a53_e_commerce_sales__content_1 className="h-full w-full object-cover" />
          </div>

          {/* Right content */}
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-[24px] md:text-[28px] font-bold leading-[1.2] text-[#2b1d14]">
              Why Choose Poki Cards for E Commerce / Sales
            </h2>
            <ul className="mt-6 space-y-5">
              {bullets.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e7434f]/10 text-[#e7434f]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-[15px] leading-[1.5] text-[#2b1d14]">
                    <span className="font-semibold">{title}</span> — {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
