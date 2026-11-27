import {
  GeneratedImage_a53_home__product_grid_1,
  GeneratedImage_a53_home__product_grid_2,
  GeneratedImage_a53_home__product_grid_3,
  GeneratedImage_a53_home__product_grid_4,
  GeneratedImage_a53_home__product_grid_5,
  GeneratedImage_a53_home__product_grid_6,
} from "../../components/generated-assets";

type Offering = {
  title: string;
  description: string;
  Image: React.ComponentType<{ className?: string }>;
};

const offerings: Offering[] = [
  {
    title: "Graded Cards",
    description:
      "Professionally graded and slabbed collectible cards for serious collectors.",
    Image: GeneratedImage_a53_home__product_grid_1,
  },
  {
    title: "Booster Packs",
    description:
      "Sealed booster packs from a wide range of Pokemon TCG sets and eras.",
    Image: GeneratedImage_a53_home__product_grid_2,
  },
  {
    title: "Singles Collection",
    description:
      "A carefully curated selection of individual singles to complete any set.",
    Image: GeneratedImage_a53_home__product_grid_3,
  },
  {
    title: "Rare Holographics",
    description:
      "Rare holo and full-art cards, hand-inspected for condition and authenticity.",
    Image: GeneratedImage_a53_home__product_grid_4,
  },
  {
    title: "Duelist Deck Deals",
    description:
      "Ready-to-play decks and bundle deals for duelists of every skill level.",
    Image: GeneratedImage_a53_home__product_grid_5,
  },
  {
    title: "New Arrivals",
    description:
      "The latest cards, packs, and products arriving at Poki Cards each week.",
    Image: GeneratedImage_a53_home__product_grid_6,
  },
];

export default function HomeProductGrid() {
  return (
    <section id="core-offerings" className="w-full bg-[#fff7ea] py-14">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {offerings.map(({ title, description, Image }) => (
            <article
              key={title}
              className="flex flex-col rounded-xl border border-[#f0dcc0] bg-white p-3"
            >
              <div className="h-28 w-full overflow-hidden rounded-md">
                <Image className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-sm font-bold text-[#2b1d14]">
                {title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#2b1d14]/75">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
