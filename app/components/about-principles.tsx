import { ShieldCheck, BadgeCheck, Layers, Heart, Truck, Handshake } from "lucide-react";

const principles = [
  {
    number: "1.",
    title: "AUTHENTICITY",
    description: "Hand-verified, genuine cards.",
    icon: ShieldCheck,
  },
  {
    number: "2.",
    title: "QUALITY",
    description: "Detailed assessment and honest representation of card condition.",
    icon: BadgeCheck,
  },
  {
    number: "3.",
    title: "DIVERSITY",
    description: "Sourcing a massive variety across sets and types.",
    icon: Layers,
  },
  {
    number: "4.",
    title: "COLLECTOR FOCUS",
    description: "Dedicated to the collector journey, not just transactions.",
    icon: Heart,
  },
  {
    number: "5.",
    title: "NATIONWIDE ACCESS",
    description: "Seamless shipping and reach to all US regions.",
    icon: Truck,
  },
  {
    number: "6.",
    title: "TRUSTED SERVICE",
    description: "Built on reliable processes, fair dealings, and expert quotes.",
    icon: Handshake,
  },
];

export default function AboutPrinciples() {
  return (
    <section
      id="about__features-1"
      aria-label="Core Principles and Craft Standards"
      className="w-full bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-center text-3xl md:text-[32px] font-bold leading-tight text-[#2b1d14]">
          Core Principles &amp; Craft Standards
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.number}
                className="rounded-xl border border-[#f0dcc0] bg-white p-6 shadow-[0_4px_12px_rgba(43,29,20,0.08)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-5xl font-bold leading-none text-[#2b1d14]">
                    {p.number}
                  </span>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ffefd2] text-[#e7434f]">
                    <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-wide text-[#2b1d14]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2b2b2b]">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
