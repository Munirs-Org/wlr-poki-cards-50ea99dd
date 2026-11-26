import {
  Map,
  GraduationCap,
  Landmark,
  Signpost,
  MapPinned,
  Trees,
} from "lucide-react";
import { GeneratedImage_a53_service_areas__hero_1 } from "@/components/generated-assets";

type CityCard = {
  name: string;
  description: string;
  icon: React.ReactNode;
};

const cities: CityCard[] = [
  {
    name: "Oregon",
    description:
      "Poki Cards is dedicated to local canon service for fans across Oregon.",
    icon: <Map className="h-9 w-9 text-[#e7434f]" strokeWidth={1.75} />,
  },
  {
    name: "Eugene",
    description: "Poki Cards is dedicated to local fans in Eugene.",
    icon: (
      <GraduationCap className="h-9 w-9 text-[#e7434f]" strokeWidth={1.75} />
    ),
  },
  {
    name: "Salem",
    description: "Poki Cards serves fans in the Oregon State Capital.",
    icon: <Landmark className="h-9 w-9 text-[#e7434f]" strokeWidth={1.75} />,
  },
  {
    name: "Portland",
    description: "Poki Cards delivers local service to Portland, Oregon.",
    icon: <Signpost className="h-9 w-9 text-[#e7434f]" strokeWidth={1.75} />,
  },
  {
    name: "Hillsboro",
    description: "Poki Cards is dedicated to local fans in Hillsboro.",
    icon: (
      <MapPinned className="h-9 w-9 text-[#e7434f]" strokeWidth={1.75} />
    ),
  },
  {
    name: "Bend",
    description: "Poki Cards is dedicated to local fans in Bend.",
    icon: <Trees className="h-9 w-9 text-[#e7434f]" strokeWidth={1.75} />,
  },
];

export default function ServiceAreasGrid() {
  return (
    <section
      id="service-areas__features-1"
      className="w-full bg-[#fdf3e3] py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <span className="rounded-full bg-[#2b2118] px-6 py-2.5 text-sm font-semibold text-[#fff7ea]">
            Service Areas
          </span>
        </div>

        <div className="mt-10 hidden gap-4 md:grid md:grid-cols-6">
          {cities.map((city) => (
            <div
              key={city.name}
              className="flex flex-col rounded-[10px] border border-[#d8c9ae] bg-[#ffffff] p-4"
            >
              <div className="flex h-16 items-center justify-center rounded-md bg-[#fdf3e3]">
                {city.name === "Oregon" ? (
                  <div className="h-16 w-full overflow-hidden rounded-md">
                    <GeneratedImage_a53_service_areas__hero_1 className="h-full w-full object-cover" />
                  </div>
                ) : (
                  city.icon
                )}
              </div>
              <h3 className="mt-4 text-base font-bold text-[#1c1c1c]">
                {city.name}
              </h3>
              <p className="mt-2 text-sm leading-snug text-[#1c1c1c]/75">
                {city.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:hidden sm:grid-cols-2">
          {cities.map((city) => (
            <div
              key={city.name}
              className="flex flex-col rounded-[10px] border border-[#d8c9ae] bg-[#ffffff] p-4"
            >
              <div className="flex h-16 items-center justify-center rounded-md bg-[#fdf3e3]">
                {city.name === "Oregon" ? (
                  <div className="h-16 w-full overflow-hidden rounded-md">
                    <GeneratedImage_a53_service_areas__hero_1 className="h-full w-full object-cover" />
                  </div>
                ) : (
                  city.icon
                )}
              </div>
              <h3 className="mt-4 text-base font-bold text-[#1c1c1c]">
                {city.name}
              </h3>
              <p className="mt-2 text-sm leading-snug text-[#1c1c1c]/75">
                {city.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
