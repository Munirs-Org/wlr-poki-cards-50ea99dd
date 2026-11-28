import {
  MapPin,
  Landmark,
  Building2,
  Trees,
  Store,
  Home,
  Warehouse,
  GraduationCap,
  Ship,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type CityEntry = {
  name: string;
  icon: LucideIcon;
  spec: string;
};

const CITIES: CityEntry[] = [
  {
    name: "Eugene",
    icon: MapPin,
    spec: "Dedicated to local Eugene fans — nationwide shipping available.",
  },
  {
    name: "Salem",
    icon: Landmark,
    spec: "Oregon's capital coverage — nationwide shipping available.",
  },
  {
    name: "Portland",
    icon: Building2,
    spec: "Portland, Oregon local service — nationwide shipping available.",
  },
  {
    name: "Hillsboro",
    icon: Trees,
    spec: "Serving Hillsboro local fans — nationwide shipping available.",
  },
  {
    name: "Bend",
    icon: Store,
    spec: "Bend local service, straight from our store — nationwide shipping available.",
  },
  {
    name: "Beaverton",
    icon: Home,
    spec: "Beaverton collector support — nationwide shipping available.",
  },
  {
    name: "Medford",
    icon: Warehouse,
    spec: "Medford card deliveries — nationwide shipping available.",
  },
  {
    name: "Springfield",
    icon: GraduationCap,
    spec: "Springfield fans and duelists — nationwide shipping available.",
  },
  {
    name: "Corvallis",
    icon: Ship,
    spec: "Corvallis collector coverage — nationwide shipping available.",
  },
];

export default function ServiceAreasGrid() {
  return (
    <section
      className="region serviceareas-grid w-full py-16"
      style={{ backgroundColor: "#fff7ea" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex justify-center">
          <span
            className="inline-block rounded-full px-6 py-2 text-sm font-semibold tracking-wide text-white"
            style={{ backgroundColor: "#2b1d14" }}
          >
            Service Areas
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CITIES.map((city) => {
            const Icon = city.icon;
            return (
              <div
                key={city.name}
                className="flex flex-col rounded-xl border bg-white p-4"
                style={{ borderColor: "#f0dcc0" }}
              >
                <div
                  className="flex h-32 w-full items-center justify-center rounded-lg border"
                  style={{
                    backgroundColor: "#ffefd2",
                    borderColor: "#f0dcc0",
                  }}
                >
                  <Icon
                    className="h-14 w-14"
                    strokeWidth={1.5}
                    style={{ color: "#e7434f" }}
                    aria-hidden="true"
                  />
                </div>
                <h3
                  className="mt-4 text-lg font-bold"
                  style={{ color: "#2b1d14", fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)" }}
                >
                  {city.name}
                </h3>
                <p
                  className="mt-1 text-sm leading-relaxed"
                  style={{ color: "#2b1d14" }}
                >
                  {city.spec}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
