import Link from "next/link";
import { GeneratedImage_a53_about__cta_1 } from "../../components/generated-assets";

export default function AboutCta() {
  return (
    <section
      id="about__cta"
      aria-label="Closing CTA Band"
      className="region about__cta-1 w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-6 py-10 md:flex-row md:gap-10">
        {/* Left illustration */}
        <div className="h-40 w-40 shrink-0 md:h-44 md:w-44">
          <GeneratedImage_a53_about__cta_1 className="h-full w-full object-cover" />
        </div>

        {/* Center heading + supporting line */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="font-display text-3xl font-bold leading-tight text-[#2b1d14] md:text-[32px]">
            Looking for a specific card? Get in touch and we&apos;ll help you
            track it down.
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[#2b1d14]/75">
            Ready to find your next great card? Our team can help you track it
            down with a quick quote request.
          </p>
        </div>

        {/* Right dark pill button */}
        <div className="shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#111315] px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-[#2b1d14]"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
