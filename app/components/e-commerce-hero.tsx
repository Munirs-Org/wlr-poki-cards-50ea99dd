import Link from "next/link";
import { GeneratedImage_a53_e_commerce_sales__hero_1 } from "../../components/generated-assets";

export default function ECommerceHero() {
  return (
    <section
      id="e-commerce-sales__hero"
      className="w-full bg-[#fff7ea]"
      style={{ fontFamily: "'Space Grotesk','DM Sans',Arial,sans-serif" }}
    >
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-10 md:pt-14 md:pb-12">
        {/* Centered headline and paragraph */}
        <div className="text-center">
          <h1 className="text-[34px] font-bold leading-[1.1] tracking-tight text-[#1a1410] md:text-[44px]">
            E Commerce / Sales
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-[1.5] text-[#1a1410] md:text-[16px]">
            Your trusted destination for graded Pokémon cards, booster packs, and
            collector singles. Browse our extensive inventory and request your
            quote for rare holographic finds and duelist decks. While you
            can&apos;t buy directly online, we make it easy to secure the cards
            you need.
          </p>
        </div>

        {/* Full-width rounded photo with directional edge gradient stopping partway across */}
        <div className="relative mt-8 overflow-hidden rounded-[16px]">
          <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
            <GeneratedImage_a53_e_commerce_sales__hero_1
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Left-edge gradient fading toward the subject, stopping partway across */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10"
              style={{
                width: "38%",
                background:
                  "linear-gradient(90deg, rgba(43,29,20,0.55) 0%, rgba(43,29,20,0.28) 45%, rgba(43,29,20,0) 100%)",
              }}
            />
            {/* Top edge fade for headroom over the subject */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1/3"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,247,234,0.45) 0%, rgba(255,247,234,0) 100%)",
              }}
            />
          </div>
        </div>

        {/* Red pill CTA below the photo */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#e2493b] px-8 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#d13d30]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
