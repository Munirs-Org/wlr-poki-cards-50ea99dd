import { GeneratedImage_a53_contact__hero_1 } from "../../components/generated-assets";

export default function ContactHero() {
  return (
    <section
      className="w-full bg-[#fff7ea]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            className="text-4xl font-bold leading-[1.1] text-[#2b1d14] sm:text-5xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Contact Poki Cards
          </h1>
          <p className="mt-4 text-lg text-[#2b1d14]">
            Have questions? We&apos;re here to help.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl bg-[#ffefd2] ring-1 ring-[#f0dcc0]">
          <div className="relative">
            <GeneratedImage_a53_contact__hero_1 />
          </div>
        </div>
      </div>
    </section>
  );
}
