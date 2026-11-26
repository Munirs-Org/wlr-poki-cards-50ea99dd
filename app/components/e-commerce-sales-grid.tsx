import {
  GeneratedImage_a53_e_commerce_sales__features_1,
  GeneratedImage_a53_e_commerce_sales__features_2,
  GeneratedImage_a53_e_commerce_sales__features_3,
} from "@/components/generated-assets";

type Item = {
  title: string;
  description: string;
  Art: () => React.ReactElement;
};

const items: Item[] = [
  {
    title: "Graded Excellence",
    description: "Expertly graded cards for guaranteed condition and value.",
    Art: GeneratedImage_a53_e_commerce_sales__features_1,
  },
  {
    title: "Unopened Packs",
    description: "Find rare and vintage packs to chase big hits.",
    Art: GeneratedImage_a53_e_commerce_sales__features_2,
  },
  {
    title: "Collector Singles",
    description: "Browse thousands of loose cards from all eras.",
    Art: GeneratedImage_a53_e_commerce_sales__features_3,
  },
  {
    title: "Rare Holographics",
    description: "Discover stunning holographic and alternative art cards.",
    Art: GeneratedImage_a53_e_commerce_sales__features_1,
  },
  {
    title: "Rare Holographics",
    description: "Discover stunning holographic and alternative art cards.",
    Art: GeneratedImage_a53_e_commerce_sales__features_2,
  },
  {
    title: "Ready to Play",
    description: "Grab competitive and casual duelist decks.",
    Art: GeneratedImage_a53_e_commerce_sales__features_3,
  },
  {
    title: "Ready to Play",
    description: "Grab competitive and casual duelist decks.",
    Art: GeneratedImage_a53_e_commerce_sales__features_1,
  },
  {
    title: "Curated Sets",
    description: "Explore custom and themed bundles for new collectors.",
    Art: GeneratedImage_a53_e_commerce_sales__features_2,
  },
];

export default function ECommerceSalesGrid() {
  return (
    <section
      id="e-commerce-sales__features-1"
      aria-label="Structured Feature Grid"
      className="w-full bg-[#fff7ea] py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Art = item.Art;
            return (
              <div
                key={item.title + item.description}
                className="rounded-[10px] border border-[#1a1410] bg-[#fff7ea] p-4"
              >
                <div className="mb-3 h-24 overflow-hidden rounded-[10px]">
                  <Art />
                </div>
                <h2 className="font-bold text-[#1a1410]">{item.title}</h2>
                <p className="mt-1 text-[14px] leading-[1.5] text-[#1a1410]/80">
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
