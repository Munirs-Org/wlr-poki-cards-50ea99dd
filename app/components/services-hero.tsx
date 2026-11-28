import Link from "next/link";
import { GeneratedImage_a53_services__hero_1 } from "../../components/generated-assets";

export default function ServicesHero() {
  return (
    <section
      id="services-hero"
      data-region="services-hero"
      className="w-full bg-[#fdf3e3] pt-6 pb-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h1 className="text-center font-bold tracking-tight text-[#1a1a1a] text-3xl sm:text-4xl lg:text-[44px] leading-[1.15]">
          Pokemon Card Sales/Ecommerce Services
        </h1>
        <div className="relative mt-8 overflow-hidden rounded-[14px]">
          <div className="relative h-[320px] sm:h-[420px] lg:h-[480px] w-full">
            <GeneratedImage_a53_services__hero_1 />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
              <Link
                href="/contact"
                className="rounded-full bg-[#2b2320] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1a1a1a]"
              >
                get a quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
