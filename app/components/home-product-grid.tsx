import {
  GeneratedImage_a53_home__product_grid_1,
  GeneratedImage_a53_home__product_grid_2,
  GeneratedImage_a53_home__product_grid_3,
  GeneratedImage_a53_home__product_grid_4,
  GeneratedImage_a53_home__product_grid_5,
  GeneratedImage_a53_home__product_grid_6,
} from "../../components/generated-assets";

const offerings = [
  {
    title: "Graded Cards",
    description:
      "Playful, rare and freshly graded pokemon cards across every grading quality.",
    Image: GeneratedImage_a53_home__product_grid_1,
  },
  {
    title: "Booster Packs",
    description:
      "Plenty of sealed booster packs — every set and era on our store shelves.",
    Image: GeneratedImage_a53_home__product_grid_2,
  },
  {
    title: "Singles Collection",
    description:
      "Collected solution and comparisons of pokemon singles for collectors.",
    Image: GeneratedImage_a53_home__product_grid_3,
  },
  {
    title: "Rare Holographics",
    description:
      "Rare and shiny holographic pokemon cards, kept with the utmost care.",
    Image: GeneratedImage_a53_home__product_grid_4,
  },
  {
    title: "Duelist Decks",
    description:
      "Conscientious and loadout-ready theme decks and duelist decks.",
    Image: GeneratedImage_a53_home__product_grid_5,
  },
  {
    title: "New Arrivals",
    description:
      "New rare cards, holographic originals and store arrivals every week.",
    Image: GeneratedImage_a53_home__product_grid_6,
  },
];

export default function HomeProductGrid() {
  return (
    <section
      id="core-offerings"
      className="w-full bg-[#faf3e8] py-10 md:py-12"
      aria-labelledby="core-offerings-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2
          id="core-offerings-heading"
          className="text-center font-bold text-[#1a1a1a] text-2xl md:text-[26px] leading-[1.2] mb-8"
          style={{ fontFamily: "'Space Grotesk', 'DM Sans', sans-serif" }}
        >
          Core Offerings
        </h2>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-6 md:gap-3">
          {offerings.map(({ title, description, Image }) => (
            <article
              key={title}
              className="flex flex-col rounded-[10px] border border-[#d9c9ae] bg-[#fff7ea] p-3"
            >
              <div className="relative mb-3 h-24 w-full overflow-hidden rounded-[8px] bg-[#ffefd2]">
                <Image className="h-full w-full object-cover" />
              </div>
              <h3 className="font-bold text-[#1a1a1a] text-sm leading-snug mb-1">
                {title}
              </h3>
              <p className="text-xs text-[#2b1d14] leading-[1.5]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
