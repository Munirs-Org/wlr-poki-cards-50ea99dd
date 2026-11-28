import Link from "next/link";
import { Truck, BadgeCheck, Layers, Sparkles } from "lucide-react";

const features = [
  {
    title: "Nationwide Delivery",
    body: "Every quote ships to fans, collectors, and duelists across the country — carefully packed and tracked from Oregon to your door.",
    icon: Truck,
  },
  {
    title: "Verified Quality Grading",
    body: "Cards are checked for quality and authenticity across graded and raw conditions, so you always know exactly what you're quoting.",
    icon: BadgeCheck,
  },
  {
    title: "Diverse Inventory",
    body: "Almost all cards in a wide range of types and graded qualities — from singles and booster packs to duelist decks and bulk lots.",
    icon: Layers,
  },
  {
    title: "Collector Expertise",
    body: "We speak collector fluently. Tell us what you're hunting and we'll confirm availability and current-date pricing with real card knowledge.",
    icon: Sparkles,
  },
];

export default function ServicesWhyChoose() {
  return (
    <section className="w-full bg-[#fff7ea] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
          {/* Left intro column */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#e7434f]">
              Why Poki Cards
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight text-[#2b1d14] md:text-4xl">
              Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Services
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#2b1d14]/80">
              Prices are listed, but availability and current-date pricing move
              fast — so every order starts with a quick quote. It&apos;s the
              simplest way to lock in the exact card, grade, and price before
              it&apos;s gone.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center rounded-md bg-[#e7434f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c93a45]"
            >
              get a quote
            </Link>

            {/* Illustrative badge illustration cluster */}
            <div
              id="services-why-illustration"
              className="mt-10 hidden md:block"
              aria-hidden="true"
            >
              <div className="relative h-40 w-full">
                <div className="absolute left-2 top-4 h-24 w-24 rounded-full bg-[#e7434f]/15" />
                <div className="absolute left-10 top-10 flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#e7434f] bg-white text-[#e7434f]">
                  <span className="font-[family-name:var(--font-display)] text-lg font-bold">
                    PK
                  </span>
                </div>
                <div className="absolute left-28 top-0 h-16 w-16 rounded-full bg-[#ffefd2] border border-[#f0dcc0]" />
                <div className="absolute left-40 top-16 h-20 w-20 rounded-2xl bg-[#2b1d14] rotate-6" />
                <div className="absolute left-44 top-20 h-16 w-16 rounded-xl bg-[#e7434f] -rotate-3" />
                <div className="absolute right-6 top-8 h-24 w-24 rounded-full bg-[#ffefd2] border border-[#f0dcc0]" />
                <div className="absolute right-16 top-2 h-10 w-10 rounded-full bg-[#e7434f]/30" />
              </div>
            </div>
          </div>

          {/* Right 2-column feature list */}
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-[#f0dcc0] bg-white p-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e7434f] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#2b1d14]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2b1d14]/80">
                    {feature.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
