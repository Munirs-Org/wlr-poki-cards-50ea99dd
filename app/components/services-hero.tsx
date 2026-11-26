import Link from "next/link";
import { GeneratedImage_a53_services__hero_1 } from "../../components/generated-assets";

export default function ServicesHero() {
  return (
    <section
      data-region="services__hero-1"
      className="w-full"
      style={{ backgroundColor: "#fff7ea" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 pb-4 sm:pt-14">
        <h1
          className="text-center font-bold"
          style={{
            fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
            color: "#2b1d14",
            fontSize: "clamp(2rem, 5vw, 2.75rem)",
            lineHeight: 1.15,
          }}
        >
          Pokemon Card Sales/Ecommerce Services
        </h1>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:pb-16">
        <div className="relative overflow-hidden rounded-[14px]">
          <GeneratedImage_a53_services__hero_1 />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-24"
            style={{
              background:
                "linear-gradient(to top, rgba(17,19,21,0.45), rgba(17,19,21,0))",
            }}
          />
          <div className="absolute inset-x-0 bottom-4 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:opacity-90"
              style={{
                backgroundColor: "#2b2320",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              get a quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
