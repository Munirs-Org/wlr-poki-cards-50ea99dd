"use client";

import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

type Item = {
  q: string;
  a: string;
};

const items: Item[] = [
  {
    q: "How do I request a quote?",
    a: "Browsing our cards is as easy as browsing with your card, and you can satisfy items and add the items you're interested in to request. Submit a quote request and we'll confirm availability and the current date price.",
  },
  {
    q: "Do you buy collections?",
    a: "Yes, we are always looking for collections. Please use the form above to tell us what you have.",
  },
  {
    q: "Do you ship nationwide?",
    a: "Yes, we deliver nationwide across the US. Once your quote is confirmed, your cards ship securely to your door.",
  },
];

export default function ContactFaqCta() {
  const [open, setOpen] = useState<number | null>(0);

  const card = (item: Item, i: number) => (
    <div
      key={i}
      className="rounded-lg border border-[#2b1d14] overflow-hidden"
      style={{ borderRadius: 8 }}
    >
      <button
        type="button"
        aria-expanded={open === i}
        onClick={() => setOpen(open === i ? null : i)}
        className={
          "w-full flex items-center justify-between gap-4 px-5 py-3.5 text-left font-semibold text-white transition-colors " +
          (open === i ? "bg-[#2b1d14]" : "bg-[#2b1d14] hover:bg-[#3a2a1d]")
        }
      >
        <span className="text-[16px]">{item.q}</span>
        {open === i ? (
          <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
      </button>
      {open === i && (
        <div className="bg-[#fff7ea] px-5 py-4 text-[15px] leading-relaxed text-[#2b1d14]">
          {item.a}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Quick FAQ — white background */}
      <section className="w-full bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center font-bold text-[#2b1d14] text-[30px] leading-[1.2]">
            Quick FAQ
          </h2>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            <div className="space-y-4">
              {card(items[0], 0)}
              {card(items[2], 2)}
            </div>
            <div className="space-y-4">{card(items[1], 1)}</div>
          </div>
        </div>
      </section>

      {/* get a quote CTA — cream background */}
      <section className="w-full bg-[#fff7ea] py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-bold text-[#2b1d14] text-[30px] leading-[1.2]">
            get a quote
          </h2>
          <p className="mt-3 text-[16px] leading-[1.5] text-[#2b1d14]">
            Ready to find your next great card?
            <br />
            Let us know what you&apos;re looking for!
          </p>
          <a
            href="#quote-form"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#e7434f] px-8 py-3 text-[16px] font-semibold text-white transition-colors hover:bg-[#d13742]"
            style={{ borderRadius: 8 }}
          >
            get a quote
          </a>
        </div>
      </section>
    </>
  );
}
