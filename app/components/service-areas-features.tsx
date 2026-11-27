import { GeneratedImage_a53_service_areas__hero_1 } from "@/components/generated-assets";
import {
  MapPin,
  BadgeCheck,
  HeartHandshake,
  BookOpen,
  Truck,
  Package,
  Users,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  title: string;
  body: string;
  icon: LucideIcon;
};

const partOneFeatures: Feature[] = [
  {
    title: "Locally Connected Services",
    body: "Nationwide delivery backed with local support for fans in local area.",
    icon: MapPin,
  },
  {
    title: "Verified Quality Grading",
    body: "Verified quality and high quality.",
    icon: BadgeCheck,
  },
  {
    title: "Tailored Fan Support",
    body: "Diverse inventory and collector support tailored to diverse fans.",
    icon: HeartHandshake,
  },
  {
    title: "Collector Expertise",
    body: "Collector expertise with locked and vectorunities and collector trourts.",
    icon: BookOpen,
  },
];

const partTwoFeatures: Feature[] = [
  {
    title: "Expert Inventory",
    body: "Expert inventory and Nationwide Delivery.",
    icon: Truck,
  },
  {
    title: "Reliable Community Delivery",
    body: "Reliable Delivery Inventory and Delivery and leliminated.",
    icon: Package,
  },
  {
    title: "Community for Duelists",
    body: "Diverse inventory funds and collectors in adpliers.",
    icon: Users,
  },
  {
    title: "Collector Trust",
    body: "Complete your purchases and collector trourts.",
    icon: ShieldCheck,
  },
];

function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <div key={feature.title} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e7434f] text-white">
              <Icon className="h-5 w-5" strokeWidth={2} />
            </span>
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-[15px] font-bold leading-snug text-[#2b1d14]">
                {feature.title}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-[#2b1d14]/70">
                {feature.body}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ServiceAreasFeatures() {
  return (
    <section aria-label="Why Choose Poki Cards for Service Areas">
      {/* Part 1 — cream */}
      <div className="w-full bg-[#fff7ea]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-14 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:px-8">
          <div
            data-region="service-areas__features-1"
            role="img"
            aria-label="Illustration of a person with a Pokéball, shield badge, and delivery boxes"
            className="h-56 w-full md:h-64"
          >
            <GeneratedImage_a53_service_areas__hero_1 className="h-full w-full object-cover" />
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-tight text-[#2b1d14] md:text-3xl">
              Why Choose Poki Cards for Service Areas
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#2b1d14]/80">
              Poki Cards cards are dedicated for local fans in local area.
            </p>
            <div className="mt-8">
              <FeatureGrid features={partOneFeatures} />
            </div>
          </div>
        </div>
      </div>

      {/* Part 2 — darker alt band */}
      <div className="w-full bg-[#ffefd2]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-14 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:px-8">
          <div
            data-region="service-areas__features-2-1"
            role="img"
            aria-label="Illustration of a delivery courier with cap holding a map with a location pin"
            className="h-56 w-full md:h-64"
          >
            <GeneratedImage_a53_service_areas__hero_1 className="h-full w-full object-cover" />
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-tight text-[#2b1d14] md:text-3xl">
              Why Choose Poki Cards for Service Areas Poki Cards
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#2b1d14]/80">
              Poki Cards supports comments and delivery, community Pokemon
              communities.
            </p>
            <div className="mt-8">
              <FeatureGrid features={partTwoFeatures} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
