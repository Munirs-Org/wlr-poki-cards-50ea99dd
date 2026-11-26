import { BadgeCheck, Gem, Eye, Sparkles, MessageSquareHeart, Truck } from "lucide-react";

const principles = [
  {
    n: "1",
    title: "Authenticity",
    desc: "Hand-verified, genuine cards.",
    icon: BadgeCheck,
  },
  {
    n: "2",
    title: "Quality",
    desc: "Detailed assessment and honest representation of card condition.",
    icon: Gem,
  },
  {
    n: "3",
    title: "Diversity",
    desc: "Sourcing a massive variety across sets and types.",
    icon: Eye,
  },
  {
    n: "4",
    title: "Collector Focus",
    desc: "Dedicated to the collector journey, not just transactions.",
    icon: Sparkles,
  },
  {
    n: "5",
    title: "Nationwide Access",
    desc: "Seamless shipping and reach to all US regions.",
    icon: MessageSquareHeart,
  },
  {
    n: "6",
    title: "Trusted Service",
    desc: "Built on reliable processes, fair dealings, and expert quotes.",
    icon: Truck,
  },
];

export default function AboutPrinciples() {
  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-bold text-[#2b1d14] text-2xl sm:text-[32px] leading-[1.2]">
          Core Principles &amp; Craft Standards
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.n}
                className="rounded-[12px] border border-[#f0dcc0] bg-white p-6 shadow-[0_4px_12px_rgba(43,29,20,0.08)]"
              >
                <div className="flex items-start justify-between">
                  <span className="font-bold text-[#2b1d14] text-4xl leading-none">
                    {p.n}.
                  </span>
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full"
                    style={{ backgroundColor: "#fff7ea" }}
                  >
                    <Icon className="h-5 w-5" style={{ color: "#e7434f" }} aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-4 font-bold text-[#2b1d14] text-lg leading-[1.2]">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-[16px] leading-[1.6] text-[#2b2b2b]">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
