import { Layers, Star, ClipboardCheck, PackageCheck } from "lucide-react";

const steps = [
  {
    num: "1.",
    title: "Browse Cards",
    desc: "Browse our wide range of Pokemon Cards on this site.",
    Icon: Layers,
  },
  {
    num: "2.",
    title: "Select Favorites",
    desc: "Select cards from our inventory to add to your favorites.",
    Icon: Star,
  },
  {
    num: "3.",
    title: "Request a Quote",
    desc: "Send us a request for a quote on availability and current price.",
    Icon: ClipboardCheck,
  },
  {
    num: "4.",
    title: "Confirm Order",
    desc: "Complete your purchase with our team on your terms.",
    Icon: PackageCheck,
  },
];

export default function HomeSteps() {
  return (
    <section className="w-full" style={{ backgroundColor: "#ffefd2" }}>
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map(({ num, title, desc, Icon }) => (
            <div key={num} className="flex flex-col">
              <div className="flex items-end justify-between">
                <span
                  className="font-bold leading-none"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "56px",
                    color: "#2b1d14",
                  }}
                >
                  {num}
                </span>
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-xl border"
                  style={{ backgroundColor: "#ffffff", borderColor: "#f0dcc0" }}
                  aria-hidden="true"
                >
                  <Icon
                    className="h-7 w-7"
                    strokeWidth={1.8}
                    style={{ color: "#e7434f" }}
                  />
                </span>
              </div>
              <h3
                className="mt-4 font-bold"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "18px",
                  color: "#2b1d14",
                }}
              >
                {title}
              </h3>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: "#2b1d14" }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
