import Link from "next/link";
import { Package, Sparkles } from "lucide-react";

export default function ECommerceCta() {
  return (
    <section
      id="e-commerce-cta"
      className="w-full bg-[#1a1410] text-[#fff7ea]"
      aria-labelledby="e-commerce-cta-heading"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="max-w-2xl">
          <h2
            id="e-commerce-cta-heading"
            className="font-bold text-2xl leading-tight md:text-[28px]"
          >
            Ready to Build Your Collection?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#fff7ea]/85">
            Our team is standing by to help you find the graded cards and
            booster packs you&apos;ve been looking for. Request a quote today to
            get personalized assistance and complete your purchase securely.
          </p>
        </div>

        <div
          className="region e-commerce-cta-illustration flex w-full flex-col items-stretch gap-3 md:w-auto md:flex-row md:items-center"
          aria-hidden="false"
        >
          {/* booster-pack illustration accents */}
          <span className="hidden shrink-0 md:inline-flex" aria-hidden="true">
            <span className="relative inline-flex h-11 w-9 items-center justify-center rounded-md border border-[#3a2d20] bg-[#2b2118]">
              <Package className="h-5 w-5 text-[#e2493b]" strokeWidth={1.75} />
              <Sparkles className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 text-[#e2493b]" />
            </span>
          </span>

          <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#e2493b] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c93e31]"
            >
              Get a Quote
            </Link>
            <Link
              href="/inventory"
              className="inline-flex items-center justify-center rounded-full border border-[#fff7ea]/70 px-6 py-3 text-sm font-semibold text-[#fff7ea] transition-colors hover:bg-[#fff7ea]/10"
            >
              Browse Inventory
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
