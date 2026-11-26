"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { GeneratedImage_a53_service_areas__hero_1 } from "@/components/generated-assets";

type Faq = { q: string; a: string };

const faqs: Faq[] = [
  {
    q: "Does shipping cost vary by area?",
    a: "Yes. Shipping costs depend on your delivery area across Oregon and nationwide. Request a quote and we will confirm the current shipping cost for your city before you commit.",
  },
  {
    q: "What is the standard delivery timeframe for Corvallis?",
    a: "Most orders to Corvallis arrive within a few business days once availability and pricing are confirmed. Exact timing is included with your quote.",
  },
  {
    q: "What is the estimate by area?",
    a: "Every quote lists the current date price and estimated delivery details for your area. Because prices move with the market, each quote reflects the price on the day it is issued.",
  },
  {
    q: "Can I request special handling for graded cards to Eugene?",
    a: "Absolutely. Graded cards shipped to Eugene — and anywhere else we deliver — are packed in protective sleeves and rigid mailers, and you can request extra handling in the quote form notes.",
  },
  {
    q: "Are all cards available to all listed cities?",
    a: "We deliver nationwide, so every card in our catalog can be quoted for Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield and Corvallis. Availability is confirmed with each quote.",
  },
  {
    q: "What is available to all listed cities?",
    a: "Our full range of Pokemon cards in all graded qualities — from raw and near-mint to slabbed collector cards — is available to every city we serve, nationwide.",
  },
];

function FaqRow({
  faq,
  open,
  onToggle,
}: {
  faq: Faq;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className="rounded-[10px] border border-[#d8c9ae] bg-[#2b2118] text-white"
      style={{ borderRadius: "10px" }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold"
      >
        <span>{faq.q}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <p className="px-4 pb-4 text-sm leading-relaxed text-white/80">
          {faq.a}
        </p>
      )}
    </div>
  );
}

export default function ServiceAreasFaqCta() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#fdf3e3]">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2 className="text-center font-[family-name:var(--font-display)] text-2xl font-bold text-[#1c1c1c] md:text-[26px]">
          FAQ Accordions
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
          {faqs.map((faq, i) => (
            <FaqRow
              key={faq.q}
              faq={faq}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>

      {/* Closing CTA band */}
      <div className="w-full bg-[#ffefd2]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-12 md:grid-cols-[auto,1fr,auto] md:gap-10">
          <div className="h-40 w-40 overflow-hidden rounded-xl bg-[#2b2118] md:h-44 md:w-56">
            <GeneratedImage_a53_service_areas__hero_1 className="h-full w-full object-cover" />
          </div>

          <div className="text-center">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#1c1c1c] md:text-[26px]">
              get a quote
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#2b1d14]">
              Ready for expert card services in your Oregon community?
              Let us know what you are looking for.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <Link
              href="/contact"
              className="rounded-full bg-[#2b2118] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1c1c1c]"
            >
              get a quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
