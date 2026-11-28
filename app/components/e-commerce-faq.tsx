"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const leftColumn: FaqItem[] = [
  {
    question: "How do I place an order?",
    answer:
      "Browse our graded cards, booster packs, and collector singles, then submit a quote request through our contact form. We confirm availability and the current price for your requested cards, and once you approve the quote we arrange secure payment and nationwide delivery.",
  },
  {
    question: "Can I see pictures of specific cards?",
    answer:
      "Yes. When you request a quote, mention the cards you're interested in and we'll share current photos showing the exact condition, grading label, and any surface details before you commit.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept major credit cards, bank transfers, and secure digital payment options. Payment details are confirmed alongside your quote once availability and current pricing are verified.",
  },
];

const rightColumn: FaqItem[] = [
  {
    question: "How does \"request a quote\" work?",
    answer:
      "Prices are listed as a reference, but every card is quoted at its current market price on the day you ask. Submit the quote form with the cards you want, and we'll respond with live availability and up-to-date pricing — no purchase is made until you approve.",
  },
  {
    question: "Do you buy or trade cards?",
    answer:
      "Our focus is selling graded cards, sealed packs, and collector singles to fans, collectors, and duelists. If you have a collection you'd like to discuss, mention it in your quote request and we'll follow up.",
  },
  {
    question: "Do you ship nationwide?",
    answer:
      "Yes. We deliver across Oregon — including Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis — and ship securely nationwide, with protective packaging on every order.",
  },
];

function FaqRow({
  item,
  open,
  onToggle,
}: {
  item: FaqItem;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-[8px] border border-[#1a1410] bg-[#2b2118] text-[#fff7ea] overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
      >
        <span className="text-sm font-semibold leading-snug sm:text-[15px]">
          {item.question}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#fff7ea] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="px-4 pb-4">
          <p className="text-sm leading-relaxed text-[#fff7ea]/80">
            {item.answer}
          </p>
          <Link
            href="/contact"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#e7434f] hover:underline"
          >
            Request a quote
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      )}
    </div>
  );
}

export default function ECommerceFaq() {
  const [openKey, setOpenKey] = useState<string | null>("left-0");

  const toggle = (key: string) =>
    setOpenKey((prev) => (prev === key ? null : key));

  return (
    <section
      id="faq"
      className="w-full bg-[#2b2118] py-16 sm:py-20"
      aria-labelledby="e-commerce-faq-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="e-commerce-faq-heading"
          className="text-center text-2xl font-bold tracking-tight text-[#fff7ea] sm:text-3xl"
        >
          E Commerce / Sales FAQ
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          <div className="flex flex-col gap-4">
            {leftColumn.map((item, i) => {
              const key = `left-${i}`;
              return (
                <FaqRow
                  key={key}
                  item={item}
                  open={openKey === key}
                  onToggle={() => toggle(key)}
                />
              );
            })}
          </div>
          <div className="flex flex-col gap-4">
            {rightColumn.map((item, i) => {
              const key = `right-${i}`;
              return (
                <FaqRow
                  key={key}
                  item={item}
                  open={openKey === key}
                  onToggle={() => toggle(key)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
