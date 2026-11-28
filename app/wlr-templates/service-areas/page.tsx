import type { Metadata } from "next";
import Link from "next/link";
import WlrTemplatesHero from "../../components/wlr-templates-hero";
import WlrTemplatesGrid from "../../components/wlr-templates-grid";
import WlrTemplatesStepsFaq from "../../components/wlr-templates-steps-faq";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Service Areas by Poki Cards — Center",
  description:
    "Discover wlr templates/service areas by Poki. Serving clients with reliable poki cards solutions and verified quality standards in Eugene. Call today.",
  keywords: ["wlr templates/service areas", "Poki Cards", "Pokemon Card Sales/Ecommerce Oregon"],
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <>
      <section className="w-full" style={{ backgroundColor: "#f5ead8" }}>
        <WlrTemplatesHero />
      </section>

      <section className="w-full" style={{ backgroundColor: "#f5ead8" }}>
        <WlrTemplatesGrid />
      </section>

      <section className="w-full" style={{ backgroundColor: "#f5ead8" }}>
        <WlrTemplatesStepsFaq />
      </section>

      <section className="w-full py-14 px-6 text-center" style={{ backgroundColor: "#2b2118" }}>
        <h2 className="font-bold text-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#fdf6ec" }}>
          get a quote
        </h2>
        <p className="mt-2 text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: "#e9cfa3" }}>
          Ready to find your next great card?
        </p>
        <p className="text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: "#e9cfa3" }}>
          Let us know what you&apos;re looking for!
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-full px-8 py-3 text-sm font-semibold transition-colors hover:opacity-90"
          style={{
            backgroundColor: "#d92b2b",
            color: "#fdf6ec",
            borderRadius: "999px",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          get a quote
        </Link>
      </section>
    </>
  );
}