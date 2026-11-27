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
                Our founders&rsquo; lifelong passion for collecting started
                with trading cards on the playground and grew into a lifelong
                pursuit — hunting rare pulls at local shops and trading with
                friends across Oregon. Over the years that passion became a
                trusted destination for collectors nationwide, becoming a
                trusted source for fans, collectors and duelists everywhere.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: "#2b1d14",
                  lineHeight: 1.6,
                }}
              >
                We bring deep market knowledge to the joy of the catch. Our
                team of collector experts and verification analysts carefully
                assess every card — from holographic rarities to sealed booster
                packs — so you always know exactly what you are getting. Prices
                are listed transparently, and every sale is confirmed through a
                quote on availability and current pricing before it ships.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
