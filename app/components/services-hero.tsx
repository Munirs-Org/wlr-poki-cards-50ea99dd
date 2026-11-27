import Link from "next/link";
import { GeneratedImage_a53_services__hero_1 } from "../../components/generated-assets";

export default function ServicesHero() {
  return (
    <section
      data-region="services__hero-1"
      className="w-full"
      style={{ background: "#fdf3e3" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 pb-6 sm:pt-12">
        <h1
          className="text-center font-bold text-[#1a1a1a]"
          style={{
            fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
            fontSize: "clamp(30px, 6vw, 44px)",
            lineHeight: 1.15,
          }}
        >
          Pokemon Card Sales/Ecommerce Services
        </h1>
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 pb-12">
        <div className="relative w-full overflow-hidden rounded-[14px]">
          <GeneratedImage_a53_services__hero_1 className="absolute inset-0 h-full w-full object-cover" />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(20,14,10,0.45) 0%, rgba(20,14,10,0.12) 30%, rgba(20,14,10,0) 55%)",
            }}
          />
          <div className="relative z-10 flex aspect-[16/9] w-full items-end justify-center sm:aspect-[21/9]">
            <Link
              href="/contact"
              className="mb-8 inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              style={{ background: "#2b2320" }}
            >
              get a quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
