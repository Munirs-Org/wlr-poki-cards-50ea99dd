import { Truck, BadgeCheck, Layers, Sparkles } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    desc: "We ship carefully packed orders to fans, collectors, and duelists across the country.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Quality Grading",
    desc: "Every card is checked for quality and authenticity before it reaches your collection.",
  },
  {
    icon: Layers,
    title: "Diverse Inventory",
    desc: "From graded cards and singles to sealed booster packs, we stock nearly every type.",
  },
  {
    icon: Sparkles,
    title: "Collector Expertise",
    desc: "Our team knows the sets, the grades, and the market so you quote with confidence.",
  },
];

export default function ServicesFeatures() {
  return (
    <section id="services-why" className="w-full bg-[#fdf3e3] py-16 px-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-[#2b1d14] leading-tight">
          Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Services
        </h2>
        <p className="mt-4 text-center text-[15px] leading-relaxed text-[#2b1d14]/80 max-w-2xl mx-auto">
          Whether you are hunting a graded grail, building a duelist deck, or
          sourcing sealed product, Poki Cards makes quoting availability and
          current pricing simple — with nationwide delivery on every order.
        </p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-[#1a1a1a] bg-white p-6 flex flex-col items-start"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e7434f]">
                <f.icon className="h-5 w-5 text-white" strokeWidth={2} />
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#2b1d14]">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2b1d14]/80">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
