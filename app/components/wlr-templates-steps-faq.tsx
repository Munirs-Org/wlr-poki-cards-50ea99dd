"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Truck,
  BadgeCheck,
  BarChart3,
  UserCheck,
  Search,
  Star,
  MessageSquareQuote,
  PackageCheck,
  ChevronDown,
} from "lucide-react";

const highlights = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    text: "We have the passion needed to deliver our specific cards to collectors nationwide — from Eugene to everywhere in Oregon and beyond.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Quality Grading",
    text: "Verified quality and raw singles with high-quality grading across every card we quote.",
  },
  {
    icon: BarChart3,
    title: "Diverse Inventory",
    text: "Diverse inventory and comparability to serve diverse collectors — from booster packs to rare holographics.",
  },
  {
    icon: UserCheck,
    title: "Collector Expertise",
    text: "Collector expertise with locked and checked experience and collector trust.",
  },
];

const steps = [
  {
    n: "1.",
    icon: Search,
    title: "Browse Cards",
    text: "Browse our graded cards on our site to find the Pokemon cards you love.",
  },
  {
    icon: Star,
    n: "2.",
    title: "Select Favorites",
    text: "Select your favorites — mark the cards you want to ask a quote for.",
  },
  {
    n: "3.",
    icon: MessageSquareQuote,
    title: "Request a Quote",
    text: "Send us a request and receive a quote on availability and current date price.",
  },
  {
    n: "4.",
    icon: PackageCheck,
    title: "Confirm Order",
    text: "Complete your purchase on your confirmed quote.",
  },
];

const faqs = [
  {
    q: "What does graded quality mean?",
    a: "Our cards are checked and verified for condition, ranging from raw singles to professionally graded slabs, so you always know the quality you are quoting.",
  },
  {
    q: "Do you offer nationwide shipping?",
    a: "Yes — Poki Cards delivers nationwide. Once your quote is confirmed, we ship your cards securely to your address.",
  },
  {
    q: "What is your quote process?",
    a: "Browse the store, select your favorite cards, and send a quote request through our form. We respond with availability and the current date price.",
  },
  {
    q: "Can I buy cards directly from the site?",
    a: "Prices are listed, but purchases go through a quote request so we can confirm availability and today's price before you order.",
  },
  {
    q: "Which areas in Oregon do you serve?",
    a: "We serve Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis — and ship nationwide beyond Oregon.",
  },
  {
    q: "Do you carry rare and holo cards?",
    a: "Yes — our inventory spans graded cards, booster packs, singles, rare holographics, and duelist decks for fans, collectors, and duelists.",
  },
];

const FaqItem = ({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) => (
  <div
    className="rounded-[10px] overflow-hidden"
    style={{
      backgroundColor: open ? "#2b2118" : "#2b2118",
      border: "1.5px solid #2b2118",
    }}
  >
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left"
    >
      <span className="text-[15px] font-semibold" style={{ color: "#fdf6ec" }}>
        {q}
      </span>
      <ChevronDown
        size={18}
        className="shrink-0 transition-transform duration-200"
        style={{ color: "#fdf6ec", transform: open ? "rotate(180deg)" : "none" }}
      />
    </button>
    {open && (
      <div
        className="px-5 pb-4 text-[14px] leading-relaxed"
        style={{ color: "#e9cfa3" }}
      >
        {a}
      </div>
    )}
  </div>
);

export default function WlrTemplatesStepsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#fdf6ec", color: "#2b2118" }}
    >
      <div
        className="w-full px-6 md:px-10 py-14 md:py-16"
        style={{ maxWidth: "1120px", margin: "0 auto" }}
      >
        {/* Why Choose — left intro, right 2x2 icon grid */}
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] items-start">
          <div>
            <h2
              className="text-[26px] font-bold leading-[1.2]"
              style={{ color: "#2b2118" }}
            >
              Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Oregon
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed" style={{ color: "#4a3a2c" }}>
              We offer a different experience for Pokemon collectors in Oregon —
              verified grading, diverse inventory, and nationwide delivery on
              every card we quote.
            </p>
          </div>
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-3.5">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: "#e7434f", color: "#fdf6ec" }}
                >
                  <Icon size={20} strokeWidth={2} />
                </span>
                <div>
                  <h3 className="text-[15px] font-bold" style={{ color: "#2b2118" }}>
                    {title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed" style={{ color: "#4a3a2c" }}>
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How to Order steps band */}
        <div
          className="mt-14 rounded-[14px] w-full px-6 md:px-10 py-10"
          style={{ backgroundColor: "#e9cfa3" }}
        >
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ n, icon: Icon, title, text }) => (
              <div key={title} className="flex flex-col">
                <div className="flex items-center gap-3">
                  <span
                    className="text-[40px] font-bold leading-none"
                    style={{ color: "#2b2118" }}
                  >
                    {n}
                  </span>
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-[10px]"
                    style={{ backgroundColor: "#fdf6ec", color: "#e7434f", border: "1.5px solid #2b2118" }}
                  >
                    <Icon size={22} strokeWidth={2} />
                  </span>
                </div>
                <h3 className="mt-3 text-[16px] font-bold" style={{ color: "#2b2118" }}>
                  {title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: "#4a3a2c" }}>
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Local FAQ accordion */}
        <h2
          className="mt-14 text-center text-[26px] font-bold"
          style={{ color: "#2b2118" }}
        >
          Local FAQ Section
        </h2>
        <div className="mt-7 grid gap-3 md:grid-cols-2">
          {faqs.map((f, i) => (
            <FaqItem
              key={f.q}
              q={f.q}
              a={f.a}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        {/* get a quote band */}
        <div
          className="mt-14 rounded-[14px] px-6 py-10 text-center"
          style={{ backgroundColor: "#2b2118" }}
        >
          <h2 className="text-[26px] font-bold" style={{ color: "#fdf6ec" }}>
            get a quote
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed" style={{ color: "#e9cfa3" }}>
            Ready to find your next great card?
            <br />
            Let us know what you&apos;re looking for!
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-full px-8 py-3 text-[15px] font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#e7434f", color: "#fdf6ec", borderRadius: "999px" }}
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
