export default function WlrServiceAreasWhyChoose() {
  const highlights = [
    {
      title: "Nationwide Delivery",
      text: "We have our passion-matched delivery with precise, secure parcels in Nationwide Delivery.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#e7434f" strokeWidth="1.8" className="h-7 w-7">
          <path d="M1 8h13v9H1z" strokeLinejoin="round" />
          <path d="M14 11h4l3 3v3h-7z" strokeLinejoin="round" />
          <circle cx="5.5" cy="17.5" r="1.8" />
          <circle cx="17.5" cy="17.5" r="1.8" />
        </svg>
      ),
    },
    {
      title: "Verified Quality Grading",
      text: "Verified quality and raw condition, with high standards of quality.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#e7434f" strokeWidth="1.8" className="h-7 w-7">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5.5" />
          <path d="M9.5 12l1.8 1.8 3.4-3.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "Diverse Inventory",
      text: "Diverse inventory and comparative capability to supply collectors and duelist fans alike.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#e7434f" strokeWidth="1.8" className="h-7 w-7">
          <path d="M4 20V14" strokeLinecap="round" />
          <path d="M9 20V10" strokeLinecap="round" />
          <path d="M14 20V6" strokeLinecap="round" />
          <path d="M19 20V3" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: "Collector Expertise",
      text: "Collector expertise with locked-in knowledge of rare sets and collector trusts.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#e7434f" strokeWidth="1.8" className="h-7 w-7">
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20c1.2-3.5 3.8-5 7-5s5.8 1.5 7 5" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <section className="w-full bg-[#fdf6ec] py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_minmax(0,1.6fr)] md:px-8">
        {/* Left illustration cluster */}
        <div className="flex items-start justify-center lg:justify-start">
          <img
            src="/assets/wlr-service-areas-why-illustration.png"
            alt="Illustration of graded Pokemon cards, a delivery shield badge, and packed shipping boxes"
            loading="eager"
            decoding="async"
            className="w-full max-w-[280px] rounded-xl"
          />
        </div>

        {/* Middle intro */}
        <div>
          <h2 className="font-display text-[26px] font-bold leading-[1.2] text-[#2b2118] md:text-[28px]">
            Why Choose Poki Cards for Pokemon Card Sales/Ecommerce Oregon
          </h2>
          <p className="mt-5 text-[15px] leading-[1.6] text-[#2b2118]">
            We offer different illustrated Pokemon cards for Pokemon holo and Pokemon Card Sales/Ecommerce —
            from raw singles to verified graded quality, shipped across Oregon and nationwide.
          </p>
        </div>

        {/* Right 2x2 feature grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-1 md:col-span-2 lg:col-auto lg:grid-cols-2">
          {highlights.map((h) => (
            <div key={h.title} className="flex items-start gap-4">
              <div className="mt-0.5 shrink-0 rounded-full bg-[#fff7ea] p-2.5 ring-1 ring-[#f0dcc0]">
                {h.icon}
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-[#2b2118]">{h.title}</h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-[#5c4a3a]">{h.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
