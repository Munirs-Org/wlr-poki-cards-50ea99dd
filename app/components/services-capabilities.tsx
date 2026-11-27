import Link from "next/link";
import {
  GeneratedImage_a53_services__product_grid_1,
  GeneratedImage_a53_services__product_grid_2,
  GeneratedImage_a53_services__product_grid_3,
  GeneratedImage_a53_services__product_grid_4,
} from "../../components/generated-assets";

const capabilities = [
  {
    title: "Graded vs. Raw: What you should know",
    copy: "Compare graded slabs and raw cards to pick the right fit for your collection.",
    Image: GeneratedImage_a53_services__product_grid_1,
  },
  {
    title: "Our Sourcing Process",
    copy: "Select from curated unique cards and card-set favorites.",
    Image: GeneratedImage_a53_services__product_grid_2,
  },
  {
    title: "Our Sourcing Process",
    copy: "We handle condition checks and graded non-mint cards.",
    Image: GeneratedImage_a53_services__product_grid_3,
  },
  {
    title: "Bulk Lot Purchases",
    copy: "Complete your purchase with locked and custom lots.",
    Image: GeneratedImage_a53_services__product_grid_4,
  },
];

export default function ServicesCapabilities() {
  return (
    <section className="w-full bg-[#ffefd2] py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center font-[family-name:var(--font-display)] text-3xl font-bold text-[#2b1d14]">
          Key Capabilities / Comparison Overview
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map(({ title, copy, Image }) => (
            <div key={title + copy} className="flex flex-col">
              <div className="h-36 w-full overflow-hidden rounded-[14px]">
                <Image className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-[#2b1d14]">
                {title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#2b1d14]/80">
                {copy}
              </p>
              <Link
                href="/contact"
                className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#e7434f]"
              >
                Ask for a quote
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
