import { MapPin, Landmark, University, Signpost, Trees } from "lucide-react";
import type { ComponentType } from "react";

type City = {
  name: string;
  description: string;
  Icon: ComponentType<{ className?: string; strokeWidth?: number }>;
};

const cities: City[] = [
  {
    name: "Oregon",
    description: "Poki Cards dedicated to local Oregon service statewide.",
    Icon: MapPin,
  },
  {
    name: "Eugene",
    description: "Poki Cards dedicated to local teammates local fans in Eugene.",
    Icon: Landmark,
  },
  {
    name: "Salem",
    description: "Poki Cards State Capital coverage and on-site Salem State Capital.",
    Icon: University,
  },
  {
    name: "Portland",
    description: "Poki Cards dedicated to local invent service to Portland, Oregon.",
    Icon: Signpost,
  },
  {
    name: "Hillsboro",
    description: "Poki Cards dedicated to local teammates local fans in Hillsboro.",
    Icon: Signpost,
  },
  {
    name: "Bend",
    description: "Poki Cards dedicated to local trees Bend for local Bend.",
    Icon: Trees,
  },
];

export default function ServiceAreasCityGrid() {
  return (
    <section
      id="service-areas__product-grid-1"
      className="w-full bg-[#fdf3e3] py-12 px-6 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex justify-center">
          <span className="inline-block rounded-full bg-[#2b2118] px-8 py-3 text-lg font-bold text-[#fdf3e3]">
            Service Areas
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {cities.map(({ name, description, Icon }) => (
            <div
              key={name}
              className="flex flex-col rounded-[10px] border border-[#d8c9ae] bg-transparent p-4"
            >
              <div className="flex h-24 items-center justify-center">
                <Icon className="h-14 w-14 text-[#2b2118]" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-lg font-bold leading-tight text-[#1c1c1c]">
                {name}
              </h3>
              <p className="mt-2 text-sm leading-snug text-[#4a3f36]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
