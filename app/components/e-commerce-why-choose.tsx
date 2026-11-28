import Link from "next/link";
import { GeneratedImage_a53_e_commerce_sales__content_1 } from "@/components/generated-assets";

const points = [
  {
    title: "Nationwide Delivery",
    body: "We handle secure shipping across Oregon and the entire USA.",
  },
  {
    title: "Verified Quality",
    body: "Transparent grading standards for every listing.",
  },
  {
    title: "Massive Inventory",
    body: "Rare holographics, modern packs, and sealed decks.",
  },
  {
    title: "Collector Focus",
    body: "Expert knowledge to help you find that perfect card.",
  },
];

export default function ECommerceWhyChoose() {
  return (
    <section
      id="e-commerce-why-choose"
      className="w-full bg-[#fff7ea] py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <h2 className="text-center font-bold text-[#1a1410] text-2xl md:text-3xl tracking-tight">
          Why Choose Poki Cards for E Commerce / Sales
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center md:gap-10">
          {/* Left: illustrated image — hand with collectible card */}
          <div
            id="e-commerce-why-illustration"
            className="relative overflow-hidden rounded-[16px] border border-[#f0dcc0] bg-[#ffefd2] h-64 md:h-80"
          >
            <GeneratedImage_a53_e_commerce_sales__content_1 className="h-full w-full object-cover" />
          </div>

          {/* Right: paragraphs on delivery, quote-based ordering, audiences */}
          <div>
            <p className="text-sm md:text-[15px] leading-relaxed text-[#1a1410]">
              At Poki Cards, ordering works the way collectors expect it to:
              browse the catalog, then request a quote for availability and the
              current date price through our simple form. There&apos;s no
              checkout rush — you ask, we confirm, and your cards ship fast.
            </p>
            <ul className="mt-6 space-y-4">
              {points.map((p) => (
                <li
                  key={p.title}
                  className="flex items-start gap-3 text-sm md:text-[15px] leading-relaxed text-[#1a1410]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[#e7434f]"
                  />
                  <span>
                    <strong className="font-bold">{p.title}</strong>
                    {" — "}
                    {p.body}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm md:text-[15px] leading-relaxed text-[#1a1410]">
              Whether you&apos;re a lifelong fan, a serious collector hunting a
              graded slab, or a duelist building a competitive deck, our
              nationwide ecommerce delivery brings Poki Cards&apos; inventory to
              your door.
            </p>
            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#e7434f] px-7 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
