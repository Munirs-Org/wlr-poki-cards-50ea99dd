import {
  GeneratedImage_a53_services__product_grid_1,
  GeneratedImage_a53_services__product_grid_2,
  GeneratedImage_a53_services__product_grid_3,
  GeneratedImage_a53_services__product_grid_4,
} from "../../components/generated-assets";

const cards = [
  {
    title: "Graded vs. Raw: What you should know",
    description:
      "Compare professionally graded slabs with raw cards to find the right fit for your collection.",
    Image: GeneratedImage_a53_services__product_grid_1,
  },
  {
    title: "Our Sourcing Process",
    description:
      "Select from curated unique cards and card-set favorites across our store.",
    Image: GeneratedImage_a53_services__product_grid_2,
  },
  {
    title: "Our Sourcing Process",
    description:
      "We handle condition checks and graded non-mint cards with verified quality standards.",
    Image: GeneratedImage_a53_services__product_grid_3,
  },
  {
    title: "Bulk Lot Purchases",
    description:
      "Complete your purchase with locked and custom lots built around your collection goals.",
    Image: GeneratedImage_a53_services__product_grid_4,
  },
];

export default function ServicesCapabilities() {
  return (
    <section
      id="services__product-grid-1"
      className="w-full py-14 md:py-16"
      style={{ backgroundColor: "#ffefd2" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <h2
          className="text-center font-bold"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "28px",
            lineHeight: 1.2,
            color: "#2b1d14",
          }}
        >
          Key Capabilities / Comparison Overview
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ title, description, Image }) => (
            <div key={title + description} className="flex flex-col">
              <div
                className="h-36 w-full overflow-hidden"
                style={{
                  borderRadius: "14px",
                  backgroundColor: "#fff7ea",
                  border: "1px solid #f0dcc0",
                }}
              >
                <Image className="h-full w-full object-cover" />
              </div>
              <h3
                className="mt-3 font-bold"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "16px",
                  lineHeight: 1.3,
                  color: "#2b1d14",
                }}
              >
                {title}
              </h3>
              <p
                className="mt-1"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  lineHeight: 1.5,
                  color: "#2b1d14",
                }}
              >
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
