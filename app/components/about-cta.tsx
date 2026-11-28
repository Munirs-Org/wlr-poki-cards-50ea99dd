import Link from "next/link";
import { GeneratedImage_a53_about__cta_1 } from "../../components/generated-assets";

export default function AboutCta() {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="w-full bg-[#ffefd2]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 py-12 md:grid-cols-[1fr_1.4fr_auto]">
        {/* Left playful booster-pack illustration cluster */}
        <div className="flex items-center justify-center md:justify-start">
          <div className="relative h-40 w-56 md:h-44 md:w-64">
            <div
              className="about-cta-illustration absolute inset-0"
              data-region="about-cta-illustration"
            >
              <GeneratedImage_a53_about__cta_1 className="h-full w-full object-cover" />
            </div>
            {/* Sparkle accents framing the illustration cluster */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="absolute -left-4 top-2 h-5 w-5 text-[#2b1d14]"
            >
              <path
                d="M12 3v18M3 12h18M7 7l10 10M17 7L7 17"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="absolute -right-3 bottom-2 h-4 w-4 text-[#e7434f]"
            >
              <path
                d="M12 3v18M3 12h18M7 7l10 10M17 7L7 17"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Centered heading + subcopy */}
        <div className="text-center">
          <h2
            id="about-cta-heading"
            className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#2b1d14] md:text-3xl"
          >
            Closing CTA Band
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[#2b1d14]/80">
            Ready to find your next great card? We can help you track it down.
          </p>
        </div>

        {/* Right dark filled pill button */}
        <div className="flex justify-center md:justify-end">
          <Link
            href="/contact"
            className="rounded-full bg-[#2b1d14] px-8 py-3 text-base font-semibold text-[#fff7ea] transition-colors hover:bg-[#111315]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
