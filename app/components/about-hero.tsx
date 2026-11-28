export default function AboutHero() {
  return (
    <section
      id="about-hero"
      className="w-full bg-[#fff7ea] py-10 md:py-14"
      style={{ backgroundColor: "#fff7ea" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-xl border border-[#f0dcc0] shadow-[0_4px_12px_rgba(43,43,43,0.08)]">
          {/* Branded imagery placeholder — no raw asset path; token-styled block */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
            style={{ backgroundColor: "#f5e6cf" }}
          >
            <span
              className="text-5xl opacity-40"
              role="presentation"
            >
              🎴
            </span>
          </div>
          {/* Subtle directional edge gradient — fades to cream at the top edge, stops partway */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28"
            style={{
              background:
                "linear-gradient(to bottom, rgba(255,247,234,0.9) 0%, rgba(255,247,234,0) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20"
            style={{
              background:
                "linear-gradient(to top, rgba(255,247,234,0.75) 0%, rgba(255,247,234,0) 100%)",
            }}
          />
          {/* Coded overlay card */}
          <div className="relative z-10 flex min-h-[320px] items-center justify-center px-4 py-16 sm:py-20 md:min-h-[380px]">
            <div className="w-full max-w-2xl rounded-xl border border-[#f0dcc0] bg-white/95 px-6 py-8 text-center shadow-[0_4px_12px_rgba(43,43,43,0.08)] backdrop-blur-sm sm:px-10">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.2] text-[#2b1d14] sm:text-4xl">
                About Poki Cards — About Poki Cards
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#2b2b2b]">
                Connecting passionate Pokémon card collectors and duelists with
                the widest selection of rare holographic cards, graded
                collectibles, and sealed booster packs. We make authentic,
                diverse inventory accessible across the nation, driven by
                expertise and the joy of the catch. All sales require a quote
                request.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
