import Link from "next/link";

export default function WlrServiceAreasCta() {
  return (
    <section className="w-full bg-[#2b2118] py-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center px-4">
        <h2 className="font-bold text-white text-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          get a quote
        </h2>
        <p className="mt-2 text-sm text-[#fdf6ec] leading-relaxed">
          Ready to find your next great card?
          <br />
          Let us know what you&apos;re looking for!
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-flex items-center justify-center rounded-full bg-[#e7434f] px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d92b2b]"
        >
          get a quote
        </Link>
      </div>
    </section>
  );
}
