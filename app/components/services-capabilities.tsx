import {
  GeneratedImage_a53_services__product_grid_1,
  GeneratedImage_a53_services__product_grid_2,
  GeneratedImage_a53_services__product_grid_3,
  GeneratedImage_a53_services__product_grid_4,
} from "@/components/generated-assets";

type Capability = {
  title: string;
  description: string;
  Image: React.ComponentType<{ className?: string }>;
};

const capabilities: Capability[] = [
  {
    title: "Graded vs. Raw: What you should know",
    description:
      "Understand the difference between professionally graded slabs and raw cards before you request a quote.",
    Image: GeneratedImage_a53_services__product_grid_1,
  },
  {
    title: "Our Sourcing Process",
    description:
      "Select from curated unique cards and card-set favorites across nearly every type and era.",
    Image: GeneratedImage_a53_services__product_grid_2,
  },
  {
    title: "Our Sourcing Process",
    description:
      "We handle condition checks and graded non-mint cards with care before any card ships.",
    Image: GeneratedImage_a53_services__product_grid_3,
  },
  {
    title: "Bulk Lot Purchases",
    description:
      "Complete your purchase with locked and custom lots built for collectors and duelists.",
    Image: GeneratedImage_a53_services__product_grid_4,
  },
];

export default function ServicesCapabilities() {
  return (
    <section
      id="services__product-grid"
      className="w-full bg-[#f3e2c7] py-14"
      aria-labelledby="services-capabilities-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2
          id="services-capabilities-heading"
          className="text-center text-2xl sm:text-[28px] font-bold leading-[1.2] text-[#1a1a1a]"
          style={{ fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)" }}
        >
          Key Capabilities / Comparison Overview
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map(({ title, description, Image }) => (
            <article
              key={title + description}
              className="flex flex-col rounded-[10px]"
            >
              <div className="h-40 w-full overflow-hidden rounded-[14px]">
                <Image className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-4 text-base font-bold leading-snug text-[#1a1a1a]">
                {title}
              </h3>
              <p className="mt-2 text-sm font-normal leading-[1.5] text-[#1a1a1a]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
