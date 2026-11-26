import Link from "next/link";
import { GeneratedImage_a53_service_area_master_template_10_pages__hero_1 } from "../../components/generated-assets";

export default function TemplateHero() {
  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#f5ead8" }}
      aria-labelledby="template-hero-heading"
    >
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 md:px-8">
        <h1
          id="template-hero-heading"
          className="text-center font-bold text-[#2b2118]"
          style={{
            fontFamily: "'Space Grotesk', 'Bricolage Grotesque', sans-serif",
            fontSize: "clamp(30px, 5vw, 44px)",
            lineHeight: 1.15,
          }}
        >
          Pokemon Card Sales/Ecommerce Oregon —{" "}
          <span className="block">Pokemon Card Sales/Ecommerce in Oregon</span>
        </h1>

        <div className="relative mt-8 overflow-hidden rounded-[12px]">
          <GeneratedImage_a53_service_area_master_template_10_pages__hero_1 className="absolute inset-0 h-full w-full object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(245,234,216,0.35) 0%, rgba(245,234,216,0) 40%)",
            }}
            aria-hidden="true"
          />
          <div className="relative aspect-[16/8] w-full" />
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#2b2118", fontFamily: "'DM Sans', sans-serif" }}
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
