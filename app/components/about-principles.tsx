import Link from "next/link";
import {
  BadgeCheck,
  Gem,
  Layers,
  HeartHandshake,
  Truck,
  ShieldCheck,
} from "lucide-react";
import {
  GeneratedImage_a53_about__content_1,
  GeneratedImage_a53_about__content_2_1,
  GeneratedImage_a53_about__content_3_1,
} from "../../components/generated-assets";

const principles = [
  {
    number: "1.",
    title: "AUTHENTICITY",
    description: "Hand-verified, genuine cards.",
    icon: BadgeCheck,
    image: GeneratedImage_a53_about__content_1,
  },
  {
    number: "2.",
    title: "QUALITY",
    description: "Detailed assessment and honest representation of card condition.",
    icon: Gem,
    image: null,
  },
  {
    number: "3.",
    title: "DIVERSITY",
    description: "Sourcing a massive variety across sets and types.",
    icon: Layers,
    image: null,
  },
  {
    number: "4.",
    title: "COLLECTOR FOCUS",
    description: "Dedicated to the collector journey, not just transactions.",
    icon: HeartHandshake,
    image: null,
  },
  {
    number: "5.",
    title: "NATIONWIDE ACCESS",
    description: "Seamless shipping and reach to all US regions.",
    icon: Truck,
    image: GeneratedImage_a53_about__content_3_1,
  },
  {
    number: "6.",
    title: "TRUSTED SERVICE",
    description: "Built on reliable processes, fair dealings, and expert quotes.",
    icon: ShieldCheck,
    image: null,
  },
] as const;

export default function AboutPrinciples() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center text-3xl md:text-4xl font-bold text-[#2b1d14] font-[family-name:var(--font-display)]">
          Core Principles &amp; Craft Standards
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-[280px_1fr]">
          {/* Left tall illustrated graded-card slab */}
          <div className="overflow-hidden rounded-xl border border-[#f0dcc0] bg-[#fff7ea] shadow-[0_4px_12px_rgba(43,43,43,0.08)]">
            <div className="relative h-72 md:h-full min-h-[420px]">
              <GeneratedImage_a53_about__content_2_1 className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Right numbered grid of 6 cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => {
              const Icon = p.icon;
              const SlotImage = p.image;
              return (
                <div
                  key={p.title}
                  className="flex flex-col rounded-xl border border-[#f0dcc0] bg-white p-5 shadow-[0_4px_12px_rgba(43,43,43,0.08)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-4xl font-bold text-[#2b1d14] font-[family-name:var(--font-display)]">
                      {p.number}
                    </span>
                    {SlotImage ? (
                      <div className="h-14 w-14 overflow-hidden rounded-full border border-[#f0dcc0]">
                        <SlotImage className="h-full w-full object-cover" />
                      </div>
                    ) : (
                      <Icon className="h-9 w-9 text-[#e7434f]" strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-4 text-lg font-bold tracking-wide text-[#2b1d14] font-[family-name:var(--font-display)]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2b1d14]/75">
                    {p.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg bg-[#e7434f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d13641]"
          >
            Get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
