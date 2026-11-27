import { GeneratedImage_a53_contact__hero_1 } from "../../components/generated-assets";

export default function ContactHero() {
  return (
    <section
      data-region="contact__hero-1"
      aria-label="Contact Poki Cards"
      className="w-full"
      style={{ backgroundColor: "#fff7ea" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 pb-6 text-center sm:px-6">
        <h1
          className="font-bold text-[#2b1d14]"
          style={{
            fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
            fontSize: "clamp(34px, 5vw, 44px)",
            lineHeight: 1.1,
          }}
        >
          Contact Poki Cards
        </h1>
        <p
          className="mt-3 text-[#2b1d14]"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "16px",
            lineHeight: 1.5,
          }}
        >
          Have questions? We&apos;re here to help.
        </p>
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6">
        <div
          className="relative isolate w-full overflow-hidden"
          style={{ borderRadius: "12px" }}
        >
          <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
            <GeneratedImage_a53_contact__hero_1 />
          </div>
        </div>
      </div>
    </section>
  );
}
