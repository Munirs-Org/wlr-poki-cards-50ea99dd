import Link from "next/link";
import {
  GeneratedImage_a53_e_commerce_sales__content_1,
  GeneratedImage_a53_e_commerce_sales__features_1,
  GeneratedImage_a53_e_commerce_sales__features_2,
  GeneratedImage_a53_e_commerce_sales__features_3,
  GeneratedImage_a53_e_commerce_sales__features_4,
  GeneratedImage_a53_e_commerce_sales__features_5,
  GeneratedImage_a53_e_commerce_sales__features_6,
  GeneratedImage_a53_e_commerce_sales__features_7,
  GeneratedImage_a53_e_commerce_sales__features_8,
} from "../../components/generated-assets";

const features = [
  {
    title: "Graded Excellence",
    copy: "Expertly graded cards for guaranteed condition and value.",
    Image: GeneratedImage_a53_e_commerce_sales__features_1,
  },
  {
    title: "Unopened Packs",
    copy: "Find rare and vintage packs to chase big hits.",
    Image: GeneratedImage_a53_e_commerce_sales__features_2,
  },
  {
    title: "Collector Singles",
    copy: "Browse thousands of loose cards from all eras.",
    Image: GeneratedImage_a53_e_commerce_sales__features_3,
  },
  {
    title: "Rare Holographics",
    copy: "Discover stunning holographic and alternative art cards.",
    Image: GeneratedImage_a53_e_commerce_sales__features_4,
  },
  {
    title: "Rare Holographics",
    copy: "Discover stunning holographic and alternative art cards.",
    Image: GeneratedImage_a53_e_commerce_sales__features_5,
  },
  {
    title: "Ready to Play",
    copy: "Grab competitive and casual duelist decks.",
    Image: GeneratedImage_a53_e_commerce_sales__features_6,
  },
  {
    title: "Ready to Play",
    copy: "Grab competitive and casual duelist decks.",
    Image: GeneratedImage_a53_e_commerce_sales__features_7,
  },
  {
    title: "Curated Sets",
    copy: "Explore custom and themed bundles for new collectors.",
    Image: GeneratedImage_a53_e_commerce_sales__features_8,
  },
];

export default function ECommerceFeatures() {
  return (
    <section className="w-full bg-[#fff7ea] py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative z-0 isolate overflow-hidden rounded-[16px] border border-[#1a1410]">
          <GeneratedImage_a53_e_commerce_sales__content_1 className="h-full w-full object-cover" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, copy, Image }, i) => (
            <div
              key={`${title}-${i}`}
              className="rounded-[10px] border border-[#1a1410] bg-[#fff7ea] p-4"
            >
              <div className="relative z-0 isolate h-28 w-full overflow-hidden rounded-[12px]">
                <Image className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#1a1410]">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#1a1410]">{copy}</p>
              <Link
                href="/contact"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#e2493b] hover:underline"
              >
                Request a quote &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
