"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import { GeneratedImage_a53_service_areas__hero_1 } from "@/components/generated-assets";

const FAQS: { q: string; a: string }[] = [
  {
    q: "Does shipping cost vary by area?",
    a: "Yes. Shipping is calculated by destination and package weight. We deliver nationwide, and rates for Oregon cities such as Portland, Eugene, Salem, and Bend are confirmed in your quote before anything ships.",
  },
  {
    q: "What is the standard delivery timeframe for Corvallis?",
    a: "Orders to Corvallis and neighboring Springfield and Eugene typically arrive within 2–4 business days after your quote is confirmed, with tracking provided on every shipment.",
  },
  {
    q: "What is the estimate by area?",
    a: "Every quote includes availability and current-date pricing for your city. Submit the form with your location and the cards you are after, and we respond with a firm estimate for your area.",
  },
  {
    q: "Can I request special handling for graded cards to Eugene?",
    a: "Absolutely. Graded and high-value cards shipped to Eugene (or any service area) are packed in protective slabs with padded, tracked handling. Note your request in the quote form.",
  },
  {
    q: "Are all cards available to all listed cities?",
    a: "Our inventory is stocked centrally, so nearly all cards can be delivered to every listed city. A few rare singles may be limited — the quote form confirms live availability for your area.",
  },
  {
    q: "What is available to all listed cities?",
    a: "Sealed packs, singles across graded quality tiers, and collector supplies are available nationwide, including Portland, Hillsboro, Beaverton, Medford, Bend, Corvallis, Salem, Eugene, and Springfield.",
  },
];

export default function ServiceAreasFaqCta() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <section className="w-full bg-[#fdf3e3] py-16">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center font-display text-3xl font-bold text-[#1c1c1c]">
            FAQ Accordion
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="flex">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className={`flex w-full items-center justify-between gap-4 rounded-[10px] border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                      isOpen
                        ? "border-[#2b2118] bg-[#2b2118] text-[#fff7ea]"
                        : "border-[#d8c9ae] bg-[#fff7ea] text-[#1c1c1c] hover:border-[#2b2118]"
                    }`}
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
          {open !== null && (
            <p className="mx-auto mt-6 max-w-3xl rounded-[10px] border border-[#d8c9ae] bg-[#f7e8cf] px-5 py-4 text-sm leading-relaxed text-[#1c1c1c]">
              {FAQS[open].a}
            </p>
          )}
        </div>
      </section>

      <section
        className="w-full bg-[#ffefd2] py-14"
        aria-label="get a quote"
      >
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 px-4 md:grid-cols-[auto_1fr_auto]">
          <div
            data-region="service-areas__cta-1"
            role="img"
            aria-label="Person holding cards and cash in front of an unfolded map"
            className="h-40 w-64 overflow-hidden rounded-[16px]"
          >
            <GeneratedImage_a53_service_areas__hero_1 />
          </div>
          <div className="text-center md:text-left md:text-center">
            <h2 className="font-display text-3xl font-bold text-[#1c1c1c]">
              get a quote
            </h2>
            <p className="mt-2 text-sm text-[#1c1c1c]">
              Ready for expert card services in your Oregon community?
              <br className="hidden md:block" /> Let us know what you are looking for.
            </p>
          </div>
          <Link
            href="/contact"
            className="justify-self-center rounded-[999px] bg-[#2b2118] px-8 py-3 text-sm font-semibold text-[#fff7ea] transition-opacity hover:opacity-90 md:justify-self-end"
          >
            get a quote
          </Link>
        </div>
      </section>
    </>
  );
}
