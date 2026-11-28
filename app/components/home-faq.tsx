"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    q: "How is card quality and grading handled?",
    a: "Every card we list is sorted by graded quality, from raw singles to professionally graded holos. Each listing notes its condition and grading so you know exactly what you're requesting before you ask for a quote.",
  },
  {
    q: "What does shipping cost?",
    a: "We deliver nationwide. Shipping is calculated on your quote based on card value, packaging protection, and your location — we confirm the exact amount before anything is finalized.",
  },
  {
    q: "How do you package cards for shipping?",
    a: "Graded cards ship in protective slabs with padded backing, and loose singles are sleeved and top-loaded. Every order is packed to arrive in the same condition it left us.",
  },
  {
    q: "What is your quote process?",
    a: "Prices are listed, but purchases go through a quote request. Send us the cards you're interested in through our contact form and we'll reply with availability and the current date's price.",
  },
  {
    q: "Where is Poki Cards based in Oregon?",
    a: "Poki Cards is an Oregon-based business serving Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, Corvallis — and shipping nationwide.",
  },
];

export default function HomeFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="w-full bg-[#faf3e8] py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-bold text-[#1a1a1a] text-2xl sm:text-3xl tracking-tight">
          FAQ / Trust Section
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3 items-start">
          <div className="flex flex-col gap-3">
            {faqs.slice(0, 3).map((f, i) => (
              <FaqItem
                key={f.q}
                question={f.q}
                answer={f.a}
                open={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            ))}
          </div>
          <div className="flex flex-col gap-3">
            {faqs.slice(3).map((f, i) => (
              <FaqItem
                key={f.q}
                question={f.q}
                answer={f.a}
                open={open === i + 3}
                onToggle={() => setOpen(open === i + 3 ? -1 : i + 3)}
              />
            ))}
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-[#e7434f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#d23843] transition-colors"
          >
            Ask a question
          </Link>
        </div>
      </div>
    </section>
  );
}

function FaqItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 rounded-lg bg-[#2b1d14] px-4 py-3 text-left text-sm font-semibold text-white"
      >
        <span>{question}</span>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0" aria-hidden />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
        )}
      </button>
      {open && (
        <div className="border border-t-0 border-[#d9c9ae] rounded-b-lg bg-[#fff7ea] px-4 py-3">
          <p className="text-sm leading-relaxed text-[#2b1d14]/85">{answer}</p>
        </div>
      )}
    </div>
  );
}
