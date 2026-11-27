import Link from "next/link";
import { GeneratedImage_a53_home__hero_1 } from "../../components/generated-assets";

export default function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      data-region="home-hero"
      className="w-full bg-[#fff7ea] px-4 pb-12 pt-10 sm:px-6 md:pt-14"
    >
      <div className="mx-auto w-full max-w-6xl">
        <h1
          id="home-hero-heading"
          className="text-center font-[family-name:var(--font-display)] text-3xl font-bold leading-tight text-[#2b1d14] sm:text-4xl md:text-[40px] md:leading-[1.15]"
        >
          Pokemon Card Sales/Ecommerce Oregon — Poki Cards — Pokemon Card Sales/Ecommerce
        </h1>

        <div className="relative mt-6 w-full overflow-hidden rounded-[14px] border border-[#f0dcc0] md:mt-8">
          <div className="relative h-[320px] w-full sm:h-[420px] md:h-[480px]">
            <GeneratedImage_a53_home__hero_1 />
          </div>
        </div>

        <div className="mt-8 flex justify-center md:mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#2b1d14] px-8 py-3 font-[family-name:var(--font-body)] text-sm font-semibold text-white transition-colors hover:bg-[#e7434f]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
