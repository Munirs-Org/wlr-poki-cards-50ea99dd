import Link from "next/link";

export default function WlrServiceAreasCta() {
  return (
    <section className="w-full bg-[#2b2118] py-14">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 text-center">
        <h2 className="text-[26px] font-bold leading-[1.2] text-[#fdf6ec] sm:text-3xl">
          get a quote
        </h2>
        <p className="text-sm leading-[1.5] text-[#e9cfa3] sm:text-base">
          Ready to find your next great card?
          <br />
          Let us know what you&apos;re looking for!
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full bg-[#ffefd2] px-7 py-3 text-sm font-bold text-[#2b2118] transition-colors hover:bg-[#fdf6ec]"
        >
          get a quote
        </Link>
      </div>
    </section>
  );
}
