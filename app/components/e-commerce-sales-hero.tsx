import Link from "next/link";
import { GeneratedImage_a53_e_commerce_sales__hero_1 } from "../../components/generated-assets";

export default function ECommerceSalesHero() {
  return (
    <section
      id="e-commerce-sales__hero-1"
      role="region"
      aria-label="E Commerce / Sales"
      className="w-full"
      style={{ backgroundColor: "#fff7ea" }}
    >
      <div className="mx-auto w-full max-w-5xl px-4 pt-12 pb-8 text-center">
        <h1
          className="font-bold text-[#1a1410]"
          style={{ fontSize: "clamp(34px, 5vw, 44px)", lineHeight: 1.1 }}
        >
          E Commerce / Sales
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-[#1a1410]/85">
          Your trusted destination for graded Pok&eacute;mon cards, booster packs, and
          collector singles. Browse our extensive inventory and request your quote for
          rare holographic finds and duelist decks. While you can&apos;t buy directly
          online, we make it easy to secure the cards you need.
        </p>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="relative isolate overflow-hidden rounded-[16px]">
          <GeneratedImage_a53_e_commerce_sales__hero_1 />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-16"
            style={{
              background:
                "linear-gradient(to top, rgba(26,20,16,0.25), rgba(26,20,16,0))",
            }}
          />
        </div>
      </div>

      <div className="mx-auto w-full max-w-5xl px-4 pb-12 pt-8 text-center">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90"
          style={{ backgroundColor: "#e2493b" }}
        >
          get a quote
        </Link>
      </div>
    </section>
  );
}
