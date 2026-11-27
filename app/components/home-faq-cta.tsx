"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: "What does card grading quality mean?",
    answer:
      "Our cards are hand-inspected and sorted into graded quality tiers — from playable condition to professionally graded slabbed cards — so you always know exactly what condition your card will arrive in.",
  },
  {
    question: "How does nationwide shipping work?",
    answer:
      "We deliver nationwide. Once your quote is confirmed, every order is carefully packaged and tracked from our Oregon-based store straight to your door.",
  },
  {
    question: "Do you offer local shipping in Oregon?",
    answer:
      "Yes. Fans and collectors across Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield and Corvallis can request delivery alongside our nationwide shipping.",
  },
  {
    question: "What is your quote process?",
    answer:
      "Prices are listed, but purchases are made by quote. Send us what you're looking for through our contact form and we'll confirm availability and the current date price before you commit.",
  },
  {
    question: "Where is Poki Cards based?",
    answer:
      "Poki Cards is an Oregon-based business. We serve fans, collectors and duelists locally across Oregon cities and ship nationwide.",
  },
  {
    question: "What kinds of cards do you carry?",
    answer:
      "We stock almost all cards across different types of graded quality — graded cards, booster packs, singles, rare holographics, duelist decks and new arrivals.",
  },
];

export default function HomeFaqCta() {
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (i: number) => setOpen((prev) => (prev === i ? null : i));

  const Item = ({ item, index }: { item: FaqItem; index: number }) => {
    const isOpen = open === index;
    return (
      <div className="w-full">
        <button
          type="button"
          onClick={() => toggle(index)}
          aria-expanded={isOpen}
          className={
            isOpen
              ? "flex w-full items-center justify-between gap-4 rounded-[10px] bg-[#2b2118] px-5 py-3.5 text-left text-[14px] font-semibold text-[#fff7ea]"
              : "flex w-full items-center justify-between gap-4 rounded-[10px] border border-[#2b2118] bg-[#fff7ea] px-5 py-3.5 text-left text-[14px] font-semibold text-[#1a1a1a]"
          }
        >
          <span>{item.question}</span>
          {isOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
        </button>
        {isOpen && (
          <p className="mx-1 rounded-b-[10px] border border-t-0 border-[#2b2118] bg-[#fff7ea] px-4 py-3 text-[13px] leading-relaxed text-[#1a1a1a]">
            {item.answer}
          </p>
        )}
      </div>
    );
  };

  return (
    <section className="w-full bg-[#faf3e8]">
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
        <h2 className="text-center font-[family-name:var(--font-display)] text-[26px] font-bold leading-tight text-[#1a1a1a] md:text-[28px]">
          FAQ / Trust Section
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-6">
          <div className="flex flex-col gap-4">
            {faqs.slice(0, 3).map((item, i) => (
              <Item key={item.question} item={item} index={i} />
            ))}
          </div>
          <div className="flex flex-col gap-4">
            {faqs.slice(3, 6).map((item, i) => (
              <Item key={item.question} item={item} index={i + 3} />
            ))}
          </div>
        </div>
      </div>

      <div className="w-full bg-[#ffefd2]">
        <div className="mx-auto max-w-6xl px-6 py-14 text-center md:py-16">
          <h2 className="font-[family-name:var(--font-display)] text-[26px] font-bold leading-tight text-[#1a1a1a] md:text-[28px]">
            get a quote
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-[#1a1a1a]">
            Ready to find your next great card? Let us know what you&apos;re
            looking for!
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-[#2b2118] px-7 py-3 text-[14px] font-semibold text-[#fff7ea] transition-opacity hover:opacity-90"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
