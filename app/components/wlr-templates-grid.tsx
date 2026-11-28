import Link from "next/link";

const services = [
  {
    title: "Graded Cards",
    spec: "Display-ready graded cards for collectors and fans.",
  },
  {
    title: "Booster Packs",
    spec: "Sealed booster packs from every major Pokemon era.",
  },
  {
    title: "Singles Collection",
    spec: "A curated singles collection spanning all sets.",
  },
  {
    title: "Rare Holographics",
    spec: "Rare holographic cards and multigrade options.",
  },
  {
    title: "Duelist Decks",
    spec: "Tournament-ready decks and duelist staples.",
  },
  {
    title: "New Arrivals",
    spec: "Fresh holographic singles and new arrivals weekly.",
  },
];

function initials(title: string) {
  return title
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function WlrTemplatesGrid() {
  return (
    <section
      id="wlr-grid"
      className="w-full bg-[#f5ead8] py-14 px-4 sm:px-6"
      aria-label="Available local services"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {services.map((s) => (
            <article
              key={s.title}
              className="flex flex-col rounded-[10px] border-[1.5px] border-[#2b2118] bg-[#fdf6ec] p-3 text-center"
            >
              <div
                aria-hidden="true"
                className="mb-3 flex h-24 w-full items-center justify-center rounded-[8px] border border-[#2b2118] bg-gradient-to-br from-[#ffefd2] via-[#f5ead8] to-[#e8d9bd]"
              >
                <span className="text-[20px] font-bold tracking-wide text-[#2b2118]/70">
                  {initials(s.title)}
                </span>
              </div>
              <h3 className="text-[15px] font-bold leading-tight text-[#2b2118]">
                {s.title}
              </h3>
              <p className="mt-2 text-[12px] leading-relaxed text-[#2b2118]">
                {s.spec}
              </p>
              <Link
                href="/contact"
                className="mt-3 flex-1 rounded-[999px] bg-[#2b2118] px-3 py-2 text-center text-[12px] font-semibold text-[#fdf6ec] hover:bg-[#d92b2b] transition-colors"
              >
                Request a Quote
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
