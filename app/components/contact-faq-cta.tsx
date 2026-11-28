"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronUp, ChevronDown } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqItems: FaqItem[] = [
  {
    question: "How do I request a quote?",
    answer:
      "Browse our cards as easily as browsing any store — add the items you're interested in, then use the form above to request a quote with current availability and today's price.",
  },
  {
    question: "Do you buy collections?",
    answer:
      "Yes, we are always looking for collections. Please use the form above to tell us what you have.",
  },
  {
    question: "Do you ship nationwide?",
    answer:
      "Yes. Poki Cards delivers across the US, with dedicated coverage throughout Oregon including Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis.",
  },
];

export default function ContactFaqCta() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) =>
    setOpenIndex((current) => (current === index ? null : index));

  return (
    <section
      data-region="contact-faq"
      className="w-full bg-white"
      aria-labelledby="contact-faq-heading"
    >
      {/* Quick FAQ */}
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <h2
          id="contact-faq-heading"
          className="text-center font-[family-name:var(--font-display)] text-[28px] font-bold leading-tight text-[#2b1d14] sm:text-[30px]"
        >
          Quick FAQ
        </h2>

        <div className="mt-8 grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="rounded-[8px] border border-[#2b1d14] bg-white"
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 rounded-t-[8px] bg-[#2b1d14] px-4 py-3 text-left"
                >
                  <span className="font-[family-name:var(--font-display)] text-[15px] font-semibold text-white sm:text-base">
                    {item.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-white" aria-hidden />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-white" aria-hidden />
                  )}
                </button>
                <div
                  className={`overflow-hidden rounded-b-[8px] bg-[#fff7ea] transition-all duration-200 ${
                    isOpen ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-4 py-3 text-[15px] leading-relaxed text-[#2b1d14]">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* get a quote band */}
      <div className="w-full bg-[#ffefd2]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-14 text-center sm:px-6">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold leading-tight text-[#2b1d14] sm:text-[30px]">
            get a quote
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-[#2b1d14]">
            Ready to find your next great card?
            <br />
            Let us know what you&apos;re looking for.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#2b1d14] px-7 py-3 font-[family-name:var(--font-display)] text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
