import Link from "next/link";
import { GeneratedImage_a53_service_areas__cta_1 } from "../../components/generated-assets";

export default function ServiceAreasCta() {
  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#f7e8cf" }}
      aria-labelledby="service-areas-cta-heading"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-10 md:flex-row md:gap-8 md:py-12">
        {/* Illustration left */}
        <div className="relative h-40 w-full max-w-sm shrink-0 overflow-hidden rounded-xl md:h-44 md:w-64">
          <GeneratedImage_a53_service_areas__cta_1 className="h-full w-full object-cover" />
        </div>

        {/* Centered heading and copy */}
        <div className="flex-1 text-center">
          <h2
            id="service-areas-cta-heading"
            className="text-2xl font-bold leading-tight md:text-3xl"
            style={{ color: "#1c1c1c", fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)" }}
          >
            get a quote
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed md:text-base" style={{ color: "#2b2118" }}>
            Ready for expert card services in your Oregon community? Let us know what you are looking for!
          </p>
        </div>

        {/* Dark pill button right */}
        <div className="shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#2b2118" }}
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
