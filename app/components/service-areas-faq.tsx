"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type Faq = {
  q: string;
  a: string;
  dark: boolean;
};

const faqs: Faq[] = [
  {
    q: "Does shipping cost vary by area?",
    a: "Delivery costs are calculated per quote based on your location in Oregon — Eugene, Salem, Portland, Hillsboro, Bend, Beaverton, Medford, Springfield, or Corvallis — and the size of your order. We ship nationwide, and every quote includes the exact current delivery cost before you confirm.",
    dark: true,
  },
  {
    q: "What is the standard delivery timeframe for Corvallis?",
    a: "Orders to Corvallis typically arrive within a few business days of quote confirmation. Because prices are quoted for the current date, we confirm availability and the final delivery window when you submit your quote request.",
    dark: false,
  },
  {
    q: "What is the estimate by area?",
    a: "Each Oregon city we serve — Portland, Eugene, Salem, Hillsboro, Bend, Beaverton, Medford, Springfield, and Corvallis — has its own delivery estimate shown in your quote. Submit the form with your city and we'll return availability and pricing for the current date.",
    dark: true,
  },
  {
    q: "Can I request special handling for graded cards to Eugene?",
    a: "Yes. Graded cards sent to Eugene are packaged in protective rigid sleeves and reinforced boxes at no extra packaging charge. Mention special handling in your quote request and we'll confirm the details with your current-date price.",
    dark: true,
  },
  {
    q: "Are all cards available to all listed cities?",
    a: "We carry almost all cards across a range of graded qualities, but inventory changes daily. Availability for each city is confirmed through your quote request, so you always know exactly what is in stock before ordering.",
    dark: false,
  },
  {
    q: "What is available to all listed cities?",
    a: "Our full catalog — sealed products, singles, and cards in every graded quality tier — is quotable for every Oregon city we serve, plus nationwide delivery. Ask for a quote on any card and we'll respond with current availability and price.",
    dark: true,
  },
];

export default function ServiceAreasFaq() {
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpen((prev) => (prev === i ? null : i));
    if (typeof window !== "undefined") {
      window.location.assign("/contact");
    }
  };

  return (
    <section className="w-full bg-[#fdf3e3] py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          className="text-center font-bold text-[#1c1c1c]"
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "26px", lineHeight: 1.2 }}
        >
          FAQ Accordion
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.q}
                className={
                  faq.dark
                    ? "rounded-[10px] bg-[#2b2118] text-[#fdf3e3]"
                    : "rounded-[10px] border border-[#d8c9ae] bg-[#fdf3e3] text-[#1c1c1c]"
                }
                style={{ borderRadius: "10px" }}
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                >
                  <span
                    className="text-sm font-semibold"
                    style={{ fontFamily: "'Plus Jakarta Sans', 'Space Grotesk', sans-serif" }}
                  >
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
                <div
                  className="overflow-hidden px-4 transition-all duration-200"
                  style={{ maxHeight: isOpen ? 240 : 0 }}
                >
                  <p
                    className={
                      faq.dark
                        ? "pb-4 text-sm leading-relaxed text-[#fdf3e3]/80"
                        : "pb-4 text-sm leading-relaxed text-[#1c1c1c]/80"
                    }
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
