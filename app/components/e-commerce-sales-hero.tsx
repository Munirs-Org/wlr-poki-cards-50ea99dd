import Link from "next/link";
import { GeneratedImage_a53_e_commerce_sales__hero_1 } from "../../components/generated-assets";

export default function ECommerceSalesHero() {
  return (
    <section
      id="e-commerce-sales__hero-1"
      className="w-full bg-[#fff7ea] pt-12 pb-10"
    >
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h1 className="font-bold tracking-tight text-[#1a1410] text-4xl md:text-[44px] leading-[1.1]">
          E Commerce / Sales
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base leading-relaxed text-[#1a1410]/90">
          Your trusted destination for graded Pokémon cards, booster packs, and
          collector singles. Browse our extensive inventory and request your
          quote for rare holographic finds and duelist decks. While you can&apos;t
          buy directly online, we make it easy to secure the cards you need.
        </p>

        <div className="relative mt-8 overflow-hidden rounded-[16px]">
          <div className="relative aspect-video w-full">
            <GeneratedImage_a53_e_commerce_sales__hero_1 className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#e7434f] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d13a45]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
