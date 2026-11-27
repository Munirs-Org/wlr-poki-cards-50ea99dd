import { GeneratedImage_a53_about__content_1 } from "../../components/generated-assets";

export default function AboutHero() {
  return (
    <section className="w-full bg-[#fff7ea] pb-12 md:pb-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Centered heading */}
        <div className="pt-10 pb-8 text-center md:pt-14 md:pb-10">
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[#2b1d14] md:text-6xl">
            About Poki Cards
          </h1>
        </div>

        {/* Full-width rounded photo band (product photo band) */}
        <div
          role="region"
          aria-label="About Poki Cards product photo band"
          className="relative w-full overflow-hidden rounded-[14px] border border-[#f0dcc0]"
        >
          <GeneratedImage_a53_about__content_1 className="h-full w-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center px-4 py-8 md:px-8 md:py-12">
            {/* Overlaid white rounded card */}
            <div className="w-full max-w-3xl rounded-[12px] bg-white/95 p-6 text-center shadow-[0_4px_12px_rgba(43,29,20,0.15)] md:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#2b1d14] md:text-3xl">
                About Poki Cards — About Poki Cards
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#2b1d14]/80">
                Connecting passionate Pokémon card collectors and duelists with the widest
                selection of rare holographic cards, graded collectibles, and sealed booster
                packs. We make authentic, diverse inventory accessible across the nation,
                driven by expertise and the joy of the catch. Note: All card sales require a
                quote request.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
