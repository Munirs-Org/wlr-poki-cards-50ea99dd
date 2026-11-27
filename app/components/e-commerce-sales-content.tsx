import { GeneratedImage_a53_e_commerce_sales__content_1 } from "../../components/generated-assets";

const bullets = [
  {
    title: "Nationwide Delivery",
    text: "We handle secure shipping across Oregon and the entire USA.",
  },
  {
    title: "Verified Quality",
    text: "Transparent grading standards for every listing.",
  },
  {
    title: "Massive Inventory",
    text: "Rare holographics, modern packs, and sealed decks.",
  },
  {
    title: "Collector Focus",
    text: "Expert knowledge to help you find that perfect card.",
  },
];

export default function ECommerceSalesContent() {
  return (
    <section className="w-full bg-[#fff7ea] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          {/* Left: product photo */}
          <div className="overflow-hidden rounded-2xl">
            <GeneratedImage_a53_e_commerce_sales__content_1 className="h-full w-full object-cover" />
          </div>

          {/* Right: heading + bullets */}
          <div>
            <h2 className="font-bold text-[#1a1410] text-2xl md:text-3xl tracking-tight">
              Why Choose Poki Cards for E Commerce / Sales
            </h2>
            <ul className="mt-6 space-y-5">
              {bullets.map((b) => (
                <li key={b.title} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#1a1410]"
                  />
                  <p className="text-sm leading-relaxed text-[#1a1410] md:text-base">
                    <span className="font-semibold">{b.title}</span>
                    {" - "}
                    {b.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
