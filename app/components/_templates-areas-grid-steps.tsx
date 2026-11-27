import Link from "next/link";
import {
  LayoutGrid,
  Star,
  CheckCircle2,
} from "lucide-react";
import {
  GeneratedImage_a53_service_area_master_template_10_pages__hero_1,
} from "@/components/generated-assets";

const ProductImage =
  GeneratedImage_a53_service_area_master_template_10_pages__hero_1;
const StepsImage =
  GeneratedImage_a53_service_area_master_template_10_pages__hero_1;

const products = [
  {
    title: "Graded Cards",
    description:
      "Professionally graded and slabbed Pokemon cards with verified quality and condition.",
    Image: ProductImage,
  },
  {
    title: "Booster Packs",
    description:
      "Sealed and freshly stocked booster packs from across every recent Pokemon era.",
    Image: ProductImage,
  },
  {
    title: "Singles Collection",
    description:
      "A curated, ever-growing collection of individual Pokemon card singles.",
    Image: ProductImage,
  },
  {
    title: "Rare Holographics",
    description:
      "Rare holographic and multilayer foil cards for serious collectors.",
    Image: ProductImage,
  },
  {
    title: "Duelist Decks",
    description:
      "Ready-to-play duelist decks and collector's deck sets for matches and display.",
    Image: ProductImage,
  },
  {
    title: "New Arrivals",
    description:
      "The newest holographic arrivals and restocks added to our Oregon store.",
    Image: ProductImage,
  },
];

const steps = [
  {
    numeral: "1",
    title: "Browse Cards",
    description:
      "Browse our wide range of Pokemon cards right here on the Poki Cards site.",
    Image: null,
    Icon: LayoutGrid,
  },
  {
    numeral: "2",
    title: "Select Favorites",
    description:
      "Pick out the cards and memorabilia you want and save your favorites.",
    Image: null,
    Icon: Star,
  },
  {
    numeral: "3",
    title: "Request a Quote",
    description:
      "Send us a quote request for availability and the current date's price.",
    Image: StepsImage,
    Icon: null,
  },
  {
    numeral: "4",
    title: "Confirm Order",
    description:
      "Complete your purchase with our team and we ship nationwide.",
    Image: null,
    Icon: CheckCircle2,
  },
];

export default function TemplatesAreasGridSteps() {
  return (
    <>
      {/* Available Local Services Grid — six bordered cards in one row */}
      <section
        aria-label="Available Local Services Grid"
        className="w-full bg-[#f5ead8] py-10"
      >
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {products.map(({ title, description, Image }) => (
              <article
                key={title}
                className="flex flex-col rounded-[10px] border-[1.5px] border-[#2b2118] bg-[#fdf6ec] p-3"
              >
                <div className="mb-3 h-24 w-full overflow-hidden rounded-[6px] bg-[#f5ead8]">
                  <Image className="h-full w-full object-cover" />
                </div>
                <h3 className="font-bold text-[15px] leading-tight text-[#2b2118]">
                  {title}
                </h3>
                <p className="mt-1 text-[13px] leading-snug text-[#2b2118]/80">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How to Order Steps — four numbered steps on tan band */}
      <section
        aria-label="How to Order Steps"
        className="w-full bg-[#ffefd2] py-12"
      >
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ numeral, title, description, Image, Icon }) => (
              <div key={numeral} className="flex flex-col">
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[52px] leading-none text-[#2b2118]">
                    {numeral}
                  </span>
                  <div className="flex h-[72px] w-[88px] items-center justify-center overflow-hidden rounded-[10px] bg-[#fdf6ec]">
                    {Image ? (
                      <Image className="h-full w-full object-cover" />
                    ) : Icon ? (
                      <Icon className="h-9 w-9 text-[#e7434f]" strokeWidth={1.75} />
                    ) : null}
                  </div>
                </div>
                <h3 className="mt-3 font-bold text-[16px] text-[#2b2118]">
                  {title}
                </h3>
                <p className="mt-1 text-[13px] leading-snug text-[#2b2118]/80">
                  {description}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-[14px] text-[#2b2118]">
            Ready to order?{" "}
            <Link
              href="/contact"
              className="font-bold text-[#e7434f] underline-offset-2 hover:underline"
            >
              Request a quote from Poki Cards
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
