"use client";

import { useState } from "react";

type FaqItem = {
  q: string;
  a: string;
};

const leftItems: FaqItem[] = [
  {
    q: "How do you grade card quality?",
    a: "Every card is inspected and listed by graded quality — from lightly played to professionally graded slabs. Our descriptions match the exact condition of the card so collectors know precisely what they are getting before requesting a quote.",
  },
  {
    q: "How does shipping work?",
    a: "We deliver nationwide. Once your quote is confirmed, cards are carefully sleeved, protected, and shipped with tracking so your order arrives in the same condition it left our Oregon store.",
  },
  {
    q: "Do you ship outside Oregon?",
    a: "Yes. While Poki Cards is based in Oregon and proudly serves Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis, we ship to collectors and duelists across the entire country.",
  },
];

const rightItems: FaqItem[] = [
  {
    q: "How does the quote process work?",
    a: "Prices are listed on our store, but purchases go through a quote. Submit the quote form with the cards you are interested in and we will confirm availability and the current date price before you commit.",
  },
  {
    q: "Are you an Oregon-based business?",
    a: "Yes — Poki Cards is an Oregon business serving local fans, collectors, and duelists throughout the state, with nationwide delivery for everyone else.",
  },
  {
    q: "Can I buy cards directly?",
    a: "Because card availability and market prices change daily, every order starts with a quote request. That way you always get the true current price and confirmed stock before ordering.",
  },
];

function AccordionRow({
  item,
  open,
  onToggle,
}: {
  item: FaqItem;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="w-full">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-4 rounded-md px-5 py-4 text-left transition-colors ${
          open
            ? "bg-[#2b2118] text-white"
            : "border border-[#d9c9ae] bg-[#f3e3c8] text-[#1a1a1a] hover:bg-[#ffefd2]"
        }`}
      >
        <span
          className={`font-display text-[15px] font-bold ${
            open ? "text-white" : "text-[#1a1a1a]"
          }`}
        >
          {item.q}
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <path
            d="M4 6l4 4 4-4"
            stroke={open ? "#ffffff" : "#1a1a1a"}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <div className="rounded-b-md border border-t-0 border-[#d9c9ae] bg-[#fff7ea] px-5 py-4">
          <p className="text-sm leading-relaxed text-[#2b1d14]">{item.a}</p>
        </div>
      )}
    </div>
  );
}

export default function HomeFaq() {
  const [openLeft, setOpenLeft] = useState<number | null>(0);
  const [openRight, setOpenRight] = useState<number | null>(null);

  return (
    <section id="faq" className="w-full bg-[#fff7ea] py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-center text-2xl font-bold text-[#1a1a1a] md:text-3xl">
          FAQ / Trust Section
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            {leftItems.map((item, i) => (
              <AccordionRow
                key={item.q}
                item={item}
                open={openLeft === i}
                onToggle={() => setOpenLeft(openLeft === i ? null : i)}
              />
            ))}
          </div>
          <div className="flex flex-col gap-4">
            {rightItems.map((item, i) => (
              <AccordionRow
                key={item.q}
                item={item}
                open={openRight === i}
                onToggle={() => setOpenRight(openRight === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
