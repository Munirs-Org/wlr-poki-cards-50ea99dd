import Link from "next/link";

type Step = {
  numeral: string;
  title: string;
  description: string;
  icon: React.ReactNode;
};

const iconStroke = "none";
const iconInk = "#2b1d14";
const iconRed = "#e7434f";

function BrowseCardsIcon() {
  return (
    <svg viewBox="0 0 96 72" className="h-16 w-24" aria-hidden="true">
      {/* fanned cards */}
      <rect x="6" y="18" width="24" height="34" rx="3" fill="#ffffff" stroke={iconInk} strokeWidth="3" transform="rotate(-8 18 35)" />
      <rect x="26" y="14" width="24" height="34" rx="3" fill="#ffefd2" stroke={iconInk} strokeWidth="3" />
      <circle cx="38" cy="26" r="5" fill={iconRed} />
      <rect x="30" y="36" width="16" height="3" rx="1.5" fill={iconInk} opacity="0.6" />
      <rect x="30" y="41" width="12" height="3" rx="1.5" fill={iconInk} opacity="0.4" />
      <rect x="44" y="18" width="24" height="34" rx="3" fill="#ffffff" stroke={iconInk} strokeWidth="3" transform="rotate(8 56 35)" />
      {/* pointing hand */}
      <path
        d="M62 52c2-4 5-6 9-6l14 2c3 0 4 3 2 5l-6 8c-2 3-6 5-10 4l-9-3c-3-1-3-6 0-10z"
        fill="#ffffff"
        stroke={iconInk}
        strokeWidth="3"
      />
      <path d="M70 46l-2-8" stroke={iconInk} strokeWidth="3" strokeLinecap="round" fill={iconStroke} />
    </svg>
  );
}

function SelectFavoritesIcon() {
  return (
    <svg viewBox="0 0 96 72" className="h-16 w-24" aria-hidden="true">
      <rect x="16" y="12" width="26" height="38" rx="3" fill="#ffffff" stroke={iconInk} strokeWidth="3" transform="rotate(-6 29 31)" />
      <rect x="44" y="12" width="26" height="38" rx="3" fill="#ffefd2" stroke={iconInk} strokeWidth="3" transform="rotate(6 57 31)" />
      {/* star */}
      <path
        d="M48 26l4.7 9.5 10.5 1.5-7.6 7.4 1.8 10.4L48 49.8l-9.4 5 1.8-10.4-7.6-7.4 10.5-1.5z"
        fill={iconRed}
        stroke={iconInk}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RequestQuoteIcon() {
  return (
    <svg viewBox="0 0 96 72" className="h-16 w-24" aria-hidden="true">
      <rect x="14" y="12" width="52" height="40" rx="4" fill="#ffffff" stroke={iconInk} strokeWidth="3" />
      <rect x="14" y="12" width="52" height="10" rx="4" fill="#ffefd2" stroke={iconInk} strokeWidth="3" />
      <circle cx="28" cy="34" r="6" fill={iconRed} stroke={iconInk} strokeWidth="3" />
      <rect x="38" y="30" width="20" height="3" rx="1.5" fill={iconInk} opacity="0.6" />
      <rect x="38" y="36" width="14" height="3" rx="1.5" fill={iconInk} opacity="0.4" />
      <circle cx="72" cy="46" r="11" fill={iconRed} stroke={iconInk} strokeWidth="3" />
      <path d="M67 46l3.5 3.5 6-6" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill={iconStroke} />
    </svg>
  );
}

function ConfirmOrderIcon() {
  return (
    <svg viewBox="0 0 96 72" className="h-16 w-24" aria-hidden="true">
      <rect x="16" y="18" width="48" height="36" rx="3" fill="#ffffff" stroke={iconInk} strokeWidth="3" />
      <rect x="34" y="18" width="12" height="12" fill={iconRed} stroke={iconInk} strokeWidth="3" />
      <rect x="16" y="30" width="48" height="4" fill={iconInk} opacity="0.25" />
      <rect x="22" y="40" width="20" height="3" rx="1.5" fill={iconInk} opacity="0.5" />
      <rect x="22" y="46" width="14" height="3" rx="1.5" fill={iconInk} opacity="0.35" />
      <circle cx="72" cy="46" r="11" fill={iconRed} stroke={iconInk} strokeWidth="3" />
      <path d="M67 46l3.5 3.5 6-6" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill={iconStroke} />
    </svg>
  );
}

const steps: Step[] = [
  {
    numeral: "1.",
    title: "Browse Cards",
    description: "Explore our full range of Pokemon cards across every set and graded quality on the store.",
    icon: <BrowseCardsIcon />,
  },
  {
    numeral: "2.",
    title: "Select Favorites",
    description: "Pick out the singles, packs, or decks you want and note your preferred graded condition.",
    icon: <SelectFavoritesIcon />,
  },
  {
    numeral: "3.",
    title: "Request a Quote",
    description: "Send us a quote request to confirm availability and today's listed price for your picks.",
    icon: <RequestQuoteIcon />,
  },
  {
    numeral: "4.",
    title: "Confirm Order",
    description: "Lock in your quote and we complete your purchase with nationwide delivery.",
    icon: <ConfirmOrderIcon />,
  },
];

export default function HomeSteps() {
  return (
    <section className="w-full" style={{ backgroundColor: "#ffefd2" }}>
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step) => (
            <div key={step.title} className="flex flex-col items-start gap-4">
              <div className="flex items-end gap-3">
                <span
                  className="font-bold leading-none"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "clamp(3rem, 6vw, 4rem)",
                    color: iconInk,
                  }}
                >
                  {step.numeral}
                </span>
                <span className="pb-1">{step.icon}</span>
              </div>
              <h3
                className="text-lg font-bold"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: iconInk }}
              >
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: iconInk, opacity: 0.8 }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            href="/contact"
            className="rounded-full px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{
              backgroundColor: iconInk,
              borderRadius: "8px",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
