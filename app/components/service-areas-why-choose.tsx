import Link from "next/link";
import { Truck, BadgeCheck, Layers, UserCheck } from "lucide-react";
import {
  GeneratedImage_a53_service_areas__features_1,
  GeneratedImage_a53_service_areas__features_2_1,
} from "../../components/generated-assets";

const features = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    body: "Poki Cards ships carefully packed card orders nationwide, from Eugene and Portland to collectors across the country.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Quality Grading",
    body: "Every card is checked and listed by graded quality, so you always know exactly what condition to expect.",
  },
  {
    icon: Layers,
    title: "Diverse Inventory",
    body: "From classic holos to modern sets, our catalog spans nearly every card type fans, collectors, and duelists ask for.",
  },
  {
    icon: UserCheck,
    title: "Collector Expertise",
    body: "We know the market and the canon, and we help you request the right card at the right current-date price.",
  },
];

export default function ServiceAreasWhyChoose() {
  return (
    <section
      className="w-full py-16 md:py-20"
      style={{ backgroundColor: "#ffefd2" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12">
          {/* Left intro column */}
          <div>
            <div
              className="overflow-hidden rounded-xl border"
              style={{ borderColor: "#f0dcc0", borderRadius: "12px" }}
            >
              <GeneratedImage_a53_service_areas__features_1 className="h-56 w-full object-cover md:h-64" />
            </div>
            <h2
              className="mt-6 text-2xl font-bold leading-tight md:text-3xl"
              style={{ color: "#2b1d14", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Why Choose Poki Cards for Service Areas
            </h2>
            <p className="mt-4 text-sm leading-relaxed md:text-base" style={{ color: "#2b1d14" }}>
              Poki Cards is dedicated to local fans in every community we serve.
              We combine a deep Oregon presence with nationwide delivery so
              collectors everywhere can request the cards they are hunting for.
            </p>
            <div
              className="mt-6 overflow-hidden rounded-xl border"
              style={{ borderColor: "#f0dcc0", borderRadius: "12px" }}
            >
              <GeneratedImage_a53_service_areas__features_2_1 className="h-40 w-full object-cover md:h-48" />
            </div>
          </div>

          {/* Right 2-column badge feature list */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-xl border bg-white p-5"
                style={{ borderColor: "#f0dcc0", borderRadius: "12px" }}
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: "#e7434f" }}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} style={{ color: "#ffffff" }} />
                </span>
                <div>
                  <h3
                    className="text-base font-bold"
                    style={{ color: "#2b1d14", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "#2b1d14" }}>
                    {body}
                  </p>
                </div>
              </div>
            ))}
            <div className="sm:col-span-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "#e7434f",
                  borderRadius: "8px",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                Ask for a quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
