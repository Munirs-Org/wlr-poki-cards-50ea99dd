"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronUp, ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How do I submit cards for grading through Poki Cards?",
    a: "Request a quote through our contact form with the cards you'd like graded, and we'll confirm availability, current pricing, and the next steps for submitting your cards.",
  },
  {
    q: "What are the delivery times for duelist decks?",
    a: "Most duelist decks ship within a few business days and are delivered nationwide. Your quote will include the current estimated delivery window for your order.",
  },
  {
    q: "Can I request a quote for bulk purchases?",
    a: "Yes. We welcome bulk and lot purchases — submit a quote request and we'll reply with availability and current pricing for the full lot you're after.",
  },
  {
    q: "Do you source specific out-of-print booster packs?",
    a: "We carry a wide selection of sealed product, including hard-to-find out-of-print booster packs. Tell us what you're hunting for and we'll check current availability and price.",
  },
];

export default function ServicesFaqCta() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services-faq" className="w-full bg-[#fdf3e3] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-bold text-[#1a1a1a] text-[28px] md:text-[32px] leading-tight">
          Services FAQ
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 items-start">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={i >= 2 ? "md:mt-6" : undefined}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 rounded-[10px] bg-[#2b2320] px-5 py-4 text-left text-white font-semibold text-[15px]"
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-white/80" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-white/80" />
                  )}
                </button>
                {isOpen && (
                  <div className="mt-2 rounded-[10px] bg-[#ffefd2] border border-[#f0dcc0] px-5 py-4 text-[14px] leading-relaxed text-[#2b1d14]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-[#ffefd2] rounded-[14px] py-10 px-6 text-center">
          <h3 className="font-bold text-[#1a1a1a] text-[22px] md:text-[24px]">
            get a quote
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed text-[#2b1d14]">
            Ready to find your next great card?
            <br />
            Let us know what you&apos;re looking for!
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#2b2320] px-8 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#1a1a1a]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
