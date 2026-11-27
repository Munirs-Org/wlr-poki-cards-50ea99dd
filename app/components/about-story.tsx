import {
  GeneratedImage_a53_about__content_1,
  GeneratedImage_a53_about__content_2_1,
  GeneratedImage_a53_about__content_3_1,
} from "../../components/generated-assets";

export default function AboutStory() {
  return (
    <section className="w-full" style={{ backgroundColor: "#fff7ea" }}>
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          {/* Left illustration: hand holding a slabbed card beside a sleeve */}
          <div className="relative flex items-center justify-center">
            <div className="relative h-64 w-full overflow-hidden rounded-xl md:h-80">
              <GeneratedImage_a53_about__content_2_1 className="h-full w-full object-cover" />
            </div>
            {/* Supporting imagery slots bound to this region */}
            <div className="hidden">
              <GeneratedImage_a53_about__content_1 className="h-full w-full object-cover" />
              <GeneratedImage_a53_about__content_3_1 className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Right column: story text block */}
          <div>
            <h2
              className="mb-6 font-bold"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                color: "#2b1d14",
                fontSize: "32px",
                lineHeight: 1.2,
              }}
            >
              Story &amp; Expertise Split Band
            </h2>
            <div className="space-y-4">
              <p
                className="text-base leading-relaxed"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: "#2b1d14",
                  lineHeight: 1.6,
                }}
              >
                Poki Cards began as a small hobby shop built on a lifelong love
                of collecting — trading cards at the playground, hunting rare
                pulls at local shops, and trading with friends across Oregon.
                Over the years that passion grew into a trusted destination for
                collectors nationwide, with an inventory that spans nearly every
                set, in every type of graded quality.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: "#2b1d14",
                  lineHeight: 1.6,
                }}
              >
                That deep market knowledge is what sets us apart. Our
                verification analysts carefully assess every card — from
                holographic rarities to sealed booster packs — so collectors,
                fans, and duelists always know exactly what they are getting.
                Prices are listed transparently, and every sale is confirmed
                through a quote on availability and current pricing before it
                ships.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
