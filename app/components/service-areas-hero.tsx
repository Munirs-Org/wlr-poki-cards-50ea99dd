import { GeneratedImage_a53_service_areas__hero_1 } from "../../components/generated-assets";

export default function ServiceAreasHero() {
  return (
    <section
      id="service-areas__hero"
      aria-labelledby="service-areas-hero-heading"
      className="w-full bg-[#fdf3e3]"
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-12 pb-10 sm:px-6">
        <h1
          id="service-areas-hero-heading"
          className="mx-auto max-w-3xl text-center font-display text-4xl font-bold leading-[1.15] text-[#2b1d14] sm:text-5xl"
        >
          Service Areas
          <br />
          Poki Cards — Service Areas
        </h1>

        <div className="relative mt-8 overflow-hidden rounded-[16px]">
          <GeneratedImage_a53_service_areas__hero_1 />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(253,243,227,0.28) 0%, rgba(253,243,227,0) 34%)",
            }}
          />
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="#service-areas"
            className="inline-flex items-center justify-center rounded-full bg-[#2b2118] px-6 py-3 text-sm font-semibold text-[#fdf3e3] transition-opacity hover:opacity-90"
          >
            Service Areas
          </a>
        </div>
      </div>
    </section>
  );
}
