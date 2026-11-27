"use client";

import { GeneratedImage_a53_about__cta_1 } from "../../components/generated-assets";

export default function AboutCta() {
  return (
    <section className="w-full" style={{ backgroundColor: "#ffefd2" }}>
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[220px_1fr_auto]">
          {/* Left illustration */}
          <div className="mx-auto h-40 w-40 overflow-hidden rounded-xl">
            <GeneratedImage_a53_about__cta_1 className="h-full w-full object-cover" />
          </div>

          {/* Center copy */}
          <div className="text-center">
            <h2
              className="font-bold"
              style={{
                color: "#2b1d14",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                lineHeight: 1.25,
              }}
            >
              Ready to find your next great card?
            </h2>
            <p
              className="mt-2 text-sm sm:text-base"
              style={{
                color: "#2b1d14",
                fontFamily: "'DM Sans', sans-serif",
                lineHeight: 1.6,
              }}
            >
              Looking for a specific card? Get in touch and we&rsquo;ll help
              you track it down.
            </p>
          </div>

          {/* CTA — dark ink pill */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("wlr:open-quote", {
                    detail: { target: "about-cta", cartModel: "quote" },
                  })
                )
              }
              className="px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "#2b1d14",
                borderRadius: 8,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              get a quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
