"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";

type Faq = { q: string; a: string; dark?: boolean };

const faqs: Faq[] = [
  {
    q: "How do I place an order?",
    a: "Browse our inventory of graded cards, booster packs, and collector singles, then submit a quote request through our form. Once we confirm availability and the current date price, we finalize your order and ship it securely nationwide.",
    dark: true,
  },
  {
    q: "Can I see pictures of specific cards?",
    a: "Yes. When you request a quote, mention the specific cards you are interested in and we will send current photos of the exact listings, including any grading labels and condition details.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major payment methods once your quote is confirmed. Details and payment instructions are provided with every confirmed quote so your purchase stays secure.",
  },
  {
    q: 'How does "request a quote" work?',
    a: "Prices are listed, but every card sells by quote. Submit the form with the cards you want, and we reply with availability and the current dated price before anything is charged.",
    dark: true,
  },
  {
    q: "Do you buy or trade cards?",
    a: "Our focus is selling graded cards, packs, and singles to fans, collectors, and duelists. If you have cards you would like to move, mention them in a quote request and our team will follow up.",
  },
  {
    q: "Do you buy or trade cards?",
    a: "We specialize in sales — rare holographics, graded excellence, and curated sets delivered nationwide. For trade or purchase inquiries, include the details in your quote request and we will respond promptly.",
  },
];

export default function ECommerceSalesFaqCta() {
  const [open, setOpen] = useState<string | null>(faqs[0].q);

  return (
    <>
      <section className="w-full bg-[#fff7ea] py-16">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-2xl md:text-3xl font-bold text-[#1a1410]">
            E Commerce / Sales FAQ
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-x-6">
            {faqs.map((faq) => {
              const isOpen = open === faq.q;
              const dark = faq.dark;
              return (
                <div
                  key={faq.q}
                  className="rounded-lg overflow-hidden border border-[#1a1410]"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : faq.q)}
                    aria-expanded={isOpen}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-bold transition-colors ${
                      dark
                        ? "bg-[#2b1d14] text-[#fff7ea]"
                        : "bg-[#ffefd2] text-[#1a1410]"
                    }`}
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="bg-[#ffefd2] px-4 py-3 text-sm leading-relaxed text-[#1a1410]/80">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#2b1d14] py-14">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#fff7ea]">
                Ready to Build Your Collection?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#fff7ea]/80">
                Our team is standing by to help you find the graded cards and
                booster packs you&apos;ve been looking for. Request a quote
                today to get personalized assistance and complete your purchase
                securely.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#e2493b] px-8 py-3 text-sm font-bold text-[#fff7ea] transition-opacity hover:opacity-90"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
