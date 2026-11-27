const HERO_IMG = "/assets/about-hero-graded-cards.jpg";

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      className="w-full"
      style={{ backgroundColor: "#fff7ea" }}
    >
      <div className="mx-auto w-full max-w-5xl px-4 pt-12 pb-16 sm:px-6">
        <h1
          className="text-center font-bold"
          style={{
            color: "#2b1d14",
            fontFamily: "var(--font-display, 'Space Grotesk'), sans-serif",
            fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
            lineHeight: 1.1,
          }}
        >
          About Poki Cards
        </h1>

        <div className="relative mt-8">
          <div
            className="relative overflow-hidden rounded-xl border"
            style={{
              borderColor: "#f0dcc0",
              borderRadius: 14,
              boxShadow: "0 4px 12px rgba(43,29,20,0.08)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HERO_IMG}
              alt="Graded Pokémon cards laid out on a wooden table"
              className="h-72 w-full object-cover sm:h-96 md:h-[26rem]"
            />
            {/* Soft directional edge tint fading to transparent over the subject */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(43,29,20,0.25) 0%, rgba(43,29,20,0) 45%)",
              }}
            />

            {/* Overlapping white card overlay */}
            <div className="absolute inset-0 flex items-center justify-center px-4">
              <div
                className="w-full max-w-2xl rounded-xl border bg-white p-6 text-center sm:p-8"
                style={{
                  borderColor: "#eadfce",
                  borderRadius: 12,
                  boxShadow: "0 4px 12px rgba(43,43,43,0.08)",
                }}
              >
                <h2
                  className="font-bold"
                  style={{
                    color: "#2b1d14",
                    fontFamily:
                      "var(--font-display, 'Space Grotesk'), sans-serif",
                    fontSize: "clamp(1.5rem, 3vw, 2rem)",
                    lineHeight: 1.2,
                  }}
                >
                  About Poki Cards — About Poki Cards
                </h2>
                <p
                  className="mt-3 text-sm sm:text-base"
                  style={{ color: "#2b1d14", lineHeight: 1.6 }}
                >
                  Connecting passionate Pokémon card collectors and duelists
                  with the widest selection of rare holographic cards, graded
                  collectibles, and sealed booster packs. We make authentic,
                  diverse inventory accessible across the nation, driven by
                  expertise and the joy of the catch. Note: All card sales
                  require a quote request.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
