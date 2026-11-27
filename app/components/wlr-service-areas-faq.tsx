"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type FaqItem = {
  q: string;
  a: string;
};

const leftItems: FaqItem[] = [
  {
    q: "How do you verify card quality?",
    a: "Our card-based quality check verifies every card's condition and grading before it is listed, so collectors and duelists always know exactly what they are requesting a quote on.",
  },
  {
    q: "Do you offer nationwide shipping?",
    a: "Yes — while we proudly serve Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis, we deliver nationwide across the United States.",
  },
];

const rightItems: FaqItem[] = [
  {
    q: "What is your quote process?",
    a: "Browse our listings, then send a quote request through our form. We confirm availability and the current date price before anything is finalized — no direct checkout required.",
  },
  {
    q: "Where is Poki Cards based in Oregon?",
    a: "Poki Cards is an Oregon-based Pokemon card store serving fans, collectors, and duelists across the state and nationwide.",
  },
];

const collapsedBar =
  "flex w-full items-center justify-between gap-4 rounded-md bg-[#2b2118] px-4 py-3 text-left text-[14px] font-bold text-[#fdf6ec]";

const expandedBar =
  "flex w-full items-center justify-between gap-4 rounded-t-md bg-[#2b2118] px-4 py-3 text-left text-[14px] font-bold text-[#fdf6ec]";

export default function WlrServiceAreasFaq() {
  const [open, setOpen] = useState<string | null>("left-0");

  const toggle = (id: string) => setOpen((cur) => (cur === id ? null : id));

  const renderItem = (item: FaqItem, id: string) => {
    const isOpen = open === id;
    return (
      <div key={id}>
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => toggle(id)}
          className={isOpen ? expandedBar : collapsedBar}
        >
          <span>{item.q}</span>
          {isOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-[#fdf6ec]" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-[#fdf6ec]" />
          )}
        </button>
        {isOpen && (
          <div className="rounded-b-md border border-t-0 border-[#2b2118] bg-[#fdf6ec] px-4 py-3">
            <p className="text-[13px] leading-relaxed text-[#2b2118]">{item.a}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="w-full bg-[#f5ead8] py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-10 text-center text-[26px] font-bold text-[#2b2118]">
          Local FAQ Section
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start">
          <div className="flex flex-col gap-4">
            {leftItems.map((item, i) => renderItem(item, `left-${i}`))}
          </div>
          <div className="flex flex-col gap-4">
            {rightItems.map((item, i) => renderItem(item, `right-${i}`))}
          </div>
        </div>
      </div>
    </section>
  );
}
