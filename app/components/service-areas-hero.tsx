import Link from "next/link";
import { GeneratedImage_a53_service_areas__hero_1 } from "../../components/generated-assets";

export default function ServiceAreasHero() {
  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#fdf3e3" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-12 pb-10 sm:px-6 md:pt-16">
        <h1
          className="text-center font-bold"
          style={{
            fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
            color: "#2b1d14",
            fontSize: "clamp(32px, 5vw, 44px)",
            lineHeight: 1.15,
          }}
        >
          Service Areas
          <br />
          Poki Cards — Service Areas
        </h1>

        <div
          className="relative mt-8 overflow-hidden"
          style={{
            borderRadius: 16,
            border: "1px solid #f0dcc0",
          }}
        >
          <div className="relative aspect-[16/7] w-full">
            <GeneratedImage_a53_service_areas__hero_1 />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(253,243,227,0.55) 0%, rgba(253,243,227,0.25) 18%, rgba(253,243,227,0) 40%)",
              }}
            />
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full px-7 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90"
            style={{
              backgroundColor: "#2b2118",
              borderRadius: 999,
            }}
          >
            Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
