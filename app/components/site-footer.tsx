import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "../../site-config";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Services", href: "/services" },
  { label: "E Commerce / Sales", href: "/services/e-commerce-sales" },
  { label: "Service Areas", href: "/service-areas" },
];

const locations = [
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

const half = Math.ceil(locations.length / 2);
const colA = locations.slice(0, half);
const colB = locations.slice(half);

export default function SiteFooter() {
  const siteName = siteConfig.footer?.siteName ?? siteConfig.header?.siteName ?? "Poki Cards";

  return (
    <footer className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[auto_1fr_auto] md:items-start">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/assets/brand/logo.png"
              alt="Poki Cards logo"
              width={40}
              height={40}
              className="h-10 w-10 rounded-md object-contain"
            />
            <span className="font-display text-xl font-bold text-[#2b1d14]">
              {siteName}
            </span>
          </Link>

          {/* Navigation */}
          <nav aria-label="Footer" className="md:justify-self-start md:pl-16">
            <ul className="flex flex-wrap gap-x-2 gap-y-2 text-sm font-medium text-[#2b1d14]">
              {navLinks.map((link, i) => (
                <li key={`${link.label}-${i}`} className="flex items-center gap-2">
                  <Link href={link.href} className="hover:text-[#e7434f]">
                    {link.label}
                  </Link>
                  {i < navLinks.length - 1 && i % 2 === 0 ? (
                    <span className="text-[#2b1d14]">·</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          {/* Locations */}
          <div className="grid grid-cols-2 gap-x-10">
            <ul className="space-y-1 text-sm font-medium text-[#2b1d14]">
              {colA.map((loc) => (
                <li key={loc}>{loc}</li>
              ))}
            </ul>
            <ul className="space-y-1 text-sm font-medium text-[#2b1d14]">
              {colB.map((loc) => (
                <li key={loc}>{loc}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-[#f0dcc0]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-6 py-4 text-xs text-[#2b1d14] sm:flex-row sm:items-center">
          <p>&copy; 2026 {siteName}. All rights reserved.</p>
          <p>
            <Link href="/about" className="underline hover:text-[#e7434f]">
              Terms
            </Link>{" "}
            /{" "}
            <Link href="/about" className="underline hover:text-[#e7434f]">
              Privacy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
