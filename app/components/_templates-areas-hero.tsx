import Link from "next/link";
import { GeneratedImage_a53_service_area_master_template_10_pages__hero_1 } from "../../components/generated-assets";

export default function TemplatesAreasHero() {
  return (
    <section
      id="service-area-master-template-10-pages__hero-1"
      className="w-full bg-[#f5ead8] px-4 pt-10 pb-8 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <h1 className="text-center font-bold text-[#2b2118] leading-[1.15] text-3xl sm:text-4xl lg:text-[44px] tracking-tight">
          Pokemon Card Sales/Ecommerce Oregon —
          <br />
          Pokemon Card Sales/Ecommerce in Oregon
        </h1>

        <div className="relative mt-6 overflow-hidden rounded-xl">
          <GeneratedImage_a53_service_area_master_template_10_pages__hero_1 />
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#2b2118] px-7 py-3 text-sm font-semibold text-[#fdf6ec] transition-colors hover:bg-[#1c1510]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
