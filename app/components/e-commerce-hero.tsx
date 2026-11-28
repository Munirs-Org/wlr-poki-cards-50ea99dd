import Link from "next/link";
import { GeneratedImage_a53_e_commerce_sales__hero_1 } from "../../components/generated-assets";

export default function ECommerceHero() {
  return (
    <section
      id="e-commerce-hero"
      className="w-full bg-[#fff7ea]"
      style={{ fontFamily: "'Space Grotesk', 'DM Sans', sans-serif" }}
    >
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-10 text-center">
        <h1 className="text-4xl md:text-[44px] font-bold leading-[1.1] tracking-tight text-[#1a1410]">
          E Commerce / Sales
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-relaxed text-[#2b1d14]">
          Your trusted destination for graded Pok&#233;mon cards, booster packs, and collector
          singles. Browse our extensive inventory and request your quote for rare holographic
          finds and duelist decks. While you can&apos;t buy directly online, we make it easy
          to secure the cards you need.
        </p>

        <div className="mt-8 overflow-hidden rounded-[16px] border border-[#f0dcc0]">
          <div className="relative">
            <GeneratedImage_a53_e_commerce_sales__hero_1 />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(255,247,234,0.55) 0%, rgba(255,247,234,0.25) 30%, rgba(255,247,234,0) 55%)",
              }}
            />
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#e7434f] px-8 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#cf3a45]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
