import {
  BadgeCheck,
  Package,
  Layers,
  Sparkles,
  Swords,
  ShoppingBag,
} from "lucide-react";

const items = [
  {
    icon: BadgeCheck,
    title: "Graded Cards",
    description:
      "Professionally graded slabs from PSA, BGS, and CGC — authenticated quality for serious collectors.",
  },
  {
    icon: Package,
    title: "Booster Packs",
    description:
      "Sealed booster packs from current and classic sets, perfect for ripping or long-term sealed play.",
  },
  {
    icon: Layers,
    title: "Singles Collection",
    description:
      "A broad catalog of individual singles across every era — chase the exact card your deck needs.",
  },
  {
    icon: Sparkles,
    title: "Rare Holographics",
    description:
      "Rare holos and full-art pulls, carefully inspected for condition and stored with collector care.",
  },
  {
    icon: Swords,
    title: "Duelist Decks",
    description:
      "Ready-to-play theme and competitive decks for duelists of every skill level and format.",
  },
  {
    icon: ShoppingBag,
    title: "New Arrivals",
    description:
      "The freshest restocks and newly released sets, added to the store as soon as they land.",
  },
];

export default function WlrServiceAreasGrid() {
  return (
    <section className="w-full bg-[#f5ead8] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col rounded-[10px] border-[1.5px] border-[#2b2118] bg-[#fdf6ec] p-5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-[10px] border-[1.5px] border-[#2b2118] bg-[#d92b2b] text-[#fdf6ec]">
                  <Icon className="h-7 w-7" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display,inherit)] text-lg font-bold leading-tight text-[#2b2118]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2b2118]/80">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
