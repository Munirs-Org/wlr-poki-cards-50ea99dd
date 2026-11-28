import Link from "next/link";
import { GeneratedImage_a53_contact__hero_1 } from "../../components/generated-assets";

export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      className="relative w-full overflow-hidden bg-[#fff7ea] pt-14 pb-10"
    >
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
        <h1
          className="font-bold text-[#2b1d14]"
          style={{
            fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
            fontSize: "44px",
            lineHeight: 1.1,
          }}
        >
          Contact Poki Cards
        </h1>
        <p className="mt-3 text-[16px] text-[#2b1d14]/80">
          Have questions? We&apos;re here to help.
        </p>
      </div>

      {/* Rounded photo card of graded cards collection */}
      <div className="relative z-0 mx-auto mt-8 w-full max-w-6xl px-4">
        <div
          className="relative overflow-hidden rounded-xl"
          style={{ borderRadius: "12px" }}
        >
          <div className="relative h-[300px] w-full sm:h-[380px] md:h-[420px]">
            <div className="absolute inset-0">
              <GeneratedImage_a53_contact__hero_1 />
            </div>
            {/* Directional edge gradient: cream fading from left edge partway across, keeping the card fan clear */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,247,234,0.9) 0%, rgba(255,247,234,0.45) 28%, rgba(255,247,234,0) 55%)",
              }}
            />
            <div className="absolute inset-y-0 left-0 z-10 flex items-center">
              <div className="pl-5 sm:pl-8">
                <Link
                  href="#quote-form"
                  className="inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    backgroundColor: "#e7434f",
                    borderRadius: "8px",
                  }}
                >
                  Have questions? We&apos;re here to help.
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
