import Link from "next/link";

export default function HomeCta() {
  return (
    <section className="w-full bg-[#faf3e8] py-14">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center px-4">
        <h2 className="font-bold text-3xl text-[#1a1a1a]">get a quote</h2>
        <p className="mt-4 text-[#1a1a1a] text-sm leading-relaxed">
          Ready to find your next great card?
          <br />
          Let us know what you&apos;re looking for!
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-flex items-center rounded-full bg-[#2b2118] px-8 py-3 text-sm font-semibold text-[#fff7ea] transition-colors hover:bg-[#e63946]"
        >
          get a quote
        </Link>
      </div>
    </section>
  );
}
