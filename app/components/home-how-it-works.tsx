import Link from "next/link";
import { Search, Star, FileText, CheckCircle } from "lucide-react";
import { GeneratedImage_a53_home__features_1 } from "../../components/generated-assets";

const steps = [
  {
    numeral: "1.",
    title: "Browse Cards",
    copy: "Browse the full catalog of Pokemon cards on this site.",
    icon: Search,
  },
  {
    numeral: "2.",
    title: "Select Favorites",
    copy: "Select a card to add to your list of favorites.",
    icon: Star,
  },
  {
    numeral: "3.",
    title: "Request a Quote",
    copy: "Send us a quote request for availability and today's price.",
    icon: FileText,
  },
  {
    numeral: "4.",
    title: "Confirm Order",
    copy: "Complete your purchase once your quote is confirmed.",
    icon: CheckCircle,
  },
];

export default function HomeHowItWorks() {
  return (
    <section
      className="w-full py-14"
      style={{ backgroundColor: "#ffefd2" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.title} className="flex flex-col">
              <div className="relative flex items-end gap-3">
                <span
                  className="text-5xl font-bold leading-none"
                  style={{
                    color: "#2b1d14",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {step.numeral}
                </span>
                <span
                  className="relative h-14 w-20 shrink-0 overflow-hidden rounded-[10px]"
                  style={{ backgroundColor: "#fff7ea" }}
                >
                  {i === 0 ? (
                    <GeneratedImage_a53_home__features_1 className="h-full w-full object-cover" />
                  ) : (
                    <span
                      className="flex h-full w-full items-center justify-center"
                      style={{ backgroundColor: "#fff7ea" }}
                    >
                      <step.icon
                        className="h-7 w-7"
                        strokeWidth={1.5}
                        style={{ color: "#e7434f" }}
                      />
                    </span>
                  )}
                </span>
              </div>
              <h3
                className="mt-4 text-lg font-bold"
                style={{
                  color: "#2b1d14",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                {step.title}
              </h3>
              <p
                className="mt-1 text-sm leading-relaxed"
                style={{ color: "#2b1d14" }}
              >
                {step.copy}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-[999px] px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#e7434f" }}
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
