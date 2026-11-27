"use client";

import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

type FaqItem = {
  q: string;
  a: string;
};

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "How do I request a quote?",
    a: "Browsing our cards is as easy as browsing with your card — add the items you're interested in, then use the quote form above to request availability and today's price.",
  },
  {
    q: "Do you buy collections?",
    a: "Yes, we are always looking for collections. Please use the form above to tell us what you have.",
  },
  {
    q: "What about shipping?",
    a: "We deliver nationwide. Once your quote is confirmed, your cards are packed carefully and shipped straight to your door.",
  },
];

export default function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section className="w-full bg-white py-14">
      <div className="mx-auto w-full max-w-5xl px-4">
        <h2 className="text-center font-bold text-[30px] leading-[1.2] text-[#2b1d14]">
          Quick FAQ
        </h2>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 items-start gap-x-6 gap-y-4">
          {FAQ_ITEMS.map((item, i) => {
            const open = openIndex === i;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-lg border border-[#2b1d14] bg-[#fff7ea]"
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left"
                >
                  <span className="font-bold text-[15px] text-[#2b1d14]">
                    {item.q}
                  </span>
                  {open ? (
                    <ChevronUp
                      className="h-4 w-4 shrink-0 text-[#2b1d14]"
                      strokeWidth={2}
                    />
                  ) : (
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[#2b1d14]"
                      strokeWidth={2}
                    />
                  )}
                </button>
                {open && (
                  <div className="border-t border-[#2b1d14] px-5 py-3.5">
                    <p className="text-[15px] leading-relaxed text-[#2b1d14]">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
