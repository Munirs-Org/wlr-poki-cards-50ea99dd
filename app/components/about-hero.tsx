const HERO_IMAGE = "/assets/about-hero-graded-cards-table.webp";

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      data-region="about-hero"
      className="w-full bg-[#fff7ea] pb-10 pt-14 md:pb-16 md:pt-20"
    >
      <div className="mx-auto w-full max-w-5xl px-4 md:px-6">
        <h1 className="text-center font-display text-4xl font-bold leading-tight tracking-tight text-[#2b1d14] md:text-6xl">
          About Poki Cards
        </h1>

        <div className="relative mt-8 w-full overflow-hidden rounded-[14px] border border-[#f0dcc0] shadow-[0_4px_12px_rgba(43,29,20,0.08)] md:mt-10">
          {/* Full-bleed hero photo of graded cards on a wooden table */}
          <img
            src={HERO_IMAGE}
            alt="Graded Pokémon cards spread across a wooden table"
            className="absolute inset-0 h-full w-full object-cover"
            decoding="async"
          />

          {/* Gentle warm tint over the photo so the panel stays readable */}
          <div className="absolute inset-0 bg-[#2b1d14]/10" aria-hidden="true" />

          {/* Floating white rounded panel overlaid on the photo */}
          <div className="relative flex min-h-[280px] items-center justify-center px-4 py-8 md:min-h-[320px] md:py-12">
            <div className="w-full max-w-2xl rounded-[12px] bg-white px-6 py-8 text-center shadow-[0_4px_12px_rgba(43,43,43,0.08)] md:px-10 md:py-10">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#2b1d14] md:text-3xl">
                About Poki Cards — About Poki Cards
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#2b1d14]/90">
                Connecting passionate Pokémon card collectors and duelists with
                the widest selection of rare holographic cards, graded
                collectibles, and sealed booster packs. We make authentic,
                diverse inventory accessible across the nation, driven by
                expertise and the joy of the catch. Note: All card sales
                require a quote request.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
