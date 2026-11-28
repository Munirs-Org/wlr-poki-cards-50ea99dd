import Link from "next/link";

export default function WlrServiceAreasHero() {
  return (
    <section
      id="wlr-service-areas-hero"
      data-region="wlr-service-areas-hero"
      className="w-full bg-[#f5ead8] px-4 pt-10 pb-10 sm:px-6 md:pt-14"
    >
      <div className="mx-auto max-w-6xl">
        <h1 className="text-center font-bold text-[#2b2118] text-3xl leading-[1.15] sm:text-4xl md:text-[44px]">
          Pokemon Card Sales/Ecommerce Oregon — Pokemon Card Sales/Ecommerce in Oregon
        </h1>
        <div className="mt-8 w-full overflow-hidden rounded-[12px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/hero-graded-cards-table.jpg"
            alt="Graded Pokemon cards spread across a wooden table"
            className="h-[300px] w-full object-cover sm:h-[380px] md:h-[420px]"
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#2b2118] px-8 py-3 text-sm font-semibold text-[#fdf6ec] transition-colors hover:bg-[#d92b2b]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
