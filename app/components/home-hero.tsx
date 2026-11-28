import Link from "next/link";
import { GeneratedImage_a53_home__hero_1 } from "../../components/generated-assets";

export default function HomeHero() {
  return (
    <section className="w-full bg-[#faf3e8] pt-10 pb-12">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h1 className="text-center font-bold tracking-tight text-[#2b1d14] text-3xl sm:text-4xl md:text-[44px] leading-[1.15]">
          Pokemon Card Sales/Ecommerce Oregon — Poki Cards — Pokemon Card Sales/Ecommerce
        </h1>

        <div className="relative mt-8 w-full overflow-hidden rounded-xl border border-[#d9c9ae]">
          <div className="relative aspect-[16/9] w-full">
            <GeneratedImage_a53_home__hero_1 />
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#2b2118] px-8 py-3 text-sm font-semibold text-[#faf3e8] transition-colors hover:bg-[#e7434f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e7434f]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
