import { GeneratedImage_a53_about__content_2_1 } from "../../components/generated-assets";

export default function AboutStory() {
  return (
    <section className="w-full bg-[#fff7ea] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2
          className="mb-10 text-center text-[28px] md:text-[32px] font-bold leading-[1.2] text-[#2b1d14]"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Story &amp; Expertise Split Band
        </h2>

        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          {/* Left: product illustration */}
          <div className="order-1 flex justify-center">
            <div
              role="img"
              aria-label="Hand holding a Pokémon trading card"
              data-region="about__content-2-1"
              className="h-64 w-full max-w-md overflow-hidden rounded-[12px] md:h-80"
            >
              <GeneratedImage_a53_about__content_2_1 className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Right: story copy */}
          <div className="order-2 text-[#2b1d14]">
            <p className="text-[16px] leading-[1.6]">
              What began as a small hobby shop has grown into a trusted
              destination for collectors and duelists across Oregon. From
              trading on the playground to sourcing rare holographics for
              seasoned collectors, our lifelong passion for the hobby shaped
              Poki Cards into what it is today.
            </p>
            <p className="mt-5 text-[16px] leading-[1.6]">
              Our deep market knowledge and verification expertise mean every
              card we offer is honestly represented, from ungraded finds to
              professionally graded collectibles. We bring that care to every
              quote request, helping fans nationwide track down the cards
              they love.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
