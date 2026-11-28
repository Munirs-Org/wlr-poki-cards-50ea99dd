import Link from "next/link";
import { Layers, Sparkles, Package, Star, Swords, Truck } from "lucide-react";
import {
  GeneratedImage_a53_services__product_grid_1,
  GeneratedImage_a53_services__product_grid_2,
  GeneratedImage_a53_services__product_grid_3,
  GeneratedImage_a53_services__product_grid_4,
} from "../../components/generated-assets";

type Capability = {
  title: string;
  description: string;
  image?: React.ReactNode;
  icon?: React.ReactNode;
};

const capabilities: Capability[] = [
  {
    title: "Graded Cards",
    description:
      "Professionally graded slabs across every era, from vintage favorites to modern releases, all condition-checked before listing.",
    image: <GeneratedImage_a53_services__product_grid_1 className="h-full w-full object-cover" />,
  },
  {
    title: "Booster Packs",
    description:
      "Sealed booster packs from current and classic sets, sourced and stored with care so every pack arrives factory fresh.",
    image: <GeneratedImage_a53_services__product_grid_2 className="h-full w-full object-cover" />,
  },
  {
    title: "Singles Collection",
    description:
      "A searchable range of individual cards spanning common picks to chase rares, so you can complete any set gap.",
    image: <GeneratedImage_a53_services__product_grid_3 className="h-full w-full object-cover" />,
  },
  {
    title: "Rare Holographics",
    description:
      "Holo, reverse holo, and full-art pulls hand-selected for collectors who want standout pieces for their binder.",
    image: <GeneratedImage_a53_services__product_grid_4 className="h-full w-full object-cover" />,
  },
  {
    title: "Duelist Decks",
    description:
      "Curated, battle-ready decks built for duelists of every level, from casual kitchen-table play to local tournaments.",
    icon: <Swords className="h-8 w-8" strokeWidth={1.5} />,
  },
  {
    title: "New Arrivals",
    description:
      "Fresh stock lands weekly across every category — request a quote and we will confirm availability and current pricing.",
    icon: <Sparkles className="h-8 w-8" strokeWidth={1.5} />,
  },
];

export default function ServicesCapabilities() {
  return (
    <section className="w-full bg-[#f3e2c7] py-16 px-4">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-[family-name:var(--font-display)] text-3xl font-bold text-[#1a1a1a] md:text-4xl">
          Key Capabilities / Comparison Overview
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap) => (
            <article
              key={cap.title}
              className="overflow-hidden rounded-[10px] border border-[#1a1a1a] bg-white shadow-sm"
            >
              <div className="h-40 w-full overflow-hidden bg-[#ffefd2]">
                {cap.image ??
                  (cap.icon ? (
                    <div className="flex h-full w-full items-center justify-center bg-[#ffefd2] text-[#e7434f]">
                      {cap.icon}
                    </div>
                  ) : null)}
              </div>
              <div className="p-4">
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#1a1a1a]">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2b1d14]/80">
                  {cap.description}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#2b2320] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1a1a1a]"
          >
            <Package className="h-4 w-4" />
            Ask about availability
            <Truck className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
