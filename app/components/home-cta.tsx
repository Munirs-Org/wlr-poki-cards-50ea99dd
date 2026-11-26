export default function HomeCta() {
  return (
    <section className="w-full bg-[#fff7ea] py-14">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#2b1d14]">
          get a quote
        </h2>
        <p className="mt-3 text-sm leading-6 text-[#2b1d14]">
          Ready to find your next great card?
          <br />
          Let us know what you&apos;re looking for!
        </p>
        <a
          href="/contact"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-[#2b1d14] px-7 py-3 text-sm font-semibold text-[#fff7ea] transition-colors hover:bg-[#e7434f]"
        >
          get a quote
        </a>
      </div>
    </section>
  );
}
