import Link from "next/link";

export default function ServicesCta() {
  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#fdf3e3" }}
      aria-labelledby="services-cta-heading"
    >
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <h2
          id="services-cta-heading"
          className="text-2xl font-bold tracking-tight md:text-3xl"
          style={{ color: "#1a1a1a" }}
        >
          <Link
            href="/contact"
            className="hover:opacity-80 transition-opacity"
          >
            get a quote
          </Link>
        </h2>
        <p
          className="mt-4 text-sm leading-relaxed"
          style={{ color: "#1a1a1a" }}
        >
          Ready to find your next great card?
          <br />
          Let us know what you&apos;re looking for!
        </p>
      </div>
    </section>
  );
}
