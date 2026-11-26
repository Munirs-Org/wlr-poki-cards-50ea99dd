import { GeneratedImage_a53_contact__hero_1 } from "../../components/generated-assets";

export default function ContactHero() {
  return (
    <section
      id="contact__hero-1"
      className="region contact__hero-1 w-full"
      style={{ backgroundColor: "#fff7ea" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-12 pb-10 text-center sm:px-6">
        <h1
          className="text-[#2b1d14]"
          style={{
            fontFamily: "var(--font-display, 'Space Grotesk'), sans-serif",
            fontSize: "44px",
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          Contact Poki Cards
        </h1>
        <p
          className="mt-3 text-[#2b1d14]/80"
          style={{
            fontFamily: "var(--font-body, 'DM Sans'), sans-serif",
            fontSize: "16px",
            lineHeight: 1.5,
          }}
        >
          Have questions? We&apos;re here to help.
        </p>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6">
        <div
          className="relative w-full overflow-hidden rounded-xl"
          style={{ borderRadius: 12 }}
        >
          <div className="relative aspect-[16/8] w-full">
            <GeneratedImage_a53_contact__hero_1 className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
