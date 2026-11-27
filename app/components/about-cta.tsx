"use client";

import { GeneratedImage_a53_about__cta_1 } from "../../components/generated-assets";

export default function AboutCta() {
  return (
    <section
      className="w-full"
      style={{ backgroundColor: "var(--color-surface-alt, #ffefd2)" }}
      aria-labelledby="about-cta-heading"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-10 md:flex-row md:gap-10">
        {/* Left flat illustration of packs and Poké Ball */}
        <div className="h-28 w-44 shrink-0 md:h-32 md:w-52">
          <GeneratedImage_a53_about__cta_1 className="h-full w-full object-cover" />
        </div>

        {/* Center heading and copy */}
        <div className="flex-1 text-center">
          <h2
            id="about-cta-heading"
            className="text-2xl font-bold md:text-3xl"
            style={{
              fontFamily: "var(--font-display, 'Space Grotesk')",
              color: "var(--color-ink, #2b1d14)",
            }}
          >
            Closing CTA Band
          </h2>
          <p
            className="mt-2 text-base leading-relaxed"
            style={{
              fontFamily: "var(--font-body, 'DM Sans')",
              color: "var(--color-ink, #2b1d14)",
            }}
          >
            Ready to find your next great card? We can help you track it down.
          </p>
        </div>

        {/* Right dark pill CTA */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.location.assign("/contact");
              }
            }}
            className="rounded-full px-8 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--color-neutral-dark, #2b1d14)",
              color: "var(--color-background, #fff7ea)",
              borderRadius: "999px",
              fontFamily: "var(--font-body, 'DM Sans')",
            }}
          >
            get a quote
          </button>
        </div>
      </div>
    </section>
  );
}
