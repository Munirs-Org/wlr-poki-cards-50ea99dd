"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: "Does shipping cost vary by area?",
    answer:
      "Yes. Shipping is calculated based on your delivery address, so costs can differ between nearby cities like Eugene and Springfield and farther destinations like Bend or Medford. Every quote we send includes the exact shipping cost for your area at the current date.",
  },
  {
    question: "What is the standard delivery timeframe for Corvallis?",
    answer:
      "Most orders to Corvallis arrive within 2–4 business days once your quote is confirmed. Because availability and pricing are confirmed at the time of your request, we include the expected delivery window in every quote response.",
  },
  {
    question: "What is the estimate by area?",
    answer:
      "Delivery estimates vary by region — Eugene, Salem, Portland, Hillsboro, Beaverton and Springfield typically fall in the 2–4 business day range, while Bend, Medford and Corvallis usually take 3–5 business days. Request a quote and we will confirm the current estimate for your area.",
  },
  {
    question: "Can I request special handling for graded cards to Eugene?",
    answer:
      "Absolutely. Graded and high-value cards destined for Eugene — or any of our service areas — are packed in protective sleeves, top loaders or graded card cases as needed. Note your handling preferences in the quote form and we will confirm them with your quote.",
  },
  {
    question: "Are all cards available to all listed cities?",
    answer:
      "We deliver nationwide, so nearly every card in our inventory can ship to Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield and Corvallis. Availability changes daily, which is exactly why we confirm stock in your quote rather than offering direct checkout.",
  },
  {
    question: "What is available to all listed cities?",
    answer:
      "Our full range — raw cards, graded quality tiers and a wide variety of Pokémon TCG sets for fans, collectors and duelists — is available across all of our listed Oregon cities, delivered nationwide. Submit a quote request to check availability and current date pricing for the cards you want.",
  },
];

export default function ServiceAreasFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#fdf3e3] py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-bold text-[#1c1c1c] text-2xl sm:text-3xl" style={{ fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)" }}>
          FAQ Accordions
        </h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            const dark = i % 2 === 0 || i === 1;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className={
                    dark
                      ? "flex w-full items-center justify-between gap-4 rounded-[10px] bg-[#2b2118] px-5 py-3.5 text-left text-sm font-semibold text-[#fff7ea] transition-colors"
                      : "flex w-full items-center justify-between gap-4 rounded-[10px] border border-[#d8c9ae] bg-[#ffefd2] px-5 py-3.5 text-left text-sm font-semibold text-[#2b1d14] transition-colors"
                  }
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div
                    className={
                      dark
                        ? "mt-1 rounded-[10px] bg-[#2b2118]/95 px-5 py-4 text-sm leading-relaxed text-[#f0dcc0]"
                        : "mt-1 rounded-[10px] border border-[#d8c9ae] bg-[#ffefd2] px-5 py-4 text-sm leading-relaxed text-[#2b1d14]"
                    }
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-[#2b1d14]">
          Have a question we didn&apos;t cover?{" "}
          <Link href="/contact" className="font-semibold text-[#e7434f] hover:underline">
            Request a quote on our contact form
          </Link>
        </p>
      </div>
    </section>
  );
}
