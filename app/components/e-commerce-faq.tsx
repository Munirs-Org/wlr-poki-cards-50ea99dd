"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ_COLUMNS: { question: string; answer: string }[][] = [
  [
    {
      question: "How do I place an order?",
      answer:
        "Everything at Poki Cards is quote-based. Browse our inventory of graded cards, booster packs, and collector singles, then send us a quote request with the cards you're after. We'll confirm availability and today's date price — no direct checkout required.",
    },
    {
      question: "Can I see pictures of specific cards?",
      answer:
        "Absolutely. When you request a quote, mention the card and grading tier you're interested in and we'll send current photos of the exact listing so you can verify condition before committing.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "Once your quote is confirmed we accept the major secure payment options and arrange safe, tracked shipping. Details are included with every quote so you know exactly what to expect before you pay.",
    },
  ],
  [
    {
      question: 'How does "request a quote" work?',
      answer:
        "Prices are listed, but you can't buy directly online. Submit the quote form with the cards you want and we'll reply with availability, the current date price, and shipping options — usually within one business day.",
    },
    {
      question: "Do you buy or trade cards?",
      answer:
        "Yes. If you have singles, sealed packs, or graded cards to sell or trade, request a quote and describe what you have. We'll come back with a fair assessment based on current market pricing.",
    },
    {
      question: "Do you ship nationwide?",
      answer:
        "We deliver across Oregon and the entire USA. Every order ships securely packaged with tracking, and we serve collectors and duelists in Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis.",
    },
  ],
];

function openQuote(target: string) {
  if (typeof window !== "undefined") {
    window.location.assign("/contact");
  }
}

function FaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="rounded-lg overflow-hidden"
      style={{ border: "1px solid #1a1410", borderRadius: "8px" }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left transition-colors"
        style={{
          backgroundColor: open ? "#1a1410" : "transparent",
          color: open ? "#fff7ea" : "#1a1410",
        }}
        onMouseEnter={(e) => {
          if (!open) e.currentTarget.style.backgroundColor = "#ffefd2";
        }}
        onMouseLeave={(e) => {
          if (!open) e.currentTarget.style.backgroundColor = "transparent";
        }}
      >
        <span className="text-sm font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          {question}
        </span>
        <ChevronDown
          size={18}
          strokeWidth={2}
          className="shrink-0 transition-transform duration-200"
          style={{ transform: open ? "rotate(180deg)" : "none" }}
        />
      </button>
      {open && (
        <div
          className="px-4 py-3 text-sm leading-relaxed"
          style={{ backgroundColor: "#fff7ea", color: "#2b1d14", borderTop: "1px solid #1a1410" }}
        >
          {answer}
        </div>
      )}
    </div>
  );
}

export default function ECommerceFaq() {
  return (
    <section className="w-full py-16" style={{ backgroundColor: "#fff7ea" }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2
          className="text-center text-2xl md:text-3xl font-bold mb-10"
          style={{ color: "#1a1410", fontFamily: "'Space Grotesk', sans-serif" }}
        >
          E Commerce / Sales FAQ
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {FAQ_COLUMNS.map((column, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-4">
              {column.map((item) => (
                <FaqItem key={item.question} question={item.question} answer={item.answer} />
              ))}
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm" style={{ color: "#2b1d14" }}>
          Have a card in mind that isn&apos;t listed?{" "}
          <button
            type="button"
            onClick={() => openQuote("e-commerce-faq")}
            className="underline font-semibold hover:opacity-80 transition-opacity"
            style={{ color: "#e2493b" }}
          >
            Request a quote
          </button>{" "}
          and we&apos;ll check availability and today&apos;s price for you.
        </p>
      </div>
    </section>
  );
}
