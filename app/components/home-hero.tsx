import Link from "next/link";
import { GeneratedImage_a53_home__hero_1 } from "../../components/generated-assets";

export default function HomeHero() {
  return (
    <section
      id="home__hero-1"
      className="w-full"
      style={{ backgroundColor: "#fff7ea" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 pb-6 sm:px-6 md:pt-14">
        <h1
          className="text-center font-bold tracking-tight"
          style={{
            color: "#2b1d14",
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(1.75rem, 4.2vw, 2.75rem)",
            lineHeight: 1.15,
          }}
        >
          Pokemon Card Sales/Ecommerce Oregon — Poki Cards — Pokemon Card
          Sales/Ecommerce
        </h1>

        <div className="relative mt-8 overflow-hidden rounded-2xl">
          <div className="relative aspect-[16/9] w-full">
            <GeneratedImage_a53_home__hero_1 />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3"
              style={{
                background:
                  "linear-gradient(to top, rgba(43,29,20,0.18), rgba(43,29,20,0))",
              }}
            />
          </div>
        </div>

        <div className="mt-8 flex justify-center pb-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#2b1d14", fontFamily: "'DM Sans', sans-serif" }}
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
