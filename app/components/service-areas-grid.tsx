import { MapPin } from "lucide-react";

const cities: { name: string; note: string }[] = [
  { name: "Eugene", note: "Dedicated to local Eugene fans and collectors." },
  { name: "Salem", note: "Oregon State Capital coverage with weekly stock." },
  { name: "Portland", note: "Local Portland, Oregon service and delivery." },
  { name: "Hillsboro", note: "Serving Hillsboro collectors and duelists." },
  { name: "Bend", note: "Bend local service for Central Oregon fans." },
  { name: "Beaverton", note: "Beaverton availability for graded and raw cards." },
  { name: "Medford", note: "Southern Oregon coverage from Medford." },
  { name: "Springfield", note: "Springfield fans served alongside Eugene." },
  { name: "Corvallis", note: "Corvallis collectors covered state-wide." },
];

export default function ServiceAreasGrid() {
  return (
    <section
      className="w-full py-16 px-4 sm:px-6"
      style={{ backgroundColor: "#fdf3e3" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center">
          <span
            className="inline-block rounded-full px-6 py-2 text-sm font-semibold text-white"
            style={{ backgroundColor: "#2b2118" }}
          >
            Service Areas
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {cities.map((city) => (
            <div
              key={city.name}
              className="flex flex-col gap-3 rounded-[10px] p-6"
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #d8c9ae",
              }}
            >
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-full"
                style={{ backgroundColor: "#fdf3e3", border: "1px solid #d8c9ae" }}
              >
                <MapPin className="h-4 w-4" style={{ color: "#e63946" }} />
              </span>
              <h3
                className="text-lg font-bold"
                style={{ color: "#1c1c1c", lineHeight: 1.2 }}
              >
                {city.name}
              </h3>
              <p
                className="text-sm"
                style={{ color: "#1c1c1c", lineHeight: 1.5 }}
              >
                {city.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
