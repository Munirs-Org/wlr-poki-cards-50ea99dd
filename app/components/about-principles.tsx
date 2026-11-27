import {
  Search,
  ShieldCheck,
  Layers,
  Heart,
  Truck,
  Handshake,
} from "lucide-react";
import {
  GeneratedImage_a53_about__content_1,
  GeneratedImage_a53_about__content_2_1,
  GeneratedImage_a53_about__content_3_1,
} from "../../components/generated-assets";

const principles = [
  {
    num: "1.",
    title: "AUTHENTICITY",
    copy: "Hand-verified, genuine cards.",
    Icon: Search,
    Img: GeneratedImage_a53_about__content_1,
  },
  {
    num: "2.",
    title: "QUALITY",
    copy: "Detailed assessment and honest representation of card condition.",
    Icon: ShieldCheck,
    Img: GeneratedImage_a53_about__content_2_1,
  },
  {
    num: "3.",
    title: "DIVERSITY",
    copy: "Sourcing a massive variety across sets and types.",
    Icon: Layers,
    Img: GeneratedImage_a53_about__content_3_1,
  },
  {
    num: "4.",
    title: "COLLECTOR FOCUS",
    copy: "Dedicated to the collector journey, not just transactions.",
    Icon: Heart,
  },
  {
    num: "5.",
    title: "NATIONWIDE ACCESS",
    copy: "Seamless shipping and reach to all US regions.",
    Icon: Truck,
  },
  {
    num: "6.",
    title: "TRUSTED SERVICE",
    copy: "Built on reliable processes, fair dealings, and expert quotes.",
    Icon: Handshake,
  },
];

export default function AboutPrinciples() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 md:grid-cols-[220px_1fr] md:px-6">
        {/* Left tall illustration of a graded slab card */}
        <div className="order-2 md:order-1">
          <div className="overflow-hidden rounded-xl border border-[#f0dcc0] shadow-[0_4px_12px_rgba(43,43,43,0.08)]">
            <GeneratedImage_a53_about__content_1 className="h-72 w-full object-cover md:h-[420px]" />
          </div>
        </div>

        {/* Right heading + 3x2 grid */}
        <div className="order-1 md:order-2">
          <h2 className="mb-8 font-[family-name:var(--font-display)] text-3xl font-bold text-[#2b1d14] md:text-4xl">
            Core Principles / Craft Standards Grid
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map(({ num, title, copy, Icon, Img }) => (
              <div
                key={num}
                className="rounded-xl border border-[#f0dcc0] bg-white p-5 shadow-[0_4px_12px_rgba(43,43,43,0.08)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#2b1d14]">
                    {num}
                  </span>
                  {Img ? (
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-md">
                      <Img className="h-full w-full object-cover" />
                    </div>
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ffefd2]">
                      <Icon className="h-5 w-5 text-[#e7434f]" strokeWidth={1.8} />
                    </div>
                  )}
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-base font-bold uppercase tracking-wide text-[#2b1d14]">
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#2b1d14]/80">
                  {copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
