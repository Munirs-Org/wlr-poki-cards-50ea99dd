"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQS: { q: string; a: string }[] = [
  {
    q: "What defines card quality?",
    a: "Our cards are inspected and verified across graded quality tiers, from lightly played to professionally graded mint. Every listing describes its exact condition so collectors and duelists know precisely what they are quoting for.",
  },
  {
    q: "How does shipping work?",
    a: "We ship nationwide with protective packaging on every order. Once your quote is confirmed, we dispatch promptly and provide tracking so your cards arrive safely wherever you are in the country.",
  },
  {
    q: "Do you offer nationwide shipping?",
    a: "Yes — Poki Cards delivers nationwide, including Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis. Shipping options and current rates are shared with your quote.",
  },
  {
    q: "What is your quote process?",
    a: "Browse our store, pick the cards you want, then submit a quote request through our form. We reply with availability and the current date price — prices are listed, but every purchase starts with a confirmed quote.",
  },
  {
    q: "What are your business hours in Oregon?",
    a: "Our team is based in Oregon and handles quote requests during regular business hours. Submit the form anytime and we will get back to you as quickly as possible on the next business day.",
  },
  {
    q: "Do you carry graded cards and rare holos?",
    a: "We carry almost all cards across different types of graded quality — graded cards, booster packs, singles, rare holographics, duelist decks, and new arrivals — with fresh inventory added regularly for fans and collectors.",
  },
];

export default function HomeFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="home-faq"
      className="w-full py-16 px-6 md:px-10"
      style={{ backgroundColor: "#faf3e8" }}
    >
      <h2
        className="text-center font-bold mb-10"
        style={{
          fontFamily: "var(--font-display, 'Space Grotesk')",
          color: "#2b1d14",
          fontSize: "clamp(26px, 3vw, 34px)",
        }}
      >
        FAQ / Trust Section
      </h2>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={item.q}
              className="self-start"
              style={{ borderRadius: "10px" }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-3 text-left transition-colors"
                style={{
                  backgroundColor: isOpen ? "#2b1d14" : "#fdf8ef",
                  color: isOpen ? "#fff7ea" : "#2b1d14",
                  borderRadius: "10px",
                  border: "1px solid #d9c9ae",
                }}
              >
                <span
                  className="font-semibold text-sm md:text-base"
                  style={{ fontFamily: "var(--font-display, 'Space Grotesk')" }}
                >
                  {item.q}
                </span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
              </button>
              {isOpen && (
                <div
                  className="px-5 py-4 text-sm leading-relaxed"
                  style={{
                    backgroundColor: "#fff7ea",
                    color: "#2b1d14",
                    border: "1px solid #d9c9ae",
                    borderTop: 0,
                    borderRadius: "0 0 10px 10px",
                    fontFamily: "var(--font-body, 'DM Sans')",
                  }}
                >
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
