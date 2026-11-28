import Link from "next/link";

export default function ServicesCta() {
  return (
    <section className="w-full bg-[#ffefd2] py-14">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 text-center">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#2b1d14]">
          get a quote
        </h2>
        <p className="text-base leading-relaxed text-[#2b1d14]">
          Ready to find your next great card?
          <br />
          Let us know what you&apos;re looking for!
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-full bg-[#e7434f] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c93a45]"
        >
          get a quote
        </Link>
      </div>
    </section>
  );
}
