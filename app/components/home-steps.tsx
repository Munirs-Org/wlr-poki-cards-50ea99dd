import { Search, Star, ClipboardCheck, PackageCheck } from "lucide-react";

const steps = [
  {
    numeral: "1.",
    icon: Search,
    title: "Browse Cards",
    desc: "Explore our full range of Pokémon cards across every category on this site.",
  },
  {
    numeral: "2.",
    icon: Star,
    title: "Select Favorites",
    desc: "Pick the cards you want and add them to your favorites list.",
  },
  {
    numeral: "3.",
    icon: ClipboardCheck,
    title: "Request a Quote",
    desc: "Send us a quote request to confirm availability and current pricing.",
  },
  {
    numeral: "4.",
    icon: PackageCheck,
    title: "Confirm Order",
    desc: "Finalize your purchase once your quote is confirmed.",
  },
];

export default function HomeSteps() {
  return (
    <section className="w-full bg-[#f3e3c8] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.numeral} className="flex flex-col">
                <div className="flex items-center gap-4">
                  <span className="font-bold text-[#1a1a1a] leading-none text-6xl">
                    {step.numeral}
                  </span>
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-white border border-[#d9c9ae]">
                    <Icon
                      className="h-8 w-8 text-[#e63946]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#3d332a]">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
