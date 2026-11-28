import { Search, Star, FileText, PackageCheck } from "lucide-react";
import { GeneratedImage_a53_home__features_1 } from "../../components/generated-assets";

const steps = [
  {
    numeral: "1",
    icon: Search,
    label: "Browse Cards",
    text: "Explore the full range of Pokémon cards available on our store.",
  },
  {
    numeral: "2",
    icon: Star,
    label: "Select Favorites",
    text: "Save the cards you love and shortlist your favorites.",
  },
  {
    numeral: "3",
    icon: FileText,
    label: "Request a Quote",
    text: "Ask us for availability and today's price through our quote form.",
  },
  {
    numeral: "4",
    icon: PackageCheck,
    label: "Confirm Order",
    text: "Approve your quote and we deliver nationwide.",
  },
];

export default function HomeSteps() {
  return (
    <section
      aria-label="How It Works"
      className="w-full"
      style={{ backgroundColor: "#f3e3c8" }}
    >
      <div className="relative mx-auto max-w-6xl px-6 py-14">
        <div className="pointer-events-none absolute left-0 top-1/2 hidden h-24 w-24 -translate-y-1/2 opacity-0 lg:block">
          <GeneratedImage_a53_home__features_1 className="h-full w-full object-cover" />
        </div>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.numeral} className="flex flex-col">
                <div className="flex items-center gap-4">
                  <span
                    className="text-5xl font-bold leading-none"
                    style={{
                      color: "#1a1a1a",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {step.numeral}.
                  </span>
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-full"
                    style={{ backgroundColor: "#ffffff", border: "1px solid #d9c9ae" }}
                  >
                    <Icon
                      size={24}
                      strokeWidth={2}
                      style={{ color: "#e63946" }}
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <h3
                  className="mt-4 text-lg font-bold"
                  style={{
                    color: "#1a1a1a",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {step.label}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "#1a1a1a" }}
                >
                  {step.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
