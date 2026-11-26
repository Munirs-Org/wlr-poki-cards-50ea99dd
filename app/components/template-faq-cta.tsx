"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";

const leftItems = [
  {
    q: "How is card quality graded?",
    a: "Every card is listed with its graded quality — from ungraded singles to professionally graded slabs. Each listing notes the condition and grading details so you know exactly what you're requesting before you ask for a quote.",
  },
  {
    q: "Do you offer nationwide shipping?",
    a: "Yes. While Poki Cards is based in Oregon and serves Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis, we deliver nationwide so collectors anywhere can receive their cards safely.",
  },
  {
    q: "How does worse weather affect shipping?",
    a: "Cards are packed in protective sleeves and rigid mailers, so weather delays are rare. If a carrier holdup ever affects your delivery, we track it and keep you updated until your cards arrive.",
  },
];

const rightItems = [
  {
    q: "What is your quote process?",
    a: "Prices are listed, but purchases go through a quote request. Send the quote form with the cards you want and we'll confirm availability and the current date price before you commit to anything.",
  },
  {
    q: "Where in Oregon is Poki Cards based?",
    a: "Poki Cards serves collectors across Oregon — Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis — with quote-based ordering and nationwide delivery.",
  },
  {
    q: "Can I buy cards directly from the store?",
    a: "Card prices are listed for reference, but checkout happens through a quote. Request a quote on availability and current pricing and we'll respond with everything you need to confirm your order.",
  },
];

function FaqItem({
  item,
  open,
  onToggle,
}: {
  item: { q: string; a?: string };
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-xl border border-[#2b2118] bg-[#fdf6ec] overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-4 rounded-xl px-5 py-3.5 text-left transition-colors ${
          open ? "bg-[#2b2118] text-white" : "bg-[#2b2118] text-white hover:bg-[#3a2d22]"
        }`}
      >
        <span className="font-display text-[15px] font-bold">{item.q}</span>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-white" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-white" />
        )}
      </button>
      {open && (
        <p className="px-5 py-4 text-[14px] leading-relaxed text-[#2b2118]">{item.a}</p>
      )}
    </div>
  );
}

export default function TemplateFaqCta() {
  const [openKey, setOpenKey] = useState<string>("left-0");

  const toggle = (key: string) => setOpenKey((prev) => (prev === key ? "" : key));

  return (
    <>
      <section className="w-full bg-[#f5ead8] py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center font-display text-[26px] font-bold leading-tight text-[#2b2118] md:text-[30px]">
            Local FAQ Section
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
            <div className="flex flex-col gap-3 md:gap-4">
              {leftItems.map((item, i) => (
                <FaqItem
                  key={item.q}
                  item={item}
                  open={openKey === `left-${i}`}
                  onToggle={() => toggle(`left-${i}`)}
                />
              ))}
            </div>
            <div className="flex flex-col gap-3 md:gap-4">
              {rightItems.map((item, i) => (
                <FaqItem
                  key={item.q}
                  item={item}
                  open={openKey === `right-${i}`}
                  onToggle={() => toggle(`right-${i}`)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#2b1d14] py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-[28px] font-bold text-[#fdf6ec] md:text-[32px]">
            get a quote
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#e9cfa3]">
            Ready to find your next great card?
          </p>
          <p className="text-[14px] leading-relaxed text-[#e9cfa3]">
            Let us know what you&apos;re looking for!
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-[#e7434f] px-8 py-3 font-display text-[15px] font-bold text-white transition-colors hover:bg-[#d92b2b]"
          >
            get a quote
          </Link>
        </div>
      </section>
    </>
  );
}
