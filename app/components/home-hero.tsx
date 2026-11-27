import Link from "next/link";
import { GeneratedImage_a53_home__hero_1 } from "../../components/generated-assets";

export default function HomeHero() {
  return (
    <section
      id="home__hero"
      className="relative w-full bg-[#fff7ea]"
      style={{ fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 pb-12 sm:px-6 md:pt-14">
        <h1 className="text-center text-3xl font-bold leading-tight tracking-tight text-[#2b1d14] sm:text-4xl md:text-[40px] md:leading-[1.15]">
          Pokemon Card Sales/Ecommerce Oregon — Poki Cards — Pokemon Card
          Sales/Ecommerce
        </h1>

        <div className="relative mt-8 w-full overflow-hidden rounded-[14px]">
          <GeneratedImage_a53_home__hero_1 />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(43,29,20,0.35) 0%, rgba(43,29,20,0.12) 28%, rgba(43,29,20,0) 45%)",
            }}
          />
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#2b1d14] px-8 py-3 text-sm font-medium text-[#fff7ea] transition-colors hover:bg-[#4a3526]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
