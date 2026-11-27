import Link from "next/link";
import { GeneratedImage_a53_service_areas__hero_1 } from "../../components/generated-assets";

export default function ServiceAreasHero() {
  return (
    <section
      data-region="service-areas__hero-1"
      className="w-full bg-[#fdf3e3] pt-10 pb-8"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-center font-bold text-[#2b1d14] text-4xl md:text-[44px] leading-[1.15] tracking-tight">
          Service Areas
          <br />
          Poki Cards — Service Areas
        </h1>

        <div className="relative mt-6 overflow-hidden rounded-2xl">
          <GeneratedImage_a53_service_areas__hero_1 />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-transparent" />
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/service-areas"
            className="inline-flex items-center justify-center rounded-full bg-[#2b2118] px-8 py-3 text-sm font-semibold text-white hover:bg-[#3a2c20] transition-colors"
          >
            Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
