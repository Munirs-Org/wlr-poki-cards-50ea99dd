import Link from "next/link";
import {
  GeneratedImage_a53_services__product_grid_1,
  GeneratedImage_a53_services__product_grid_2,
  GeneratedImage_a53_services__product_grid_3,
  GeneratedImage_a53_services__product_grid_4,
} from "../../components/generated-assets";

const capabilities = [
  {
    title: "Graded Singles",
    spec: "PSA-graded slabs with condition noted on every quote.",
    Image: GeneratedImage_a53_services__product_grid_1,
  },
  {
    title: "Sealed Booster Packs",
    spec: "Factory-sealed packs from classic and current sets.",
    Image: GeneratedImage_a53_services__product_grid_2,
  },
  {
    title: "Rare Holographics",
    spec: "Holos and rares across sets, hand-checked for condition.",
    Image: GeneratedImage_a53_services__product_grid_3,
  },
  {
    title: "Duelist Decks",
    spec: "Curated decks ready for collectors and duelists alike.",
    Image: GeneratedImage_a53_services__product_grid_4,
  },
  {
    title: "Trade-In Evaluations",
    spec: "Bring your collection in and get a fair evaluation quote.",
    Image: GeneratedImage_a53_services__product_grid_1,
  },
  {
    title: "Nationwide Shipping",
    spec: "Packed with care and delivered across the country.",
    Image: GeneratedImage_a53_services__product_grid_3,
  },
];

export default function ServicesCapabilities() {
  return (
    <section
      id="services-capabilities"
      data-region="services-capabilities"
      className="w-full"
      style={{ backgroundColor: "#ffefd2" }}
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2
          className="text-center text-2xl font-bold sm:text-3xl"
          style={{ color: "#2b1d14", fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Key Capabilities / Comparison Overview
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ title, spec, Image }) => (
            <div
              key={title}
              className="rounded-xl border bg-white p-3 transition-shadow hover:shadow-md"
              style={{ borderColor: "#f0dcc0", borderRadius: "12px" }}
            >
              <div
                className="h-40 w-full overflow-hidden"
                style={{ borderRadius: "10px" }}
              >
                <Image className="h-full w-full object-cover" />
              </div>
              <h3
                className="mt-3 text-base font-bold"
                style={{ color: "#2b1d14", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {title}
              </h3>
              <p
                className="mt-1 text-sm leading-relaxed"
                style={{ color: "#2b1d14" }}
              >
                {spec}
              </p>
              <Link
                href="/contact"
                className="mt-3 block w-full text-sm font-semibold underline-offset-2 hover:underline"
                style={{ color: "#e7434f" }}
              >
                Ask for a quote →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
