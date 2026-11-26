import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "../../site-config";

type FooterLink = { label: string; href: string };

const navigationLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Services", href: "/services" },
  { label: "E Commerce / Sales", href: "/services/e-commerce-sales" },
  { label: "Service Areas", href: "/service-areas" },
];

const oregonColumn: string[] = [
  "Oregon",
  "Eugene",
  "Salem",
  "Portland",
  "Hillsboro",
];

const citiesColumn: string[] = [
  "Bend",
  "Beaverton",
  "Medford",
  "Springfield",
  "Corvallis",
];

const serviceAreas = [
  "Eugene",
  "Salem",
  "Portland",
  "Hillsboro",
  "Bend",
  "Beaverton",
  "Medford",
  "Springfield",
  "Corvallis",
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;
  const siteName = siteConfig.footer?.siteName ?? "Poki Cards";
  void serviceAreas;
  void contact;
  void siteName;

  return (
    <footer className="w-full bg-white border-t border-[#f0dcc0]">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[auto_1fr_auto] md:items-start">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#e7434f]">
              <Image
                src="/assets/brand/logo.png"
                alt="Poki Cards logo"
                width={28}
                height={28}
                className="h-7 w-7 object-contain"
              />
            </span>
            <span
              className="text-xl font-semibold tracking-tight text-[#2b1d14]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Poki Cards
            </span>
          </div>

          {/* Navigation column */}
          <nav aria-label="Footer navigation" className="md:justify-self-start md:ml-16">
            <ul className="flex flex-col gap-2 text-sm font-semibold text-[#2b1d14]">
              <li>
                <Link href="/" className="hover:text-[#e7434f] transition-colors">
                  Home
                </Link>
                <span className="mx-2 font-normal text-[#2b1d14]/60">·</span>
                <Link href="/about" className="hover:text-[#e7434f] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#e7434f] transition-colors">
                  Contact
                </Link>
                <span className="mx-2 font-normal text-[#2b1d14]/60">·</span>
                <Link href="/services" className="hover:text-[#e7434f] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services/e-commerce-sales"
                  className="hover:text-[#e7434f] transition-colors"
                >
                  E Commerce / Sales
                </Link>
              </li>
              <li>
                <Link href="/service-areas" className="hover:text-[#e7434f] transition-colors">
                  Service Areas
                </Link>
              </li>
            </ul>
          </nav>

          {/* Locations columns */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm font-semibold text-[#2b1d14] md:justify-self-end">
            <ul className="flex flex-col gap-2">
              {oregonColumn.map((city) => (
                <li key={city}>
                  <Link href="/contact" className="hover:text-[#e7434f] transition-colors">
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-col gap-2">
              {citiesColumn.map((city) => (
                <li key={city}>
                  <Link href="/contact" className="hover:text-[#e7434f] transition-colors">
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-[#f0dcc0]">
        <div className="mx-auto max-w-6xl px-6 py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#2b1d14]/80">
            Copyright © {new Date().getFullYear() === 2026 ? "2026" : "2026"} Poki Cards. All
            rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-[#2b1d14]/80">
            <span className="underline underline-offset-2">Terms</span>
            <span>/</span>
            <span className="underline underline-offset-2">Privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
