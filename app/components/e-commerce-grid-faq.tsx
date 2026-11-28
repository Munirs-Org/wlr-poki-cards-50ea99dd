"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Package,
  Layers,
  Sparkles,
  Zap,
  Boxes,
  ChevronDown,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Graded Excellence",
    desc: "Expertly graded cards for guaranteed condition and value.",
  },
  {
    icon: Package,
    title: "Unopened Packs",
    desc: "Find rare and vintage packs to chase big hits.",
  },
  {
    icon: Layers,
    title: "Collector Singles",
    desc: "Browse thousands of loose cards from all eras.",
  },
  {
    icon: Sparkles,
    title: "Rare Holographics",
    desc: "Discover stunning holographic and alternative art cards.",
  },
  {
    icon: Sparkles,
    title: "Rare Holographics",
    desc: "Discover stunning holographic and alternative art cards.",
  },
  {
    icon: Zap,
    title: "Ready to Play",
    desc: "Grab competitive and casual duelist decks.",
  },
  {
    icon: Zap,
    title: "Ready to Play",
    desc: "Grab competitive and casual duelist decks.",
  },
  {
    icon: Boxes,
    title: "Curated Sets",
    desc: "Explore custom and themed bundles for new collectors.",
  },
];

const faqs = [
  {
    q: "How do I place an order?",
    a: "Browse our inventory and request a quote on the cards you want. Our team confirms availability and the current price, then completes your order securely.",
  },
  {
    q: "Can I see pictures of specific cards?",
    a: "Yes. When you request a quote, ask for photos of any card and we will send detailed images of the exact item, including the grading label.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept major payment methods confirmed during the quote process. Your quote includes the full total before you commit.",
  },
  {
    q: "How does \u201crequest a quote\u201d work?",
    a: "Prices are listed for reference, but availability and current-date pricing move quickly. Submit the quote form and we reply with confirmed stock and pricing.",
  },
  {
    q: "Do you buy or trade cards?",
    a: "Our focus is selling graded cards, packs, and singles to collectors and duelists. Reach out through the contact form with details and we will let you know what we can do.",
  },
  {
    q: "Do you ship nationwide?",
    a: "Yes. Every order ships fully insured across Oregon and the entire USA, with careful packaging for graded slabs and sealed product.",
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
    <div
      className="rounded-lg border overflow-hidden"
      style={{ backgroundColor: "#2b2118", borderColor: "#3a2d20" }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-white text-sm font-semibold"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        <span>{q}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <p className="px-4 pb-4 text-sm leading-relaxed text-white/75">
          {a}
        </p>
      )}
    </div>
  );
}

export default function ECommerceGridFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="w-full" style={{ backgroundColor: "#fff7ea" }}>
      {/* Structured Feature Grid */}
      <section className="w-full py-16" style={{ backgroundColor: "#fff7ea" }}>
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={`${f.title}-${i}`}
                  className="rounded-[10px] border p-5 flex flex-col items-center text-center"
                  style={{ backgroundColor: "#fff7ea", borderColor: "#1a1410" }}
                >
                  <div
                    className="mb-4 flex h-20 w-full items-center justify-center"
                    aria-hidden="true"
                  >
                    <Icon className="h-14 w-14" style={{ color: "#e2493b" }} strokeWidth={1.5} />
                  </div>
                  <h3
                    className="mb-1 text-lg font-bold"
                    style={{ color: "#1a1410", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {f.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#1a1410" }}>
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full py-16" style={{ backgroundColor: "#ffefd2" }}>
        <div className="mx-auto max-w-6xl px-4">
          <h2
            className="mb-8 text-center text-3xl font-bold"
            style={{ color: "#1a1410", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            E Commerce / Sales FAQ
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              {faqs.slice(0, 3).map((f, i) => (
                <FaqItem
                  key={f.q}
                  q={f.q}
                  a={f.a}
                  open={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              ))}
            </div>
            <div className="flex flex-col gap-3">
              {faqs.slice(3).map((f, i) => (
                <FaqItem
                  key={f.q}
                  q={f.q}
                  a={f.a}
                  open={openIndex === i + 3}
                  onToggle={() => setOpenIndex(openIndex === i + 3 ? null : i + 3)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="w-full py-14" style={{ backgroundColor: "#111315" }}>
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2
              className="mb-2 text-2xl font-bold text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Ready to Build Your Collection?
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-white/70">
              Our team is standing by to help you find the graded cards and
              booster packs you&apos;ve been looking for. Request a quote today
              to get personalized assistance and complete your purchase securely.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="rounded-full px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#e2493b" }}
            >
              Get a Quote
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Browse Inventory
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
