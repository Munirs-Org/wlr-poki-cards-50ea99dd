import Link from "next/link";
import {
  GeneratedImage_a53_about__content_1,
  GeneratedImage_a53_about__content_2_1,
  GeneratedImage_a53_about__content_3_1,
} from "../../components/generated-assets";

export default function AboutStory() {
  return (
    <section
      id="about-story"
      aria-label="Story and Expertise"
      className="w-full bg-[#fff7ea] py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center font-display text-3xl md:text-4xl font-bold text-[#2b1d14]">
          Story &amp; Expertise
        </h2>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          {/* Left: illustrated hand sleeving a holographic card */}
          <div className="relative overflow-hidden rounded-xl border border-[#f0dcc0] bg-[#ffefd2] shadow-[0_4px_12px_rgba(43,29,20,0.08)]">
            <GeneratedImage_a53_about__content_2_1 className="h-full w-full object-cover" />
          </div>

          {/* Right: two paragraphs of founder-story copy */}
          <div className="space-y-6">
            <p className="text-base leading-relaxed text-[#2b1d14]">
              Poki Cards began with a lifelong passion for collecting — from
              trading cards on the school playground to hunting down rare
              holographics as an adult. What started as a small hobby shop has
              grown into a trusted destination for collectors and duelists
              across Oregon, built on a genuine love of the game and the joy of
              the catch.
            </p>
            <p className="text-base leading-relaxed text-[#2b1d14]">
              Our deep market knowledge means every card we list is honestly
              represented, from sealed booster packs to graded collectibles.
              Every card is sourced and verified before it reaches our
              inventory, so you always know exactly what you are asking a quote
              for. Prices are listed transparently, and our team confirms
              availability and current-date pricing with every quote request.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#e7434f] px-6 py-3 text-sm font-semibold text-[#111315] transition hover:opacity-90"
            >
              Get a quote
            </Link>
          </div>
        </div>

        {/* Supporting imagery pair */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-[#f0dcc0] bg-[#ffefd2] shadow-[0_4px_12px_rgba(43,29,20,0.08)]">
            <div className="h-48">
              <GeneratedImage_a53_about__content_1 className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-[#f0dcc0] bg-[#ffefd2] shadow-[0_4px_12px_rgba(43,29,20,0.08)]">
            <div className="h-48">
              <GeneratedImage_a53_about__content_3_1 className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
