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
    question: "How do I submit cards for grading through Poki Cards?",
    answer:
      "Our card submit form guides you through every step for grading Poki Cards — from card details to condition notes. Each submission is prepared with professional grading standards so your cards are returned collection-ready.",
  },
  {
    question: "What are the delivery times for duelist decks?",
    answer:
      "Duelist decks ship nationwide with careful, protective packaging. Once your quote is confirmed, we share the current delivery estimate so you know exactly when your deck will arrive.",
  },
  {
    question: "Can I request a quote for bulk purchases?",
    answer:
      "Yes — you can request a quote for bulk purchases. Simply send us your list through our quote form and we will confirm availability and today's pricing for the complete bulk lot.",
  },
  {
    question: "Do you source specific out-of-print booster packs?",
    answer:
      "We regularly track down out-of-print booster packs for collectors and duelists. Tell us which set you are hunting and we will confirm availability, condition options, and current price by quote.",
  },
];

const initialOpen: number[] = [0, 2];

export default function ServicesFaqCta() {
  const [open, setOpen] = useState<number[]>(initialOpen);

  const toggle = (index: number) => {
    setOpen((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <>
      <section
        className="w-full py-16 md:py-20"
        style={{ backgroundColor: "#fdf3e3" }}
      >
        <div className="mx-auto max-w-5xl px-4">
          <h2
            className="text-center font-bold text-[#1a1a1a]"
            style={{
              fontFamily: "var(--font-display, 'Space Grotesk')",
              fontSize: "clamp(24px, 4vw, 32px)",
              lineHeight: 1.2,
            }}
          >
            Services FAQ
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
            {faqItems.map((item, index) => {
              const isOpen = open.includes(index);
              return (
                <div key={item.question} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 rounded-lg px-5 py-3 text-left transition-colors duration-200"
                    style={{
                      backgroundColor: isOpen ? "#2b2320" : "#2b2320",
                      color: "#fdf3e3",
                    }}
                  >
                    <span
                      className="font-semibold"
                      style={{
                        fontFamily: "var(--font-display, 'Space Grotesk')",
                        fontSize: "15px",
                      }}
                    >
                      {item.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div
                      className="rounded-lg mt-1 px-5 py-4"
                      style={{
                        backgroundColor: "#fff7ea",
                        border: "1px solid #f0dcc0",
                        color: "#1a1a1a",
                        fontSize: "14px",
                        lineHeight: 1.6,
                      }}
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="w-full py-14 md:py-16"
        style={{ backgroundColor: "#ffefd2" }}
      >
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2
            className="font-bold text-[#1a1a1a]"
            style={{
              fontFamily: "var(--font-display, 'Space Grotesk')",
              fontSize: "clamp(24px, 4vw, 30px)",
              lineHeight: 1.2,
            }}
          >
            get a quote
          </h2>
          <p
            className="mt-4 text-[#1a1a1a]"
            style={{ fontSize: "15px", lineHeight: 1.6 }}
          >
            Ready to find your next great card?
          </p>
          <p
            className="text-[#1a1a1a]"
            style={{ fontSize: "15px", lineHeight: 1.6 }}
          >
            Let us know what you&apos;re looking for.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center justify-center rounded-full px-8 py-3 font-semibold text-[#fdf3e3] transition-colors duration-200 hover:opacity-90"
            style={{
              backgroundColor: "#2b2320",
              fontFamily: "var(--font-display, 'Space Grotesk')",
              fontSize: "15px",
            }}
          >
            get a quote
          </Link>
        </div>
      </section>
    </>
  );
}
