import {
  Truck,
  Layers,
  Search,
  Package,
  Star,
  Swords,
  ShieldCheck,
  Box,
  Wand2,
  Boxes,
  ShoppingBag,
  Warehouse,
} from "lucide-react";

const features = [
  {
    title: "Nationwide Delivery",
    desc: "Shipping to all areas.",
    Icon: Truck,
  },
  {
    title: "Graded Selection",
    desc: "Extensive range of graded cards.",
    Icon: Layers,
  },
  {
    title: "Singles Collection",
    desc: "Searchable database of unique cards.",
    Icon: Search,
  },
  {
    title: "Booster Packs",
    desc: "Sealed packs from various sets.",
    Icon: Package,
  },
  {
    title: "Verified Quality",
    desc: "Cards checked for quality and authenticity.",
    Icon: Star,
  },
  {
    title: "Duelist Decks",
    desc: "Curated decks for duelists.",
    Icon: Swords,
  },
  {
    title: "Professional Grading Prep",
    desc: "Professional grading preps.",
    Icon: ShieldCheck,
  },
  {
    title: "Sealed Product Sourcing",
    desc: "Sealed product of graded sets.",
    Icon: Box,
  },
  {
    title: "Custom Deck Building",
    desc: "Custom cards: deck building.",
    Icon: Wand2,
  },
  {
    title: "Bulk Lot Purchases",
    desc: "Streamline stock purchases.",
    Icon: Boxes,
  },
  {
    title: "Direct Purchases",
    desc: "Easy ordering for non-graded items.",
    Icon: ShoppingBag,
  },
  {
    title: "Bulk Lot Purchases",
    desc: "Expansive stock to explore.",
    Icon: Warehouse,
  },
];

export default function ServicesFeatures() {
  return (
    <section
      className="w-full bg-[#fdf3e3] py-14 px-4 sm:px-6"
      aria-labelledby="services-features-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="services-features-heading"
          className="text-center font-bold text-[#1a1a1a] text-[26px] sm:text-[28px] leading-[1.2] mb-8"
        >
          Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {features.map((f) => (
            <div
              key={f.title + f.desc}
              className="rounded-[10px] border border-[#1a1a1a] bg-[#fdf3e3] p-4 flex flex-col items-center text-center"
            >
              <f.Icon
                className="w-9 h-9 text-[#e63946] mb-3"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h3 className="font-bold text-[14px] leading-snug text-[#1a1a1a] mb-1.5">
                {f.title}
              </h3>
              <p className="text-[12.5px] leading-snug text-[#1a1a1a]">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
