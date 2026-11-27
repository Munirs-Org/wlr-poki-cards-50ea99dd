import Link from "next/link";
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
    copy: "Professionally graded and sealed slabs across all eras, with quality levels listed for every card.",
    Image: GeneratedImage_a53_home__product_grid_1,
    alt: "Illustration of graded card slabs",
  },
  {
    title: "Booster Packs",
    copy: "Factory-sealed booster packs from beloved sets, ready to open or add to your collection.",
    Image: GeneratedImage_a53_home__product_grid_2,
    alt: "Illustration of booster packs",
  },
  {
    title: "Singles Collection",
    copy: "A deep catalog of individual cards spanning common to chase, sorted by set and rarity.",
    Image: GeneratedImage_a53_home__product_grid_3,
    alt: "Illustration of fanned single cards",
  },
  {
    title: "Rare Holographics",
    copy: "Rare and shiny holographic cards with careful condition notes for every listing.",
    Image: GeneratedImage_a53_home__product_grid_4,
    alt: "Illustration of a shiny holographic card",
  },
  {
    title: "Duelist Decks",
    copy: "Ready-to-play theme decks for duelist battle nights and casual matches alike.",
    Image: GeneratedImage_a53_home__product_grid_5,
    alt: "Illustration of a theme deck box",
  },
  {
    title: "New Arrivals",
    copy: "Fresh arrivals added weekly — check back often to see the newest cards in stock.",
    Image: GeneratedImage_a53_home__product_grid_6,
    alt: "Illustration of a shopping bag with Pokeball",
  },
];

export default function HomeOfferings() {
  return (
    <section id="offerings" className="w-full bg-[#faf3e8] py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {offerings.map(({ title, copy, Image, alt }) => (
            <Link
              key={title}
              href="/contact"
              className="group flex flex-col rounded-[10px] border border-[#d9c9ae] bg-[#f3e3c8] p-4 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 h-24 w-full overflow-hidden rounded-[8px]">
                <Image
                  className="h-full w-full object-cover"
                  alt={alt}
                />
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-[15px] font-bold leading-snug text-[#1a1a1a]">
                {title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#2b1d14]/80">
                {copy}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
