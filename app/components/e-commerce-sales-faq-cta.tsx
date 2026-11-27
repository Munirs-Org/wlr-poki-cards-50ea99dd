"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How do I place an order?",
    a: "Every purchase at Poki Cards goes through our quote form. Browse the inventory, note the cards you're interested in, then submit a quote request with your details. Our team confirms availability and the current date price, and once you approve the quote we arrange secure nationwide delivery.",
    dark: true,
  },
  {
    q: "How does \"request a quote\" work?",
    a: "Prices are listed for reference, but availability and market pricing change daily. Submit the quote form with the cards you want, and we'll reply with confirmation that they're in stock, the current price for today's date, and shipping options to your address anywhere in the USA.",
    dark: true,
  },
  {
    q: "Can I see pictures of specific cards?",
    a: "Yes. When you request a quote, ask for photos of any card you're considering. We're happy to share current images of the exact copy in stock — front and back — including grading labels and condition details for graded cards, so you know precisely what you'll receive.",
    dark: false,
  },
  {
    q: "Do you buy or trade cards?",
    a: "We focus on selling, but we're always interested in quality collections. If you have graded cards, sealed product, or rare singles to sell or trade, send us a message through the contact form with a list and photos, and we'll get back to you with an offer.",
    dark: true,
  },
  {
    q: "What payment methods do you accept?",
    a: "Once your quote is confirmed, we accept major credit and debit cards as well as common online payment options. Full payment details are provided with your quote, and every order is processed securely before we ship nationwide.",
    dark: false,
  },
  {
    q: "Do you buy or trade cards?",
    a: "Collections, graded cards, and sealed product — we'll evaluate them all. Reach out through the contact form with what you have, and our team will respond with a fair offer or trade options for cards from our inventory.",
    dark: false,
  },
];

export default function ECommerceSalesFaqCta() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <section className="w-full" style={{ backgroundColor: "#fff7ea" }}>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
          <h2
            className="text-center font-bold"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              color: "#1a1410",
              fontSize: "24px",
              lineHeight: 1.2,
            }}
          >
            E Commerce / Sales FAQ
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={i}
                  className="rounded-lg"
                  style={{
                    backgroundColor: item.dark ? "#2b2118" : "#ffefd2",
                    border: "1px solid #1a1410",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 rounded-lg px-4 py-3 text-left"
                  >
                    <span
                      className="text-sm font-bold"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        color: item.dark ? "#fff7ea" : "#1a1410",
                      }}
                    >
                      {item.q}
                    </span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 transition-transform duration-200"
                      style={{
                        color: item.dark ? "#fff7ea" : "#1a1410",
                        transform: isOpen ? "rotate(180deg)" : "none",
                      }}
                      strokeWidth={2}
                    />
                  </button>
                  {isOpen && (
                    <p
                      className="px-4 pb-4 text-sm"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        color: item.dark ? "#fff7ea" : "#1a1410",
                        lineHeight: 1.5,
                      }}
                    >
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full" style={{ backgroundColor: "#1a1410" }}>
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="md:max-w-xl">
            <h2
              className="font-bold"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                color: "#ffffff",
                fontSize: "28px",
                lineHeight: 1.2,
              }}
            >
              Ready to Build Your Collection?
            </h2>
            <p
              className="mt-3 text-sm"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "#e8ddd0",
                lineHeight: 1.5,
              }}
            >
              Our team is standing by to help you find the graded cards and
              booster packs you&apos;ve been looking for. Request a quote today
              to get personalized assistance and complete your purchase securely.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-full px-6 py-3 text-center text-sm font-semibold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "#e2493b",
                color: "#ffffff",
                borderRadius: "999px",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              Get a Quote
            </Link>
            <Link
              href="/contact"
              className="rounded-full px-6 py-3 text-center text-sm font-semibold transition-colors hover:bg-white/10"
              style={{
                border: "1px solid #ffffff",
                color: "#ffffff",
                borderRadius: "999px",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              Browse Inventory
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
