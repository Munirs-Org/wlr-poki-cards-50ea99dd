import { CreditCard, Star, FileText, PackageCheck } from "lucide-react";

const steps = [
  {
    numeral: "1.",
    title: "Browse Cards",
    copy: "Browse every card type and graded quality on this site.",
    Icon: CreditCard,
  },
  {
    numeral: "2.",
    title: "Select Favorites",
    copy: "Pick the cards you want and mark them as your favorites.",
    Icon: Star,
  },
  {
    numeral: "3.",
    title: "Request a Quote",
    copy: "Ask for a quote on availability and today's price.",
    Icon: FileText,
  },
  {
    numeral: "4.",
    title: "Confirm Order",
    copy: "Confirm your order and we ship it nationwide.",
    Icon: PackageCheck,
  },
];

export default function WlrServiceAreasSteps() {
  return (
    <section className="w-full" style={{ backgroundColor: "#e9cfa3" }}>
      <div className="mx-auto max-w-6xl px-4 py-14">
        <ol className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map(({ numeral, title, copy, Icon }) => (
            <li key={title} className="flex flex-col items-start">
              <div className="flex items-end gap-3">
                <span
                  className="font-bold leading-none"
                  style={{
                    color: "#2b2118",
                    fontSize: "64px",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {numeral}
                </span>
                <span
                  className="mb-1 flex items-center justify-center rounded-full"
                  style={{
                    width: 64,
                    height: 64,
                    backgroundColor: "#fdf6ec",
                    border: "1.5px solid #2b2118",
                  }}
                >
                  <Icon size={30} strokeWidth={1.75} style={{ color: "#d92b2b" }} />
                </span>
              </div>
              <h3
                className="mt-3 font-bold"
                style={{ color: "#2b2118", fontSize: "18px", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {title}
              </h3>
              <p
                className="mt-1 max-w-[220px]"
                style={{ color: "#2b2118", fontSize: "13px", lineHeight: 1.5 }}
              >
                {copy}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
