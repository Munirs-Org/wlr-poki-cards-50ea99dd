"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  MapPin,
  BadgeCheck,
  Sparkles,
  ShieldCheck,
  Truck,
  Heart,
  BarChart3,
  PackageCheck,
} from "lucide-react";
import {
  GeneratedImage_a53_service_areas__features_1,
  GeneratedImage_a53_service_areas__features_2_1,
} from "@/components/generated-assets";

const band1Features = [
  {
    icon: MapPin,
    title: "Locally Connected Services",
    body: "Dedicated local support for fans across Oregon, backed by a team that lives and plays here.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Quality Grading",
    body: "Verified quality grading and rare card availability handled with genuine expertise.",
  },
  {
    icon: Sparkles,
    title: "Tailored Fan Support",
    body: "A diverse inventory and flexible service options to suit collectors of every kind.",
  },
  {
    icon: ShieldCheck,
    title: "Collector Expertise",
    body: "Collector-first expertise with reliable local service and lasting community trust.",
  },
];

const band2Features = [
  {
    icon: Truck,
    title: "Expert Inventory Delivery",
    body: "Well-stocked card inventory with dependable nationwide delivery.",
  },
  {
    icon: Heart,
    title: "Reliable Community Delivery",
    body: "Reliable delivery of inventory and supplies to collectors near and far.",
  },
  {
    icon: BarChart3,
    title: "Diverse Community Inventory",
    body: "A wide range of cards and collections for every level of collector.",
  },
  {
    icon: PackageCheck,
    title: "Complete Your Purchases",
    body: "Complete your purchases with confidence, backed by friendly collector support.",
  },
];

function FeatureItem({
  icon: Icon,
  title,
  body,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
        style={{ backgroundColor: "var(--color-primary, #e7434f)" }}
      >
        <Icon className="h-5 w-5 text-white" strokeWidth={2} />
      </span>
      <div>
        <h3 className="font-display text-base font-bold" style={{ color: "#2b1d14" }}>
          {title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed" style={{ color: "#2b1d14" }}>
          {body}
        </p>
      </div>
    </div>
  );
}

export default function ServiceAreasWhy() {
  return (
    <section
      className="w-full"
      style={{ backgroundColor: "var(--color-background, #fff7ea)" }}
    >
      {/* Band 1 */}
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative h-full min-h-[240px] overflow-hidden rounded-[14px]">
            <GeneratedImage_a53_service_areas__features_1 className="h-full w-full object-cover" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold leading-tight" style={{ color: "#2b1d14" }}>
              Why Choose Poki Cards for Service Areas
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: "#2b1d14" }}>
              Poki Cards is dedicated to serving local fans across our service areas.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {band1Features.map((f) => (
                <FeatureItem key={f.title} icon={f.icon} title={f.title} body={f.body} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Band 2 */}
      <div style={{ backgroundColor: "#ffefd2" }}>
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="relative h-full min-h-[240px] overflow-hidden rounded-[14px]">
              <GeneratedImage_a53_service_areas__features_2_1 className="h-full w-full object-cover" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold leading-tight" style={{ color: "#2b1d14" }}>
                Why Choose Poki Cards for Service Areas
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: "#2b1d14" }}>
                Poki Cards and its team bring down-to-earth service and dedication to local Pokémon communities.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {band2Features.map((f) => (
                  <FeatureItem key={f.title} icon={f.icon} title={f.title} body={f.body} />
                ))}
              </div>
            </div>
          </div>
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full px-6 py-3 font-display text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--color-primary, #e7434f)" }}
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
