"use client";

import { GeneratedImage_a53_contact__hero_1 } from "../../components/generated-assets";

export default function ContactHero() {
  const openQuote = () => {
    if (typeof window !== "undefined") {
      window.location.assign("/contact");
    }
  };

  return (
    <section
      id="contact-hero"
      data-region="contact-hero"
      className="w-full bg-[#fff7ea] pb-10 pt-14 sm:pt-20"
      style={{ fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Centered headline block over the hero canvas */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <h1
            className="text-[#2b1d14]"
            style={{ fontSize: "44px", fontWeight: 700, lineHeight: 1.1 }}
          >
            Contact Poki Cards
          </h1>
          <p
            className="mt-4 text-[#2b1d14]"
            style={{
              fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
              fontSize: "18px",
              lineHeight: 1.5,
            }}
          >
            Have questions? We&apos;re here to help.
          </p>
          <button
            type="button"
            onClick={openQuote}
            className="mt-6 rounded-full bg-[#2b1d14] px-7 py-3 text-[15px] font-medium text-[#fff7ea] transition-colors hover:bg-[#e7434f]"
            style={{
              fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
              borderRadius: "9999px",
            }}
          >
            Have questions? We&apos;re here to help.
          </button>
        </div>

        {/* Full-width rounded photograph of the card collection table */}
        <div className="relative mt-10 h-[320px] w-full overflow-hidden rounded-xl sm:h-[440px] lg:h-[520px]">
          <GeneratedImage_a53_contact__hero_1
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Directional edge gradient: cream fading in from the top-left, stopping partway across */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg, rgba(255,247,234,0.92) 0%, rgba(255,247,234,0.55) 22%, rgba(255,247,234,0) 46%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24"
            style={{
              background:
                "linear-gradient(to bottom, rgba(255,247,234,0.85), rgba(255,247,234,0))",
            }}
          />
        </div>
      </div>
    </section>
  );
}
