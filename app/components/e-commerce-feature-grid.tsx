import {
  GeneratedImage_a53_e_commerce_sales__features_1,
  GeneratedImage_a53_e_commerce_sales__features_2,
  GeneratedImage_a53_e_commerce_sales__features_3,
  GeneratedImage_a53_e_commerce_sales__features_4,
  GeneratedImage_a53_e_commerce_sales__features_5,
  GeneratedImage_a53_e_commerce_sales__features_6,
  GeneratedImage_a53_e_commerce_sales__features_7,
  GeneratedImage_a53_e_commerce_sales__features_8,
} from "@/components/generated-assets";

const features = [
  {
    title: "Certified E-Commerce Specialists",
    body: "Our verified team brings years of hands-on e-commerce and sales experience to every engagement, following standards you can trust.",
    Image: GeneratedImage_a53_e_commerce_sales__features_1,
  },
  {
    title: "Storefront Setup & Optimization",
    body: "We build and refine your online storefront so shoppers can find what they need and check out without friction.",
    Image: GeneratedImage_a53_e_commerce_sales__features_2,
  },
  {
    title: "Conversion-Focused Product Pages",
    body: "Clear copy, honest pricing, and confident calls to action turn browsers into buyers across your catalog.",
    Image: GeneratedImage_a53_e_commerce_sales__features_3,
  },
  {
    title: "Sales Funnel Strategy",
    body: "From first click to repeat order, we map and tune each stage of the funnel with quote-based consultations tailored to your goals.",
    Image: GeneratedImage_a53_e_commerce_sales__features_4,
  },
  {
    title: "Inventory & Order Workflows",
    body: "Streamlined back-office workflows keep listings, stock, and fulfillment in sync so your customers always get what they ordered.",
    Image: GeneratedImage_a53_e_commerce_sales__features_5,
  },
  {
    title: "Analytics & Reporting",
    body: "Transparent reporting shows exactly where revenue comes from, so every decision is backed by real numbers.",
    Image: GeneratedImage_a53_e_commerce_sales__features_6,
  },
  {
    title: "Customer Retention Programs",
    body: "Loyalty touches, email journeys, and responsive support keep Oregon shoppers coming back season after season.",
    Image: GeneratedImage_a53_e_commerce_sales__features_7,
  },
  {
    title: "Dedicated Client Care",
    body: "You work with the same certified expert from kickoff through launch and beyond — no hand-offs, no runaround.",
    Image: GeneratedImage_a53_e_commerce_sales__features_8,
  },
];

export default function ECommerceFeatureGrid() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-[#2b2118] md:text-4xl">
            What Our E-Commerce &amp; Sales Service Includes
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5c5347]">
            Every engagement starts with a free, quote-based consultation, so you always know
            the scope and the price before we begin.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, body, Image }) => (
            <article
              key={title}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#f0dcc0] bg-[#fffdf8] shadow-sm"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-t-2xl border-b border-[#f0dcc0] bg-[#faf3e7]">
                <Image className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-6">
                <h3 className="text-lg font-semibold text-[#2b2118]">{title}</h3>
                <p className="text-sm leading-relaxed text-[#5c5347]">{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
