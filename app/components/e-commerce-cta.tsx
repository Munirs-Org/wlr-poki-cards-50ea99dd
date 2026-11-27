import Link from "next/link";

export default function ECommerceCta() {
  return (
    <section className="w-full bg-[#1a1410] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="md:max-w-xl">
          <h2 className="text-[26px] font-bold leading-tight text-white md:text-[28px]">
            Ready to Build Your Collection?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#e8ddd0]">
            Our team is standing by to help you find the graded cards and
            booster packs you&apos;ve been looking for. Request a quote today to
            get personalized assistance and complete your purchase securely.
          </p>
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#e2493b] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d13d30]"
          >
            Get a Quote
          </Link>
          <Link
            href="/services/e-commerce-sales"
            className="inline-flex items-center justify-center rounded-full border border-white px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Browse Inventory
          </Link>
        </div>
      </div>
    </section>
  );
}
