import Link from "next/link";
import { GeneratedImage_a53_service_areas__cta_1 } from "../../components/generated-assets";

export default function ServiceAreasCta() {
  return (
    <section
      aria-labelledby="service-areas-cta-heading"
      className="w-full bg-[#f7e8cf]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-10 md:flex-row md:gap-8 md:px-6">
        {/* Illustration left */}
        <div className="h-40 w-full max-w-[280px] shrink-0 overflow-hidden rounded-[16px] md:h-32 md:w-[240px]">
          <GeneratedImage_a53_service_areas__cta_1 className="h-full w-full object-cover" />
        </div>

        {/* Centered heading + copy */}
        <div className="flex-1 text-center">
          <h2
            id="service-areas-cta-heading"
            className="text-2xl font-bold text-[#1c1c1c]"
          >
            get a quote
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#1c1c1c]">
            Ready for expert card services in your Oregon community? Let us
            know what you are looking for!
          </p>
        </div>

        {/* Dark pill button right */}
        <div className="shrink-0">
          <Link
            href="/contact"
            className="inline-block rounded-[999px] bg-[#2b2118] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1c1c1c]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
