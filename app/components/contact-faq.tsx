"use client";

import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How do I request a quote?",
    a: "Browse our cards as easily as browsing with your card, add the items you want, then submit the items you're interested in through the quote request form above.",
  },
  {
    q: "Do you buy collections?",
    a: "Yes, we are always looking for collections. Please use the form above to tell us what you have.",
  },
  {
    q: "Do you ship nationwide?",
    a: "Yes — Poki Cards delivers nationwide across the US, with packing that keeps graded and raw cards protected in transit.",
  },
];

export default function ContactFaq() {
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (i: number) => setOpen(open === i ? null : i);

  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-[#2b1d14] sm:text-[30px]">
          Quick FAQ
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 items-start md:grid-cols-2">
          {faqs.map((faq, i) => (
            <div
              key={faq.q}
              className="overflow-hidden rounded-lg border border-[#2b1d14] bg-white"
            >
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-4 bg-[#2b1d14] px-5 py-4 text-left"
              >
                <span className="text-base font-bold text-white">{faq.q}</span>
                {open === i ? (
                  <ChevronUp className="h-5 w-5 shrink-0 text-white" aria-hidden />
                ) : (
                  <ChevronDown className="h-5 w-5 shrink-0 text-white" aria-hidden />
                )}
              </button>
              {open === i && (
                <div className="px-5 py-4">
                  <p className="text-base leading-relaxed text-[#2b1d14]">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
