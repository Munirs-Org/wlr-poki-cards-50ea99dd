import Link from "next/link";

export default function HomeCta() {
  return (
    <section className="w-full bg-[#ffefd2]">
      <div className="mx-auto max-w-3xl px-6 py-14 text-center">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#2b1d14]">
          get a quote
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-[#2b1d14]/80">
          Ready to find your next great card?
          <br />
          Let us know what you&apos;re looking for!
        </p>
        <div className="mt-7">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#2b1d14] px-8 py-3 text-sm font-semibold text-[#fff7ea] transition-colors hover:bg-[#1a1210]"
          >
            get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
