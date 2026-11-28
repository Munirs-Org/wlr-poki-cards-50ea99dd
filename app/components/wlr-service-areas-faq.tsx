"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronUp, ChevronDown } from "lucide-react";

const FAQS: { q: string; a: string }[] = [
  {
    q: "What does that quality grading mean?",
    a: "Every card we list is graded and verified before it goes live — from raw near-mint singles to professionally slabbed holos. We confirm the exact graded quality of any card when you request a quote, so you always know the condition you're getting.",
  },
  {
    q: "Do we offer nationwide shipping?",
    a: "Yes. Poki Cards delivers nationwide, with careful protective packaging on every order. Collectors across Oregon — Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis — get fast local delivery.",
  },
  {
    q: "What does worse ary shipping cost?",
    a: "Shipping is quoted with your card request so the total you see is the total you pay. Rates depend on package weight and destination, and we always confirm the current price before you commit.",
  },
  {
    q: "What is your quote process?",
    a: "It's simple: tell us which card you're after through our contact form, and we'll respond with current availability and today's price. No direct checkout — every purchase starts with a quote so pricing is always up to date.",
  },
  {
    q: "Where is Poki Cards based in Oregon?",
    a: "We're an Oregon-based Pokemon card store serving fans, collectors, and duelists across the state. While we ship nationwide, our core service areas include Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis.",
  },
  {
    q: "Can I buy cards directly from the site?",
    a: "Prices are listed for transparency, but purchases go through a quote request. Send us the card you want and we'll confirm availability and the current date's price before you order — just reach out through our contact page.",
  },
];

export default function WlrServiceAreasFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#f5ead8] py-16 px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-bold text-[#2b2118] text-2xl md:text-3xl mb-10">
          Local FAQ Section
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 items-start">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={i % 2 === 1 ? "md:order-none" : ""}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className={
                    "w-full flex items-center justify-between gap-4 rounded-[10px] px-5 py-3 text-left border-[1.5px] border-[#2b2118] transition-colors " +
                    (isOpen
                      ? "bg-[#2b2118] text-[#f5ead8]"
                      : "bg-[#2b2118] text-[#f5ead8]")
                  }
                >
                  <span className="font-bold text-[15px] leading-snug">
                    {item.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div className="mt-2 rounded-[10px] border-[1.5px] border-[#2b2118] bg-[#fdf6ec] px-5 py-4">
                    <p className="text-sm leading-relaxed text-[#2b2118]">
                      {item.a}
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-[#d92b2b] hover:underline"
                    >
                      Ask us directly
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
