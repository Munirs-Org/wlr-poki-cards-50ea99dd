import Link from "next/link";

export default function WlrTemplatesHero() {
  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#f5ead8" }}
      aria-label="Service area hero"
    >
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 sm:pt-14">
        <h1
          className="text-center font-bold text-[#2b2118] text-3xl leading-tight sm:text-4xl lg:text-[44px]"
          style={{ lineHeight: 1.15 }}
        >
          Pokemon Card Sales/Ecommerce Oregon — Pokemon Card Sales/Ecommerce in Oregon
        </h1>

        {/* Branded imagery placeholder: no generated asset was supplied for this slot,
            so no raw /assets/*.jpg src is used — self-contained token-styled panel. */}
        <div className="relative mt-8 w-full overflow-hidden rounded-xl">
          <div
            className="flex h-[280px] w-full items-center justify-center sm:h-[380px] lg:h-[440px]"
            style={{ backgroundColor: "#e8dbc4" }}
          >
            <div className="flex flex-col items-center gap-4 text-center">
              <svg
                width="56"
                height="56"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2b2118"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="14" rx="2" />
                <circle cx="9" cy="10" r="2" />
                <path d="M21 15l-5-4-4 3-3-2-6 5" />
              </svg>
              <p
                className="text-sm font-semibold tracking-wide uppercase"
                style={{ color: "#2b2118", opacity: 0.7 }}
              >
                Graded Pokemon card collection
              </p>
            </div>
          </div>
          {/* Directional edge gradient fading from the top-left edge into the clear subject */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(43,33,24,0.45) 0%, rgba(43,33,24,0.22) 22%, rgba(43,33,24,0) 45%)",
            }}
          />
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#2b2118] px-8 py-3 text-sm font-semibold text-[#fdf6ec] transition-opacity hover:opacity-90"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
