import Link from "next/link";
import { GeneratedImage_a53_services__hero_1 } from "../../components/generated-assets";

export default function ServicesHero() {
  return (
    <section
      id="services-hero"
      aria-labelledby="services-hero-heading"
      className="w-full"
      style={{ backgroundColor: "#fdf3e3" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 pb-12 sm:px-6">
        <h1
          id="services-hero-heading"
          className="text-center font-bold"
          style={{
            fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
            color: "#2b1d14",
            fontSize: "clamp(2rem, 5vw, 2.75rem)",
            lineHeight: 1.15,
          }}
        >
          Pokemon Card Sales/Ecommerce Services
        </h1>

        <div className="relative mt-8 overflow-hidden rounded-2xl">
          <div className="relative h-[420px] w-full sm:h-[480px]">
            <GeneratedImage_a53_services__hero_1 />
            {/* directional edge gradients: soft fade on the left/top where the CTA and copy sit, subject stays clear */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(43,29,20,0) 55%, rgba(43,29,20,0.35) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(253,243,227,0.55) 0%, rgba(253,243,227,0) 32%)",
              }}
            />
            {/* centered CTA pill near lower edge of the photo, as in reference */}
            <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full px-8 py-3 text-base font-semibold transition-transform hover:scale-[1.03]"
                style={{
                  backgroundColor: "#2b2320",
                  color: "#fdf3e3",
                  borderRadius: "999px",
                  fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                }}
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
