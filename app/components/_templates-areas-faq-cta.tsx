"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronUp, ChevronDown } from "lucide-react";

const FAQS: { q: string; a: string }[] = [
  {
    q: "How is your grading quality verified?",
    a: "Our cards are inspected and verified across a range of graded quality tiers — from played condition to gem-mint slabs — so every listing matches its stated grade before it ships.",
  },
  {
    q: "What does shipping cost?",
    a: "Shipping is calculated with your quote based on order size and destination. Every order is packed in protective sleeves and boxes and delivered nationwide.",
  },
  {
    q: "How long do delivery estimates take?",
    a: "Most orders arrive within 3–7 business days after your quote is confirmed. Your quote reply will include the current estimated delivery window.",
  },
  {
    q: "What is your quote process?",
    a: "Prices are listed, but purchases are made by request. Submit the form with the cards you're after and we'll reply with availability and the current date price.",
  },
  {
    q: "Where is Poki Cards based in Oregon?",
    a: "Poki Cards is an Oregon-based business serving Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis — and shipping nationwide.",
  },
  {
    q: "Can I buy a card directly from the store?",
    a: "Not directly — you ask for a quote on availability and current pricing through our form, and we confirm your order details before anything ships.",
  },
];

function FaqItem({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-[10px] border-[1.5px] border-[#2b2118] overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-[14px] font-bold text-[#fdf6ec] ${
          open ? "bg-[#2b2118]" : "bg-[#2b2118]"
        }`}
      >
        <span>{q}</span>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0" />
        )}
      </button>
      {open && (
        <div className="bg-[#f5ead8] px-4 py-3 text-[13px] leading-relaxed text-[#2b2118]">
          {a}
        </div>
      )}
    </div>
  );
}

export default function TemplatesAreasFaqCta() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section className="w-full bg-[#f5ead8] py-16">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="mb-8 text-center text-[26px] font-bold text-[#2b2118]">
            Local FAQ Section
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:items-start">
            {FAQS.map((item, i) => (
              <FaqItem
                key={item.q}
                q={item.q}
                a={item.a}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#2b2118] py-14">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-[#e7434f] px-8 py-3 text-[14px] font-bold text-white hover:opacity-90"
          >
            get a quote
          </Link>
          <h2 className="mt-6 text-[26px] font-bold text-[#fdf6ec]">
            get a quote
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#e9cfa3]">
            Ready to find your next great card?
            <br />
            Let us know what you&apos;re looking for!
          </p>
        </div>
      </section>
    </>
  );
}
