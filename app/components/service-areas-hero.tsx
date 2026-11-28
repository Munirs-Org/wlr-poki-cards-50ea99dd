"use client";

import { GeneratedImage_a53_service_areas__hero_1 } from "../../components/generated-assets";

export default function ServiceAreasHero() {
  return (
    <section
      id="serviceareas-hero"
      data-region="serviceareas-hero"
      className="w-full bg-[#fdf3e3]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 pt-10 pb-8 sm:px-6">
        <h1 className="text-center font-bold text-[#1c1c1c] text-3xl leading-tight sm:text-[44px] sm:leading-[1.15]">
          Service Areas
          <br />
          Poki Cards — Service Areas
        </h1>

        <div className="relative mt-6 h-[260px] w-full overflow-hidden rounded-[16px] sm:h-[420px]">
          <GeneratedImage_a53_service_areas__hero_1 className="absolute inset-0 h-full w-full object-cover" />
          {/* directional edge gradient — left edge fading into a clear subject */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-2/5"
            style={{
              background:
                "linear-gradient(to right, rgba(253,243,227,0.9) 0%, rgba(253,243,227,0.45) 45%, rgba(253,243,227,0) 100%)",
            }}
          />
          <div className="relative z-10 flex h-full items-center">
            <div className="max-w-[420px] pl-6 pr-4 sm:pl-10">
              <p className="text-[#1c1c1c] text-sm leading-relaxed sm:text-base">
                Poki Cards delivers Pokemon cards nationwide — covering Eugene,
                Salem, Portland, Hillsboro, Bend, Beaverton, Medford,
                Springfield, and Corvallis.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.location.assign("/contact");
              }
            }}
            className="rounded-full bg-[#2b2118] px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            get a quote
          </button>
        </div>
      </div>
    </section>
  );
}
