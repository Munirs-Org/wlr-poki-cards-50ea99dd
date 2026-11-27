import Link from "next/link";
import { GeneratedImage_a53_about__content_3_1 } from "../../components/generated-assets";

const cities = [
  "Oregon",
  "Eugene",
  "Salem",
  "Portland",
  "Hillsboro",
  "Bend",
  "Beaverton",
  "Medford",
  "Springfield",
  "Corvallis",
];

export default function AboutAreasCta() {
  return (
    <>
      {/* Service Areas & Coverage */}
      <section className="w-full bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center font-bold text-[#2b1d14] text-3xl md:text-[32px] leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Service Areas / Coverage
          </h2>
          <div className="mt-10 grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            {/* City list — two-column grid */}
            <div className="mx-auto w-full max-w-md">
              <ul className="grid grid-cols-2 gap-x-10 gap-y-2">
                {cities.map((city) => (
                  <li key={city} className="text-[#2b1d14] font-semibold text-lg">
                    {city}
                  </li>
                ))}
              </ul>
            </div>
            {/* Oregon map illustration */}
            <div className="relative">
              <GeneratedImage_a53_about__content_3_1 className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA Band */}
      <section className="w-full bg-[#ffefd2] py-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[auto_1fr_auto]">
            {/* Card-pack illustration */}
            <div className="flex justify-center md:justify-start">
              <GeneratedImage_a53_about__content_3_1 className="h-24 w-24 rounded-xl object-cover" />
            </div>
            <div className="text-center">
              <h2 className="font-bold text-[#2b1d14] text-2xl md:text-[32px] leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Looking for a specific card? Get in touch and we&apos;ll help you track it down.
              </h2>
              <p className="mt-3 text-[#2b1d14] text-base leading-relaxed">
                Ready to find your next great card? We deliver nationwide across all US regions — request a quote and we&apos;ll check availability and current pricing for you.
              </p>
            </div>
            <div className="flex justify-center md:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#2b1d14] px-8 py-3 font-semibold text-white transition hover:bg-[#111315]"
              >
                get a quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
