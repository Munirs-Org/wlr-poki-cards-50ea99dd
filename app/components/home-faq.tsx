"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

type FaqItem = { q: string; a: string };

const leftItems: FaqItem[] = [
  {
    q: "How does grading quality work?",
    a: "Our cards are carefully inspected and verified for their condition and authenticity. Every listing states the graded quality — from lightly played to gem mint — so you know exactly what you're requesting a quote for.",
  },
  {
    q: "How much does shipping cost?",
    a: "Shipping is calculated with your quote. We deliver nationwide, and your quote will include the current date price of the card plus shipping to your address.",
  },
  {
    q: "Can I buy a card directly?",
    a: "Prices are listed for reference, but purchases are made through a quote. Request a quote on any card and we'll confirm availability and its current date price before you confirm your order.",
  },
];

const rightItems: FaqItem[] = [
  {
    q: "Do you offer nationwide shipping?",
    a: "Yes — Poki Cards ships nationwide. Every quote includes delivery to your door, with careful packaging to keep graded and sealed cards protected in transit.",
  },
  {
    q: "What is your quote process?",
    a: "Browse our cards, send a quote request through our form, and we'll reply with availability and the current date price. Once you confirm, we pack and ship your order.",
  },
  {
    q: "Which Oregon areas do you serve?",
    a: "We're based in Oregon and serve Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis — with nationwide delivery beyond.",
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
    <div className="overflow-hidden rounded-[10px] border border-[#d9c9ae]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-4 rounded-[10px] px-4 py-3 text-left text-sm font-bold ${
          open
            ? "rounded-b-none bg-[#2b2118] text-[#fff7ea]"
            : "bg-[#fff7ea] text-[#2b2118]"
        }`}
      >
        <span>{item.q}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform ${
            open ? "rotate-180" : ""
          } ${open ? "text-[#fff7ea]" : "text-[#2b2118]"}`}
        />
      </button>
      {open && (
        <div className="border-t border-[#d9c9ae] bg-[#fff7ea] px-4 py-3 text-xs leading-relaxed text-[#1a1a1a]">
          {item.a}
        </div>
      )}
    </div>
  );
}

export default function HomeFaq() {
  const [openLeft, setOpenLeft] = useState(0);
  const [openRight, setOpenRight] = useState<number | null>(null);

  return (
    <section className="w-full bg-[#faf3e8] py-14">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-8 text-center font-[family-name:var(--font-display)] text-2xl font-bold text-[#2b2118]">
          FAQ / Trust Section
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          <div className="flex flex-col gap-3">
            {leftItems.map((item, i) => (
              <FaqRow
                key={item.q}
                item={item}
                open={openLeft === i}
                onToggle={() => setOpenLeft(openLeft === i ? -1 : i)}
              />
            ))}
          </div>
          <div className="flex flex-col gap-3">
            {rightItems.map((item, i) => (
              <FaqRow
                key={item.q}
                item={item}
                open={openRight === i}
                onToggle={() => setOpenRight(openRight === i ? null : i)}
              />
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-[#1a1a1a]">
          Have another question?{" "}
          <Link
            href="/contact"
            className="font-bold text-[#e63946] underline-offset-2 hover:underline"
          >
            Request a quote
          </Link>{" "}
          and our team will get back to you with availability and pricing.
        </p>
      </div>
    </section>
  );
}
