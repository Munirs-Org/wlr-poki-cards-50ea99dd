import Link from "next/link";
import { GeneratedImage_a53_home__hero_1 } from "../../components/generated-assets";

export default function HomeHero() {
  return (
    <section
      data-region="home-hero"
      className="w-full"
      style={{ backgroundColor: "#faf3e8" }}
    >
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6">
        <h1
          className="text-center font-bold tracking-tight"
          style={{
            color: "#1a1a1a",
            fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
            fontSize: "clamp(28px, 4.5vw, 44px)",
            lineHeight: 1.15,
          }}
        >
          Pokemon Card Sales/Ecommerce Oregon — Poki Cards — Pokemon Card
          Sales/Ecommerce
        </h1>

        <div className="relative mt-8 overflow-hidden rounded-xl border border-[#d9c9ae]">
          <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
            <GeneratedImage_a53_home__hero_1 className="absolute inset-0 h-full w-full object-cover" />
            {/* subtle directional edge gradient fading in from the left edge */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(43,29,20,0.28) 0%, rgba(43,29,20,0.0) 38%)",
              }}
            />
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full px-8 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "#2b2118",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
