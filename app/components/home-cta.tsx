import Link from "next/link";

export default function HomeCta() {
  return (
    <section className="w-full bg-[#ffefd2] py-14">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full bg-[#2b2118] px-8 py-3 font-[family-name:var(--font-display)] text-base font-bold text-white transition-colors hover:bg-[#e7434f]"
        >
          get a quote
        </Link>
        <p className="mt-4 font-[family-name:var(--font-body)] text-sm leading-relaxed text-[#2b1d14]">
          Ready to find your next great card?
          <br />
          Let us know what you&apos;re looking for!
        </p>
      </div>
    </section>
  );
}
