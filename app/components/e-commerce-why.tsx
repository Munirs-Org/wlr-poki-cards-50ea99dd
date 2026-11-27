import Link from "next/link";
import { GeneratedImage_a53_e_commerce_sales__content_1 } from "../../components/generated-assets";

const points = [
  {
    lead: "Nationwide Delivery",
    text: "We handle secure shipping across Oregon and the entire USA.",
  },
  {
    lead: "Verified Quality",
    text: "Transparent grading standards for every listing.",
  },
  {
    lead: "Massive Inventory",
    text: "Rare holographics, modern packs, and sealed decks.",
  },
  {
    lead: "Collector Focus",
    text: "Expert knowledge to help you find that perfect card.",
  },
];

export default function ECommerceWhy() {
  return (
    <section className="w-full bg-[#fff7ea] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-center font-bold text-[#1a1410] text-2xl md:text-[28px] leading-tight">
          Why Choose Poki Cards for E Commerce / Sales
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-sm md:text-[15px] leading-relaxed text-[#1a1410]/80">
          Fans, collectors, and duelists across Oregon trust Poki Cards for
          quote-based ordering on graded cards, booster packs, and collector
          singles — with honest availability and current pricing on every
          response.
        </p>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-[16px] border border-[#f0dcc0] bg-white">
            <GeneratedImage_a53_e_commerce_sales__content_1 className="h-full w-full object-cover" />
          </div>

          <ul className="space-y-5">
            {points.map((p) => (
              <li key={p.lead} className="flex gap-3 text-sm md:text-[15px] leading-relaxed text-[#1a1410]">
                <span
                  aria-hidden="true"
                  className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#e7434f]"
                />
                <span>
                  <strong className="font-bold">{p.lead}</strong> – {p.text}
                </span>
              </li>
            ))}
            <li className="pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-[#e7434f] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d13a45]"
              >
                get a quote
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
