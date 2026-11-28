import {
  Search,
  Star,
  ClipboardList,
  BadgeCheck,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    num: "1.",
    icon: Search,
    title: "Browse Cards",
    desc: "Explore our full range of graded cards, booster packs, and singles on the Poki Cards site.",
  },
  {
    num: "2.",
    icon: Star,
    title: "Select Favorites",
    desc: "Pick out the cards that catch your eye and note them as your favorites.",
  },
  {
    num: "3.",
    icon: ClipboardList,
    title: "Request a Quote",
    desc: "Send us your selections and request a quote on availability and today's price.",
  },
  {
    num: "4.",
    icon: BadgeCheck,
    title: "Confirm Order",
    desc: "Review your quote, confirm the details, and complete your purchase.",
  },
];

export default function WlrServiceAreasSteps() {
  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#e9cfa3" }}
      aria-labelledby="how-to-order-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
        <h2
          id="how-to-order-heading"
          className="mb-10 text-2xl font-bold md:mb-12 md:text-3xl"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            color: "#2b1d14",
          }}
        >
          How to Order
        </h2>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="flex flex-col">
                <div className="flex items-center gap-3">
                  <span
                    className="text-6xl font-bold leading-none md:text-7xl"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      color: "#2b1d14",
                    }}
                  >
                    {step.num}
                  </span>
                  <Icon
                    className="h-9 w-9"
                    strokeWidth={1.75}
                    style={{ color: "#e7434f" }}
                    aria-hidden="true"
                  />
                </div>
                <h3
                  className="mt-4 text-lg font-bold"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: "#2b1d14",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "#2b1d14", opacity: 0.8 }}
                >
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90"
            style={{
              backgroundColor: "#2b1d14",
              borderRadius: "8px",
            }}
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
