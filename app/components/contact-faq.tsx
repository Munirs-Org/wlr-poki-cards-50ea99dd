"use client";

import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqItems: FaqItem[] = [
  {
    question: "How do I request a quote?",
    answer:
      "Browsing is as easy as browsing with your card — add the items you're interested in, then use the form above to request availability and the current date price.",
  },
  {
    question: "Do you buy collections?",
    answer:
      "Yes, we are always looking for collections. Please use the form above to tell us what you have.",
  },
  {
    question: "What does nationwide shipping cover?",
    answer:
      "We deliver nationwide across the US. Once your quote is confirmed, we arrange secure, tracked shipping to your door.",
  },
];

export default function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-center text-[30px] font-bold leading-[1.2] text-[#2b1d14]">
          Quick FAQ
        </h2>

        <div className="mt-8 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-lg border border-[#2b1d14] bg-[#fff7ea]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 rounded-t-lg bg-[#2b1d14] px-4 py-3 text-left text-[15px] font-semibold text-[#fff7ea]"
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 py-3 text-[14px] leading-[1.5] text-[#2b1d14]">
                    {item.answer}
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
