"use client";

import Link from "next/link";
import {
  GeneratedImage_a53_e_commerce_sales__content_1,
  GeneratedImage_a53_e_commerce_sales__features_1,
  GeneratedImage_a53_e_commerce_sales__features_2,
  GeneratedImage_a53_e_commerce_sales__features_3,
  GeneratedImage_a53_e_commerce_sales__features_4,
  GeneratedImage_a53_e_commerce_sales__features_5,
  GeneratedImage_a53_e_commerce_sales__features_6,
  GeneratedImage_a53_e_commerce_sales__features_7,
  GeneratedImage_a53_e_commerce_sales__features_8,
} from "../../components/generated-assets";

const bullets: { title: string; text: string }[] = [
  {
    title: "Nationwide Delivery",
    text: "We handle secure shipping across Oregon and the entire USA.",
  },
  {
    title: "Verified Quality",
    text: "Transparent grading standards for every listing.",
  },
  {
    title: "Massive Inventory",
    text: "Rare holographics, modern packs, and sealed decks.",
  },
  {
    title: "Collector Focus",
    text: "Expert knowledge to help you find that perfect card.",
  },
];

const featureCards = [
  {
    title: "Graded Excellence",
    text: "Expertly graded cards for guaranteed condition and value.",
    Image: GeneratedImage_a53_e_commerce_sales__features_1,
  },
  {
    title: "Unopened Packs",
    text: "Find rare and vintage packs to chase big hits.",
    Image: GeneratedImage_a53_e_commerce_sales__features_2,
  },
  {
    title: "Collector Singles",
    text: "Browse thousands of loose cards from all eras.",
    Image: GeneratedImage_a53_e_commerce_sales__features_3,
  },
  {
    title: "Rare Holographics",
    text: "Discover stunning holographic and alternative art cards.",
    Image: GeneratedImage_a53_e_commerce_sales__features_4,
  },
  {
    title: "Rare Holographics",
    text: "Discover stunning holographic and alternative art cards.",
    Image: GeneratedImage_a53_e_commerce_sales__features_5,
  },
  {
    title: "Ready to Play",
    text: "Grab competitive and casual duelist decks.",
    Image: GeneratedImage_a53_e_commerce_sales__features_6,
  },
  {
    title: "Ready to Play",
    text: "Grab competitive and casual duelist decks.",
    Image: GeneratedImage_a53_e_commerce_sales__features_7,
  },
  {
    title: "Curated Sets",
    text: "Explore custom and themed bundles for new collectors.",
    Image: GeneratedImage_a53_e_commerce_sales__features_8,
  },
];

export default function ECommerceWhy() {
  return (
    <section
      id="e-commerce-why"
      className="w-full"
      style={{ backgroundColor: "#fff7ea", color: "#1a1410" }}
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        {/* H2 + intro */}
        <h2 className="text-center font-bold" style={{ fontSize: "28px", lineHeight: 1.2 }}>
          Why Choose Poki Cards for E Commerce / Sales
        </h2>
        <p
          className="mx-auto mt-4 max-w-3xl text-center"
          style={{ fontSize: "15px", lineHeight: 1.6 }}
        >
          Every listing on our store shows a clear price, but securing a card starts with a
          quick quote. Tell us what you&apos;re after and we&apos;ll confirm availability and
          the current-date price, then ship it to you with secure, insured delivery
          nationwide — from Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford,
          Springfield, Corvallis, and beyond.
        </p>

        {/* Two-column: photo left, bullets right */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
          <div
            className="overflow-hidden"
            style={{ borderRadius: "16px", border: "1px solid #f0dcc0" }}
          >
            <GeneratedImage_a53_e_commerce_sales__content_1 className="h-full w-full object-cover" />
          </div>
          <ul className="flex flex-col justify-center gap-4">
            {bullets.map((b) => (
              <li key={b.title} className="flex items-start gap-3">
                <span
                  className="mt-1 inline-block h-3 w-3 flex-none rounded-full"
                  style={{ backgroundColor: "#e7434f" }}
                  aria-hidden
                />
                <p style={{ fontSize: "15px", lineHeight: 1.5 }}>
                  <span className="font-bold">{b.title}</span>
                  <span> – {b.text}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Feature card grid — 4 columns, 2 rows */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featureCards.map(({ title, text, Image }, i) => (
            <div
              key={`${title}-${i}`}
              className="flex flex-col"
              style={{
                backgroundColor: "#ffefd2",
                borderRadius: "10px",
                border: "1px solid #1a1410",
                padding: "16px",
              }}
            >
              <div
                className="overflow-hidden"
                style={{ borderRadius: "16px", height: "150px" }}
              >
                <Image className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-4 font-bold" style={{ fontSize: "17px" }}>
                {title}
              </h3>
              <p className="mt-1" style={{ fontSize: "13px", lineHeight: 1.5 }}>
                {text}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-2.5 font-semibold text-white transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "#e7434f",
              borderRadius: "999px",
              fontSize: "15px",
            }}
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
