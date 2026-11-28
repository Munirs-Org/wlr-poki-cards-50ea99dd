"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqItems: FaqItem[] = [
  {
    question: "How do I submit cards for grading through Poki Cards?",
    answer:
      "Submit a quote request through our contact form listing the cards you'd like graded. We'll confirm availability, walk you through grading tiers from raw to professionally slabbed quality, and reply with current pricing for your submission.",
  },
  {
    question: "What are the delivery times for duelist decks?",
    answer:
      "We deliver nationwide, so most duelist decks ship within a few business days of confirming your quote. Once your order is locked in, we package every deck securely and keep you updated until it arrives at your door.",
  },
  {
    question: "Can I request a quote for bulk purchases?",
    answer:
      "Yes. Bulk purchases are one of our specialties — from single lots to full cases of booster packs and graded singles. Send your list through the quote form and we'll respond with availability and current date pricing for the complete bulk order.",
  },
  {
    question: "Do you source specific out-of-print booster packs?",
    answer:
      "In many cases, yes. Our sourcing network covers sealed product from a wide range of sets, including hard-to-find and out-of-print booster packs. Request the specific set through our form and we'll check current availability and price.",
  },
  {
    question: "How current are the prices listed on your cards?",
    answer:
      "Card prices move with the market, so listed prices are a guide only. Every quote you request through our form reflects availability and the current date price before you commit — no surprises at checkout.",
  },
];

export default function ServicesFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#fdf3e3] py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <h2
          className="text-center font-bold text-[#1a1a1a]"
          style={{ fontSize: "28px", lineHeight: 1.2 }}
        >
          Services FAQ
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-6">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.question}
                className="rounded-[10px] border border-[#1a1a1a] bg-[#fff7ea]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-3 rounded-[10px] bg-[#2b2320] px-4 py-3 text-left"
                >
                  <span className="text-sm font-semibold text-[#fff7ea]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#fff7ea] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-4 py-3">
                    <p className="text-sm leading-relaxed text-[#1a1a1a]">
                      {item.answer}{" "}
                      <Link
                        href="/contact"
                        className="font-semibold text-[#e7434f] underline underline-offset-2"
                      >
                        Request a quote
                      </Link>
                    </p>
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
