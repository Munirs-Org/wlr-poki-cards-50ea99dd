import Link from "next/link";
import {
  GeneratedImage_a53_home__product_grid_1,
  GeneratedImage_a53_home__product_grid_2,
  GeneratedImage_a53_home__product_grid_3,
  GeneratedImage_a53_home__product_grid_4,
  GeneratedImage_a53_home__product_grid_5,
  GeneratedImage_a53_home__product_grid_6,
} from "@/components/generated-assets";

const offerings = [
  {
    title: "Graded Cards",
    spec: "Professionally graded and sealed collector cards.",
    Image: GeneratedImage_a53_home__product_grid_1,
  },
  {
    title: "Booster Packs",
    spec: "Every booster pack you need, ready to open.",
    Image: GeneratedImage_a53_home__product_grid_2,
  },
  {
    title: "Singles Collection",
    spec: "Curated singles and rare comparisons for your decks.",
    Image: GeneratedImage_a53_home__product_grid_3,
  },
  {
    title: "Rare Holographics",
    spec: "Rare and shiny cards with holo printing.",
    Image: GeneratedImage_a53_home__product_grid_4,
  },
  {
    title: "Duelist Packs",
    spec: "Ready-to-play decks for every duelist.",
    Image: GeneratedImage_a53_home__product_grid_5,
  },
  {
    title: "New Arrivals",
    spec: "Fresh holographic sealed items, added weekly.",
    Image: GeneratedImage_a53_home__product_grid_6,
  },
];

export default function HomeOfferings() {
  return (
    <section
      id="home-offerings"
      data-region="home-offerings"
      className="w-full"
      style={{ backgroundColor: "#faf3e8" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {offerings.map(({ title, spec, Image }) => (
            <Link
              key={title}
              href="/services"
              className="group block rounded-lg border p-3 transition-colors hover:bg-white"
              style={{ borderColor: "#d9c9ae", backgroundColor: "#f3e3c8" }}
            >
              <div
                className="h-24 w-full overflow-hidden rounded-md"
                style={{ backgroundColor: "#fff7ea" }}
              >
                <Image className="h-full w-full object-cover" />
              </div>
              <h3
                className="mt-3 font-bold"
                style={{ color: "#1a1a1a", fontFamily: "var(--font-display, Space Grotesk)" }}
              >
                {title}
              </h3>
              <p
                className="mt-1 text-sm leading-snug"
                style={{ color: "#1a1a1a" }}
              >
                {spec}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
