import React from "react";

type Offering = {
  title: string;
  copy: string;
  icon: React.ReactNode;
};

function IllustrationCards() {
  return (
    <svg viewBox="0 0 72 56" className="h-16 w-24" aria-hidden="true">
      <g transform="rotate(-8 20 28)">
        <rect x="6" y="12" width="24" height="34" rx="3" fill="#e7434f" />
        <rect x="9" y="15" width="18" height="28" rx="2" fill="#ffffff" />
        <rect x="11" y="18" width="14" height="14" rx="2" fill="#ffefd2" />
        <circle cx="18" cy="25" r="5" fill="#e7434f" />
      </g>
      <g transform="rotate(4 46 26)">
        <rect x="34" y="8" width="26" height="36" rx="3" fill="#2b1d14" />
        <rect x="37" y="11" width="20" height="30" rx="2" fill="#ffffff" />
        <rect x="39" y="14" width="16" height="16" rx="2" fill="#ffefd2" />
        <circle cx="47" cy="22" r="5" fill="#2b1d14" />
        <rect x="39" y="33" width="16" height="4" rx="1" fill="#e7434f" />
      </g>
    </svg>
  );
}

function IllustrationPacks() {
  return (
    <svg viewBox="0 0 72 56" className="h-16 w-24" aria-hidden="true">
      <rect x="16" y="8" width="40" height="42" rx="5" fill="#2b1d14" />
      <rect x="20" y="12" width="32" height="34" rx="3" fill="#e7434f" />
      <circle cx="36" cy="26" r="9" fill="#ffffff" />
      <path d="M27 26h18" stroke="#2b1d14" strokeWidth="3" />
      <circle cx="36" cy="26" r="4" fill="#2b1d14" />
    </svg>
  );
}

function IllustrationSingles() {
  return (
    <svg viewBox="0 0 72 56" className="h-16 w-24" aria-hidden="true">
      <g transform="rotate(-10 24 28)">
        <rect x="8" y="10" width="24" height="34" rx="3" fill="#ffefd2" />
        <rect x="10" y="12" width="20" height="30" rx="2" fill="#ffffff" />
        <rect x="12" y="15" width="16" height="16" rx="2" fill="#e7434f" />
      </g>
      <g transform="rotate(6 48 28)">
        <rect x="36" y="10" width="24" height="34" rx="3" fill="#ffefd2" />
        <rect x="38" y="12" width="20" height="30" rx="2" fill="#ffffff" />
        <rect x="40" y="15" width="16" height="16" rx="2" fill="#2b1d14" />
      </g>
    </svg>
  );
}

function IllustrationHolo() {
  return (
    <svg viewBox="0 0 72 56" className="h-16 w-24" aria-hidden="true">
      <g transform="rotate(-4 36 28)">
        <rect x="22" y="6" width="28" height="42" rx="4" fill="#2b1d14" />
        <rect x="25" y="9" width="22" height="36" rx="2" fill="#ffefd2" />
        <rect x="27" y="12" width="18" height="18" rx="2" fill="#e7434f" />
        <circle cx="36" cy="21" r="5" fill="#ffffff" />
      </g>
      <path d="M12 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#e7434f" />
      <path d="M62 34l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#e7434f" />
    </svg>
  );
}

function IllustrationDecks() {
  return (
    <svg viewBox="0 0 72 56" className="h-16 w-24" aria-hidden="true">
      <rect x="18" y="6" width="36" height="46" rx="6" fill="#2b1d14" />
      <rect x="22" y="10" width="28" height="38" rx="4" fill="#e7434f" />
      <circle cx="36" cy="27" r="8" fill="#ffffff" />
      <path d="M28 27h16" stroke="#2b1d14" strokeWidth="3" />
      <circle cx="36" cy="27" r="3.5" fill="#2b1d14" />
      <rect x="26" y="40" width="20" height="4" rx="2" fill="#2b1d14" opacity="0.4" />
    </svg>
  );
}

function IllustrationArrivals() {
  return (
    <svg viewBox="0 0 72 56" className="h-16 w-24" aria-hidden="true">
      <path d="M14 20h44l-4 30H18z" fill="#e7434f" />
      <path d="M26 20c0-6 4-10 10-10s10 4 10 10" fill="none" stroke="#2b1d14" strokeWidth="3" />
      <rect x="14" y="20" width="44" height="7" fill="#2b1d14" />
      <circle cx="36" cy="36" r="7" fill="#ffffff" />
      <path d="M29 36h14" stroke="#e7434f" strokeWidth="2.5" />
    </svg>
  );
}

const offerings: Offering[] = [
  {
    title: "Graded Cards",
    copy: "Play your cards and pokémon evolutions with professionally graded cards.",
    icon: <IllustrationCards />,
  },
  {
    title: "Booster Packs",
    copy: "Plenty of every booster pack — moos and booster packs in stock.",
    icon: <IllustrationPacks />,
  },
  {
    title: "Singles Collection",
    copy: "Collected solution and comparisons of singles collection.",
    icon: <IllustrationSingles />,
  },
  {
    title: "Rare Holographics",
    copy: "Rare as your concerns and oncampioning cara holographics.",
    icon: <IllustrationHolo />,
  },
  {
    title: "Duelist Decks",
    copy: "Sometimes of Pokemorn's decks and Duelist decks.",
    icon: <IllustrationDecks />,
  },
  {
    title: "New Arrivals",
    copy: "New whora ciesis frolography asnails and new arrivals.",
    icon: <IllustrationArrivals />,
  },
];

export default function WlrServiceAreasGrid() {
  return (
    <section className="w-full bg-[#f5ead8] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {offerings.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-[10px] border-[1.5px] border-[#2b2118] bg-[#fdf6ec] p-3"
            >
              <div className="flex h-24 items-center justify-center rounded-[10px] bg-[#ffefd2]">
                {item.icon}
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-[15px] font-bold leading-tight text-[#2b2118]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[12px] leading-snug text-[#2b2118]/75">
                {item.copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
