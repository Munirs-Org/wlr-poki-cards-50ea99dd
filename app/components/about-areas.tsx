import { GeneratedImage_a53_about__content_3_1 } from "../../components/generated-assets";

const citiesColumnOne = ["Oregon", "Eugene", "Salem", "Portland", "Hillsboro"];
const citiesColumnTwo = ["Bend", "Beaverton", "Medford", "Springfield", "Corvallis"];

export default function AboutAreas() {
  return (
    <section className="w-full bg-[#fff7ea] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <h2 className="text-center text-2xl md:text-[32px] font-bold leading-tight text-[#2b1d14]">
          Service Areas &amp; Coverage
        </h2>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
          {/* Left: city list, two columns */}
          <div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2 max-w-sm mx-auto md:mx-0">
              <ul className="space-y-2">
                {citiesColumnOne.map((city) => (
                  <li
                    key={city}
                    className="text-[#2b1d14] font-semibold text-base md:text-lg"
                  >
                    {city}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {citiesColumnTwo.map((city) => (
                  <li
                    key={city}
                    className="text-[#2b1d14] font-semibold text-base md:text-lg"
                  >
                    {city}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 max-w-sm mx-auto md:mx-0 text-sm md:text-base leading-relaxed text-[#2b1d14]/80">
              We deliver nationwide, with dedicated coverage across Oregon.
              Request a quote for availability and current pricing in your area.
            </p>
          </div>

          {/* Right: Oregon map illustration with pins */}
          <div className="overflow-hidden rounded-xl border border-[#f0dcc0] bg-white shadow-[0_4px_12px_rgba(43,29,20,0.08)]">
            <GeneratedImage_a53_about__content_3_1 className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
