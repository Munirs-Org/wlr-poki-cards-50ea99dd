import Link from "next/link";
import { GeneratedImage_a53_service_areas__hero_1 } from "../../components/generated-assets";

export default function ServiceAreasHero() {
  return (
    <section
      id="service-areas-hero"
      className="w-full bg-[#fdf3e3] pt-12 pb-10 sm:pt-16"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h1 className="text-center font-display text-3xl sm:text-4xl md:text-[44px] font-bold leading-[1.15] text-[#1c1c1c]">
          Service Areas
          <br />
          Poki Cards — Service Areas
        </h1>

        <div className="relative mt-6 sm:mt-8 overflow-hidden rounded-[16px]">
          <div className="relative h-[280px] sm:h-[360px] md:h-[440px] w-full">
            <GeneratedImage_a53_service_areas__hero_1 className="absolute inset-0 h-full w-full object-cover" />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#2b2118]/55 to-transparent"
            />
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-[#2b2118] px-7 py-3 text-sm font-semibold text-[#fdf3e3] transition-colors hover:bg-[#e7434f]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
