import {
  MapPin,
  BadgeCheck,
  HeartHandshake,
  Gem,
  Package,
  Truck,
  Users,
  Map,
} from "lucide-react";
import { GeneratedImage_a53_service_areas__hero_1 } from "@/components/generated-assets";

type Feature = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
};

const band1: Feature[] = [
  {
    icon: MapPin,
    title: "Locally Connected Services",
    body: "Poki Cards supports collectors and fans across every Oregon community we serve.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Quality Grading",
    body: "Verified quality and mint condition standards on every graded card we list.",
  },
  {
    icon: HeartHandshake,
    title: "Tailored Fan Support",
    body: "Diverse inventory and dedicated collector support for fans and duelists alike.",
  },
  {
    icon: Gem,
    title: "Collector Expertise",
    body: "Collector expertise with locked and select rares, trusted by local collectors.",
  },
];

const band2: Feature[] = [
  {
    icon: Package,
    title: "Expert Inventory",
    body: "Expert card inventory backed by nationwide delivery to your door.",
  },
  {
    icon: Truck,
    title: "Reliable Community Delivery",
    body: "Reliable inventory and delivery to every community on our coverage list.",
  },
  {
    icon: Users,
    title: "Redefine Community",
    body: "Diverse inventory and collections for duelists in every local community.",
  },
  {
    icon: Map,
    title: "Springfield Coordinates",
    body: "Complete your purchases and collector trust with full Springfield coverage.",
  },
];

function FeatureGrid({ items }: { items: Feature[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
      {items.map(({ icon: Icon, title, body }) => (
        <div key={title} className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white border border-[#f0dcc0] shadow-sm">
            <Icon className="h-5 w-5 text-[#e7434f]" />
          </span>
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-[15px] font-bold text-[#2b1d14]">
              {title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#2b1d14]/70">{body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function BandIllustrationOne() {
  return (
    <div className="relative flex h-full min-h-[220px] w-full items-center justify-center">
      <div className="relative">
        <span className="absolute -top-6 left-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#e7434f]/10 border border-[#f0dcc0]">
          <BadgeCheck className="h-8 w-8 text-[#e7434f]" />
        </span>
        <span className="absolute -bottom-5 -left-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-white border border-[#f0dcc0] shadow-sm">
          <Package className="h-9 w-9 text-[#e7434f]" />
        </span>
        <span className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full bg-white border-2 border-[#f0dcc0] shadow-md">
          <Gem className="h-14 w-14 text-[#e7434f]" />
        </span>
        <span className="absolute -top-8 -left-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#ffefd2] border border-[#f0dcc0]">
          <HeartHandshake className="h-7 w-7 text-[#e7434f]" />
        </span>
      </div>
    </div>
  );
}

export default function ServiceAreasWhy() {
  return (
    <section id="service-areas__features-2-1" className="w-full">
      {/* Band 1 */}
      <div className="w-full bg-[#fff7ea] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
            <BandIllustrationOne />
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-[28px] font-bold leading-tight text-[#2b1d14]">
                Why Choose Poki Cards for Service Areas
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#2b1d14]/70">
                Poki Cards cards are dedicated for local fans in every local area we cover.
              </p>
              <div className="mt-8">
                <FeatureGrid items={band1} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Band 2 */}
      <div className="w-full bg-[#ffefd2] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
            <div className="relative h-[280px] w-full overflow-hidden rounded-xl md:h-[320px]">
              <GeneratedImage_a53_service_areas__hero_1 className="h-full w-full object-cover" />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-[28px] font-bold leading-tight text-[#2b1d14]">
                Why Choose Poki Cards for Service Areas
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#2b1d14]/70">
                Poki Cards mounts diverse inventory and delivery to communities across Oregon.
              </p>
              <div className="mt-8">
                <FeatureGrid items={band2} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
