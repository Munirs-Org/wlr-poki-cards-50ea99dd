import Link from "next/link";
import {
  BadgeCheck,
  Layers,
  Package,
  Heart,
  Truck,
  ShieldCheck,
} from "lucide-react";
import { GeneratedImage_a53_about__content_1 } from "../../components/generated-assets";

const principles = [
  {
    number: "1",
    label: "AUTHENTICITY",
    description: "Hand-verified, genuine cards.",
    icon: BadgeCheck,
  },
  {
    number: "2",
    label: "QUALITY",
    description: "Carefully graded and inspected cards.",
    icon: Layers,
  },
  {
    number: "3",
    label: "DIVERSITY",
    description: "Sourcing a massive variety across sets and types.",
    icon: Package,
  },
  {
    number: "4",
    label: "COLLECTOR FOCUS",
    description: "Dedicated to the collector journey, not just transactions.",
    icon: Heart,
  },
  {
    number: "5",
    label: "NATIONWIDE ACCESS",
    description: "Seamless shipping and reach to all US regions.",
    icon: Truck,
  },
  {
    number: "6",
    label: "TRUSTED SERVICE",
    description: "Reliable delivery nationwide with expert quotes.",
    icon: ShieldCheck,
  },
];

export default function AboutPrinciples() {
  return (
    <section
      id="about-principles"
      className="w-full bg-white"
      aria-labelledby="about-principles-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,300px)_1fr] md:gap-12">
          {/* Left tall graded-slab illustration */}
          <div className="relative h-72 w-full overflow-hidden rounded-xl border border-[#f0dcc0] md:h-full md:min-h-[420px]">
            <GeneratedImage_a53_about__content_1 className="h-full w-full object-cover" />
          </div>

          {/* Right: heading + 3x2 numbered card grid */}
          <div>
            <h2
              id="about-principles-heading"
              className="mb-8 text-2xl font-bold md:text-3xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#2b1d14" }}
            >
              Core Principles &amp; Craft Standards
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {principles.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.number}
                    className="flex flex-col rounded-xl border border-[#f0dcc0] bg-white p-5 shadow-[0_4px_12px_rgba(43,29,20,0.08)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className="text-3xl font-bold"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e7434f" }}
                      >
                        {item.number}.
                      </span>
                      <Icon className="h-8 w-8 shrink-0 text-[#e7434f]" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <h3
                      className="mt-3 text-sm font-bold uppercase tracking-wide"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#2b1d14" }}
                    >
                      {item.label}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#2b1d14]/80" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-[#e7434f] px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                get a quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
