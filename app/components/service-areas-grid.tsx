import Link from "next/link";
import { MapPin } from "lucide-react";

const cities: { name: string; blurb: string }[] = [
  { name: "Eugene", blurb: "Dedicated to local Eugene fans and collectors." },
  { name: "Salem", blurb: "Oregon's capital city coverage with local service." },
  { name: "Portland", blurb: "Local Portland, Oregon card service and delivery." },
  { name: "Hillsboro", blurb: "Serving Hillsboro's local fans and collectors." },
  { name: "Bend", blurb: "Local Bend availability for Central Oregon." },
  { name: "Beaverton", blurb: "Beaverton collectors served with local care." },
  { name: "Medford", blurb: "Medford area service for Southern Oregon." },
  { name: "Springfield", blurb: "Springfield fans served alongside Eugene." },
  { name: "Corvallis", blurb: "Corvallis delivery for local duelists and collectors." },
];

export default function ServiceAreasGrid() {
  return (
    <section className="w-full bg-[#fdf3e3] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex justify-center">
          <span className="rounded-full bg-[#2b2118] px-5 py-2 font-semibold text-[#fff7ea]">
            Service Areas
          </span>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <article
              key={city.name}
              className="rounded-[10px] border border-[#d8c9ae] bg-[#fff7ea] p-5"
            >
              <MapPin className="h-6 w-6 text-[#e63946]" strokeWidth={1.75} aria-hidden />
              <h3 className="mt-3 font-bold text-[#1c1c1c]">{city.name}</h3>
              <p className="mt-1 text-sm leading-snug text-[#2b1d14]">{city.blurb}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
