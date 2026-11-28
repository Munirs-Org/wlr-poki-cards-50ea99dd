import Link from "next/link";
import { GeneratedImage_a53_e_commerce_sales__hero_1 } from "../../components/generated-assets";

export default function ECommerceHero() {
  return (
    <section
      id="e-commerce-sales__hero"
      className="w-full bg-[#fff7ea]"
      data-region="ecommerce-hero"
    >
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-10 md:pt-16">
        <h1 className="text-center font-[family-name:var(--font-display)] text-4xl md:text-[44px] font-bold leading-[1.1] text-[#1a1410]">
          E Commerce / Sales
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-center text-[15px] leading-[1.6] text-[#2b1d14]">
          Your trusted destination for graded Pokémon cards, booster packs, and
          collector singles. Browse our extensive inventory and request your
          quote for rare holographic finds and duelist decks. While you
          can&apos;t buy directly online, we make it easy to secure the cards
          you need.
        </p>

        <div className="relative mt-8 overflow-hidden rounded-[16px]">
          <div className="relative h-[320px] w-full md:h-[440px]">
            <div className="absolute inset-0">
              <GeneratedImage_a53_e_commerce_sales__hero_1 />
            </div>
            {/* directional edge gradient: subtle warm fade on the left, subject clear on the right */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3"
              style={{
                background:
                  "linear-gradient(to right, rgba(43,29,20,0.35), rgba(43,29,20,0))",
              }}
            />
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#e2493b] px-8 py-3 font-[family-name:var(--font-display)] text-[15px] font-semibold text-white transition-colors hover:bg-[#e7434f]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
