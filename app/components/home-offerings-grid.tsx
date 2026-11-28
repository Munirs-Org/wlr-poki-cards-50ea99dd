import Link from "next/link";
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
      "Professionally graded and slabbed pokemon cards across every quality tier for serious collectors.",
    Image: GeneratedImage_a53_home__product_grid_1,
  },
  {
    title: "Booster Packs",
    description:
      "Fresh and vintage booster packs from your favorite pokemon eras, ready to open or keep sealed.",
    Image: GeneratedImage_a53_home__product_grid_2,
  },
  {
    title: "Singles Collection",
    description:
      "Handpicked singles covering commons to chase cards, so you can complete any set.",
    Image: GeneratedImage_a53_home__product_grid_3,
  },
  {
    title: "Rare Holographics",
    description:
      "Rare holographic and ultra-rare cards with standout artwork and well-preserved condition.",
    Image: GeneratedImage_a53_home__product_grid_4,
  },
  {
    title: "Duelist Decks",
    description:
      "Structured and competitive theme decks built for duelist play and quick matches.",
    Image: GeneratedImage_a53_home__product_grid_5,
  },
  {
    title: "New Arrivals",
    description:
      "The latest restocks and newest releases added to our catalog — check back often.",
    Image: GeneratedImage_a53_home__product_grid_6,
  },
];

export default function HomeOfferingsGrid() {
  return (
    <section
      id="offerings"
      className="w-full py-14 md:py-16"
      style={{ backgroundColor: "#faf3e8" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {offerings.map(({ title, description, Image }) => (
            <div
              key={title}
              className="flex flex-col rounded-[12px] border p-4"
              style={{
                backgroundColor: "#ffffff",
                borderColor: "#f0dcc0",
              }}
            >
              <div
                className="relative mb-4 h-24 w-full overflow-hidden rounded-[8px]"
                style={{ backgroundColor: "#ffefd2" }}
              >
                <Image className="h-full w-full object-cover" />
              </div>
              <h3
                className="mb-2 font-bold leading-snug"
                style={{
                  color: "#2b1d14",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "16px",
                }}
              >
                {title}
              </h3>
              <p
                className="text-[13px] leading-relaxed"
                style={{ color: "#2b1d14", fontFamily: "'DM Sans', sans-serif" }}
              >
                {description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#e7434f" }}
          >
            Ask about availability
          </Link>
        </div>
      </div>
    </section>
  );
}
