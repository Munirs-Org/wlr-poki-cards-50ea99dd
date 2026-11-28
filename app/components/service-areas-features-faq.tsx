"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, MapPin, BadgeCheck, Heart, Compass, Package, Truck, RefreshCw, ShoppingBag } from "lucide-react";
import { GeneratedImage_a53_service_areas__features_1, GeneratedImage_a53_service_areas__features_2_1 } from "../../components/generated-assets";

const featuresPart1 = [
  {
    icon: MapPin,
    title: "Locally Connected Services",
    body: "We deliver nationwide while keeping support close to home for fans across Oregon.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Quality Grading",
    body: "Verified quality and expert grading on every card we list.",
  },
  {
    icon: Heart,
    title: "Tailored Fan Support",
    body: "Diverse inventory and compatibility to suit every kind of collector.",
  },
  {
    icon: Compass,
    title: "Collector Expertise",
    body: "Collector expertise with locked and exclusive card access.",
  },
];

const featuresPart2 = [
  {
    icon: Package,
    title: "Expert Inventory",
    body: "We have a wide, expertly curated inventory of Pokémon cards.",
  },
  {
    icon: Truck,
    title: "Reliable Community Delivery",
    body: "Reliable delivery, delivered with care to every listed community.",
  },
  {
    icon: RefreshCw,
    title: "Refreshed Community Inventory",
    body: "Diverse community drafts and collections in all listings.",
  },
  {
    icon: ShoppingBag,
    title: "Complete Your Purchases",
    body: "Complete your purchases and collector routes with confidence.",
  },
];

const faqs = [
  {
    q: "Does shipping cost vary by area?",
    a: "Yes. Nationwide delivery rates depend on the destination and the size of your order. We confirm the exact cost in your quote before anything is committed.",
  },
  {
    q: "What is the standard delivery timeframe for Corvallis?",
    a: "Standard delivery to Corvallis typically arrives within a few business days of confirmed availability and pricing. Exact timeframes are shared with your quote.",
  },
  {
    q: "What is the estimated delivery time by area?",
    a: "Delivery times vary by city across Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis. We confirm the current timeframe for your area with every quote.",
  },
  {
    q: "Can I request special handling for graded cards to Eugene?",
    a: "Absolutely. Graded and high-value cards receive extra protective packaging, and you can note any special handling requests directly in the quote form.",
  },
  {
    q: "Are all cards available to all listed cities?",
    a: "We deliver nationwide, so every card on the site is available to all listed cities. Availability of specific cards can change day to day, which is why pricing runs through a quote.",
  },
  {
    q: "How do I check current availability and pricing?",
    a: "Prices are listed on the site, but final availability and current-date pricing are confirmed through the quote form. Send us your request and we will respond with today's confirmed details.",
  },
];

const quoteTarget = { target: "service-areas", cartModel: "quote-form" };

export default function ServiceAreasFeaturesFaq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <>
      {/* Why Choose — Part 1 */}
      <section id="serviceareas-features" className="w-full bg-[#fff7ea] py-16 px-4 sm:px-8">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-10 items-center">
          <div className="rounded-xl overflow-hidden bg-[#ffefd2] h-56 md:h-64">
            <GeneratedImage_a53_service_areas__features_1 className="h-full w-full object-cover" />
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-[#2b1d14] leading-tight">
              Why Choose Poki Cards for Service Areas Poki Cards
            </h2>
            <p className="mt-3 text-[15px] text-[#2b1d14]/80 max-w-sm">
              Poki Cards cards are dedicated for local local fans in local area.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {featuresPart1.map((f) => (
                <div key={f.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e7434f]/10 text-[#e7434f]">
                    <f.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#2b1d14]">{f.title}</h3>
                    <p className="mt-1 text-[13px] leading-snug text-[#2b1d14]/75">{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose — Part 2 */}
      <section className="w-full bg-[#ffefd2] py-16 px-4 sm:px-8">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-10 items-center">
          <div className="rounded-xl overflow-hidden bg-[#fff7ea] h-56 md:h-64">
            <GeneratedImage_a53_service_areas__features_2_1 className="h-full w-full object-cover" />
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-[#2b1d14] leading-tight">
              Why Choose Poki Cards for Service Areas Poki Cards
            </h2>
            <p className="mt-3 text-[15px] text-[#2b1d14]/80 max-w-sm">
              Poki Cards brings trusted delivery and community support to Pokémon collectors everywhere.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {featuresPart2.map((f) => (
                <div key={f.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e7434f]/10 text-[#e7434f]">
                    <f.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#2b1d14]">{f.title}</h3>
                    <p className="mt-1 text-[13px] leading-snug text-[#2b1d14]/75">{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="w-full bg-[#fff7ea] py-16 px-4 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-[#2b1d14] text-center">
            FAQ Accordion
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {faqs.map((item, i) => {
              const open = openIndex === i;
              return (
                <div key={item.q} className="w-full">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    aria-expanded={open}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-4 py-3 text-left text-sm font-semibold transition-colors ${
                      open
                        ? "bg-[#2b1d14] text-[#fff7ea]"
                        : "bg-[#2b1d14] text-[#fff7ea]"
                    }`}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open && (
                    <p className="mt-2 rounded-lg border border-[#f0dcc0] bg-white px-4 py-3 text-[13px] leading-relaxed text-[#2b1d14]/80">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* get a quote CTA band */}
      <section className="w-full bg-[#fff7ea] pb-16 px-4 sm:px-8">
        <div className="mx-auto max-w-5xl rounded-xl bg-[#ffefd2] border border-[#f0dcc0] px-6 py-10 md:px-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-[#2b1d14]">
              get a quote
            </h2>
            <p className="mt-2 text-sm text-[#2b1d14]/80">
              Ready for expert card services in your Oregon community? Let us know what you are looking for!
            </p>
          </div>
          <Link
            href="/contact"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.location.assign("/contact");
              }
            }}
            className="inline-flex items-center justify-center rounded-full bg-[#2b1d14] px-8 py-3 text-sm font-semibold text-[#fff7ea] hover:bg-[#1c1410] transition-colors"
          >
            get a quote
          </Link>
        </div>
      </section>
    </>
  );
}
