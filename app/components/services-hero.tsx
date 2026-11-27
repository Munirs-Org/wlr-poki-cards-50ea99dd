import Link from "next/link";
import { GeneratedImage_a53_services__hero_1 } from "@/components/generated-assets";

export default function ServicesHero() {
  return (
    <section
      data-region="services-hero"
      className="w-full"
      style={{ backgroundColor: "var(--color-background, #fff7ea)" }}
    >
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6">
        <h1
          className="text-center font-bold tracking-tight text-[#1a1a1a]"
          style={{
            fontFamily: "var(--font-display, 'Space Grotesk'), sans-serif",
            fontSize: "clamp(32px, 5vw, 44px)",
            lineHeight: 1.15,
          }}
        >
          Pokemon Card Sales &amp; Ecommerce Services
        </h1>

        <div className="relative mt-8 w-full overflow-hidden rounded-[14px]">
          <div className="relative">
            <GeneratedImage_a53_services__hero_1 className="h-[300px] w-full object-cover sm:h-[420px] md:h-[520px]" />

            {/* subtle directional edge gradient at bottom, fading up into the subject */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3"
              style={{
                background:
                  "linear-gradient(to top, rgba(17,19,21,0.45) 0%, rgba(17,19,21,0) 100%)",
              }}
            />

            {/* overlaid CTA pill centered near photo bottom */}
            <div className="absolute inset-x-0 bottom-8 flex justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full px-8 py-3 text-base font-semibold text-[#fff7ea] transition-colors"
                style={{
                  fontFamily: "var(--font-body, 'DM Sans'), sans-serif",
                  borderRadius: "999px",
                  backgroundColor: "var(--color-ink, #2b2320)",
                }}
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
