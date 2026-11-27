"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How do I submit cards for grading through Poki Cards?",
    a: "Send us a quote request with the cards you'd like graded and their condition. Our team reviews each submission for grading suitability and responds with availability, current pricing, and the next steps for preparing your cards.",
  },
  {
    q: "What are the delivery times for duelist decks?",
    a: "We deliver nationwide, with most duelist decks shipped securely within a few business days of confirming your quote. Exact timing depends on your location and the items in your order, and we confirm the schedule with your quote.",
  },
  {
    q: "Can I request a quote for bulk purchases?",
    a: "Yes. Bulk purchases start with a quote request — tell us the sets, quantities, and graded quality you're after, and we'll confirm availability and current pricing for the complete bulk lot.",
  },
  {
    q: "Do you source specific out-of-print booster packs?",
    a: "We maintain an extensive range of sealed product, including hard-to-find and out-of-print booster packs. Submit the specific packs you're searching for and we'll check our sourcing network and quote current availability.",
  },
];

export default function ServicesFaq() {
  const [open, setOpen] = useState<number | null>(0);

  const columns: (typeof faqs)[] = [[faqs[0], faqs[2]], [faqs[1], faqs[3]]];

  return (
    <section
      className="w-full py-16 px-4"
      style={{ backgroundColor: "#fdf3e3" }}
      aria-labelledby="services-faq-heading"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id="services-faq-heading"
          className="text-center font-bold text-[#1a1a1a] text-3xl md:text-[28px] md:text-4xl mb-10"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Services FAQ
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {columns.map((column, ci) => (
            <div key={ci} className="flex flex-col gap-4">
              {column.map((item) => {
                const index = faqs.indexOf(item);
                const isOpen = open === index;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-3 text-left px-5 py-3.5 rounded-[10px] font-semibold text-white text-[15px]"
                      style={{
                        backgroundColor: "#2b2320",
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}
                    >
                      <span>{item.q}</span>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="shrink-0 transition-transform duration-200"
                        style={{ transform: isOpen ? "rotate(180deg)" : "none" }}
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                    {isOpen && (
                      <div
                        className="px-5 py-4 text-sm leading-relaxed text-[#1a1a1a] rounded-b-[10px] border border-t-0 border-[#1a1a1a]"
                        style={{
                          backgroundColor: "#fdf3e3",
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
