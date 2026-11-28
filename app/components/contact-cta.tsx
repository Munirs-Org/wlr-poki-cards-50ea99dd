import Link from "next/link";

export default function ContactCta() {
  return (
    <section className="w-full bg-[#ffefd2] py-14">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <h2 className="text-[28px] font-bold leading-tight text-[#2b1d14] sm:text-[30px]">
          Get a quote
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#2b1d14]">
          Ready to find your next great card? Let us know what you&apos;re
          looking for — we&apos;ll confirm availability and the current date
          price for you.
        </p>
        <Link
          href="/contact#quote-form"
          className="mt-6 inline-flex items-center rounded-lg bg-[#2b1d14] px-7 py-3 text-base font-semibold text-[#fff7ea] transition-colors hover:bg-[#e7434f]"
        >
          Request a quote
        </Link>
      </div>
    </section>
  );
}
