import { GeneratedImage_a53_about__content_2_1 } from "../../components/generated-assets";

export default function AboutStory() {
  return (
    <section
      id="about__content-2-1"
      className="w-full py-16 md:py-20"
      style={{ backgroundColor: "#fff7ea" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2
          className="mb-12 text-center font-bold text-[#2b1d14]"
          style={{
            fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
            fontSize: "32px",
            lineHeight: 1.2,
          }}
        >
          Story &amp; Expertise Split Band
        </h2>

        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          {/* Left: illustration of hand holding a Pokemon trading card */}
          <div className="relative z-0 isolate h-72 w-full overflow-hidden rounded-xl md:h-96">
            <GeneratedImage_a53_about__content_2_1 className="h-full w-full object-cover" />
          </div>

          {/* Right: story copy */}
          <div>
            <p
              className="mb-5 text-[#2b1d14]"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "16px",
                lineHeight: 1.6,
              }}
            >
              Our founders turned a lifelong passion for collecting into Poki
              Cards — from trading in the playground to running a trusted
              destination for collectors and duelists across Oregon and
              nationwide. What began as a hobby-shop love of the hunt grew into
              a store built on the joy of the catch.
            </p>
            <p
              className="text-[#2b1d14]"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "16px",
                lineHeight: 1.6,
              }}
            >
              Today we bring deep market knowledge and careful verification
              expertise to every quote, with a genuine commitment to collectors
              and honest representation of card condition — backed by our
              verification analysts and expert guidance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
