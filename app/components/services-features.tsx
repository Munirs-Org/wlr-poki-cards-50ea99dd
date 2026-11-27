import {
  Truck,
  ShieldCheck,
  Search,
  Package,
  Star,
  Swords,
  BadgeCheck,
  Boxes,
  Layers,
  PackageOpen,
  ShoppingCart,
  Warehouse,
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    desc: "Shipping to all areas.",
  },
  {
    icon: ShieldCheck,
    title: "Graded Selection",
    desc: "Extensive range of graded cards.",
  },
  {
    icon: Search,
    title: "Singles Collection",
    desc: "Searchable database of unique cards.",
  },
  {
    icon: Package,
    title: "Booster Packs",
    desc: "Sealed packs from various sets.",
  },
  {
    icon: Star,
    title: "Verified Quality",
    desc: "Cards checked for quality and authenticity.",
  },
  {
    icon: Swords,
    title: "Duelist Decks",
    desc: "Curated decks for duelists.",
  },
  {
    icon: BadgeCheck,
    title: "Professional Grading Prep",
    desc: "Professional grading prep.",
  },
  {
    icon: Boxes,
    title: "Sealed Product Sourcing",
    desc: "Sealed product of graded sets.",
  },
  {
    icon: Layers,
    title: "Custom Deck Building",
    desc: "Custom deck building.",
  },
  {
    icon: PackageOpen,
    title: "Bulk Lot Purchases",
    desc: "Streamline stock purchases.",
  },
  {
    icon: ShoppingCart,
    title: "Direct Purchases",
    desc: "Easy ordering for non-graded items.",
  },
  {
    icon: Warehouse,
    title: "Bulk Lot Purchases",
    desc: "Expansive stock to explore.",
  },
];

export default function ServicesFeatures() {
  return (
    <section
      className="w-full bg-[#fdf3e3] py-16 px-4 sm:px-6"
      style={{ backgroundColor: "#fdf3e3" }}
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-bold text-[#1a1a1a] text-2xl md:text-[28px] leading-tight max-w-2xl mx-auto">
          Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Services
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title + f.desc}
                className="rounded-[10px] border border-[#1a1a1a] bg-[#fdf3e3] p-4 flex flex-col items-start"
              >
                <Icon
                  className="h-9 w-9 text-[#e63946] mb-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="text-sm font-bold text-[#1a1a1a] leading-snug">
                  {f.title}
                </h3>
                <p className="mt-1 text-[13px] text-[#1a1a1a] leading-snug">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
