import Link from "next/link";

export default function WlrServiceAreasHero() {
  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#f5ead8" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-12 pb-10 sm:px-6 md:pt-16 md:pb-12">
        <h1
          className="text-center font-bold text-[#2b2118] text-3xl sm:text-4xl md:text-[44px]"
          style={{ fontFamily: "'Space Grotesk', 'DM Sans', sans-serif", lineHeight: 1.15 }}
        >
          Pokemon Card Sales/Ecommerce Oregon — Pokemon Card Sales/Ecommerce in Oregon
        </h1>

        <div className="relative mt-8 md:mt-10 overflow-hidden rounded-xl" style={{ borderRadius: "12px" }}>
          <img
            src="/assets/hero-service-areas.jpg"
            alt="Graded and holo Pokemon trading cards fanned across a wooden table"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* directional edge gradient: left edge fading into the clear subject */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/2"
            style={{
              background: "linear-gradient(90deg, rgba(43,33,24,0.55) 0%, rgba(43,33,24,0.25) 40%, rgba(43,33,24,0) 100%)",
            }}
          />
          <div className="relative aspect-[16/8] w-full min-h-[220px]" />
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90"
            style={{
              backgroundColor: "#2b2118",
              borderRadius: "999px",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
