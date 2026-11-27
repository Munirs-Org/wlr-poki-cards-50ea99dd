"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I submit cards for grading through Poki Cards?",
    answer:
      "Send us the details of the cards you'd like graded through our quote form — including the set, condition, and any photos. We'll confirm availability, walk you through the grading options for different graded qualities, and provide current pricing before anything is submitted.",
  },
  {
    question: "What are the delivery times for duelist decks?",
    answer:
      "We deliver nationwide. Most in-stock duelist decks and singles ship within a few business days of confirming your quote, and we'll give you an estimated delivery window with your quote based on your location.",
  },
  {
    question: "Can I request a quote for bulk purchases?",
    answer:
      "Yes. For bulk purchases, just note the card sets, quantities, and graded quality you're after in the quote form. We'll respond with availability and current date pricing for the full lot.",
  },
  {
    question: "Do you source specific out-of-print booster packs?",
    answer:
      "We do. Tell us the exact booster pack or set you're hunting and we'll check our sourcing network for availability and current market price, then come back to you with a firm quote.",
  },
];

const DARK_BAR = "bg-[#2b2320] text-white rounded-[10px]";
const LIGHT_BAR = "bg-[#fdf6e9] text-[#1a1a1a] border border-[#1a1a1a] rounded-[10px]";

function FaqCard({
  item,
  expanded,
  onToggle,
  dark,
}: {
  item: FaqItem;
  expanded: boolean;
  onToggle: () => void;
  dark: boolean;
}) {
  return (
    <div
      className={
        dark
          ? "rounded-[10px] border border-[#1a1a1a] bg-[#fdf6e9]"
          : "rounded-[10px]"
      }
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className={`flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left font-semibold ${
          dark ? DARK_BAR : LIGHT_BAR
        } ${expanded && dark ? "rounded-b-none" : ""}`}
      >
        <span className="text-[15px] leading-snug">{item.question}</span>
        {expanded ? (
          <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
      </button>
      {expanded ? (
        <div className="px-5 pb-4 pt-3">
          <p className="text-sm leading-relaxed text-[#2b1d14]/85">{item.answer}</p>
        </div>
      ) : null}
    </div>
  );
}

export default function ServicesFaqCta() {
  const [open, setOpen] = useState<number | null>(0);
  const left = FAQ_ITEMS.filter((_, i) => i % 2 === 0);
  const right = FAQ_ITEMS.filter((_, i) => i % 2 === 1);

  const toggle = (index: number) => setOpen(open === index ? null : index);

  return (
    <>
      <section className="w-full bg-[#fdf3e3] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="text-center font-bold text-[28px] leading-[1.2] text-[#1a1a1a] md:text-[32px]">
            Services FAQ
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              {left.map((item, i) => (
                <FaqCard
                  key={item.question}
                  item={item}
                  expanded={open === i * 2}
                  onToggle={() => toggle(i * 2)}
                  dark={true}
                />
              ))}
            </div>
            <div className="flex flex-col gap-4">
              {right.map((item, i) => (
                <FaqCard
                  key={item.question}
                  item={item}
                  expanded={open === i * 2 + 1}
                  onToggle={() => toggle(i * 2 + 1)}
                  dark={i === 0}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#ffefd2] py-14 md:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <h2 className="font-bold text-[28px] leading-[1.2] text-[#1a1a1a] md:text-[32px]">
            get a quote
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#2b1d14]/85">
            Ready to find your next great card?
            <br />
            Let us know what you&apos;re looking for.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#2b2320] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e63946]"
          >
            get a quote
          </Link>
        </div>
      </section>
    </>
  );
}
