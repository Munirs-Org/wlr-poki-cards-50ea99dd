import {
  Truck,
  Layers,
  Sparkles,
  Package,
  BadgeCheck,
  Swords,
  ShieldCheck,
  Box,
  Wrench,
  Boxes,
  ShoppingCart,
  PackageOpen,
} from "lucide-react";

type Feature = {
  title: string;
  line: string;
  icon: React.ComponentType<{ className?: string }>;
};

const rowOne: Feature[] = [
  { title: "Nationwide Delivery", line: "Shipping to all areas.", icon: Truck },
  { title: "Graded Selection", line: "Extensive range of graded cards.", icon: Layers },
  { title: "Singles Collection", line: "Searchable database of unique cards.", icon: Sparkles },
  { title: "Booster Packs", line: "Sealed packs from various sets.", icon: Package },
  { title: "Verified Quality", line: "Cards checked for quality and authenticity.", icon: BadgeCheck },
  { title: "Duelist Decks", line: "Curated decks for duelists.", icon: Swords },
];

const rowTwo: Feature[] = [
  { title: "Professional Grading Prep", line: "Professional grading prep.", icon: ShieldCheck },
  { title: "Sealed Product Sourcing", line: "Sealed product of graded sets.", icon: Box },
  { title: "Custom Deck Building", line: "Custom deck building.", icon: Wrench },
  { title: "Bulk Lot Purchases", line: "Staples in stock purchases.", icon: Boxes },
  { title: "Direct Purchases", line: "Easy ordering for non-graded items.", icon: ShoppingCart },
  { title: "Bulk Lot Purchases", line: "Expansive stock to explore.", icon: PackageOpen },
];

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-[#f0dcc0] bg-white p-5 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#ffefd2]">
        <Icon className="h-6 w-6 text-[#e7434f]" />
      </span>
      <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#2b1d14]">
        {feature.title}
      </h3>
      <p className="text-sm leading-snug text-[#2b1d14]/80">{feature.line}</p>
    </div>
  );
}

export default function ServicesWhy() {
  return (
    <section className="w-full bg-[#fff7ea] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mx-auto max-w-3xl text-center font-[family-name:var(--font-display)] text-3xl font-bold leading-tight text-[#2b1d14] sm:text-4xl">
          Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Services
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {rowOne.map((feature) => (
            <FeatureCard key={feature.title + feature.line} feature={feature} />
          ))}
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {rowTwo.map((feature, i) => (
            <FeatureCard
              key={feature.title + feature.line + i}
              feature={feature}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
