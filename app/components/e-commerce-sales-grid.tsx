import {
  GeneratedImage_a53_e_commerce_sales__features_1,
  GeneratedImage_a53_e_commerce_sales__features_2,
  GeneratedImage_a53_e_commerce_sales__features_3,
} from "@/components/generated-assets";

const cards = [
  {
    title: "Graded Excellence",
    desc: "Expertly graded cards for guaranteed condition and value.",
    Image: GeneratedImage_a53_e_commerce_sales__features_1,
  },
  {
    title: "Unopened Packs",
    desc: "Find rare and vintage packs to chase big hits.",
    Image: GeneratedImage_a53_e_commerce_sales__features_2,
  },
  {
    title: "Collector Singles",
    desc: "Browse thousands of loose cards from all eras.",
    Image: GeneratedImage_a53_e_commerce_sales__features_3,
  },
  {
    title: "Rare Holographics",
    desc: "Discover stunning holographic and alternative art cards.",
    Image: GeneratedImage_a53_e_commerce_sales__features_1,
  },
  {
    title: "Holo Rarities",
    desc: "Chase shimmering rare pulls and prized collector gems.",
    Image: GeneratedImage_a53_e_commerce_sales__features_2,
  },
  {
    title: "Ready to Play",
    desc: "Grab competitive and casual duelist decks.",
    Image: GeneratedImage_a53_e_commerce_sales__features_3,
  },
  {
    title: "Deck Boxes",
    desc: "Protect your favorites with sturdy, themed deck storage.",
    Image: GeneratedImage_a53_e_commerce_sales__features_1,
  },
  {
    title: "Curated Sets",
    desc: "Explore custom and themed bundles for new collectors.",
    Image: GeneratedImage_a53_e_commerce_sales__features_2,
  },
];

export default function ECommerceSalesGrid() {
  return (
    <section
      className="w-full bg-[#fff7ea] py-14 px-4"
      aria-label="E Commerce / Sales offerings"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map(({ title, desc, Image }) => (
            <div
              key={title}
              className="rounded-[10px] border border-[#1a1410] bg-[#fff7ea] p-4 flex flex-col"
            >
              <div className="h-32 w-full rounded-[10px] overflow-hidden mb-4">
                <Image className="h-full w-full object-cover" />
              </div>
              <h2 className="font-bold text-[#1a1410] text-lg leading-tight">
                {title}
              </h2>
              <p className="mt-1 text-sm text-[#1a1410] leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
