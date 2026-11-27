import Link from "next/link";
import { siteConfig } from "../../site-config";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Services", href: "/services" },
  { label: "E Commerce / Sales", href: "/services/e-commerce-sales" },
  { label: "Service Areas", href: "/service-areas" },
];

const citiesColOne = ["Oregon", "Eugene", "Salem", "Portland", "Hillsboro"];
const citiesColTwo = ["Bend", "Beaverton", "Medford", "Springfield", "Corvallis"];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;

  return (
    <footer className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr_1fr]">
          {/* Brand */}
          <div className="flex items-start gap-3">
            <img
              src="/brand/logo.png"
              alt="Poki Cards Logo"
              className="h-10 w-10 object-contain"
            />
            <span className="font-[family-name:var(--font-display,_'Space_Grotesk')] text-xl font-bold text-[#2b1d14]">
              {siteConfig.header?.siteName ?? "Poki Cards"}
            </span>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-3 gap-y-2 text-sm font-semibold text-[#2b1d14]">
              {navLinks.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <Link href={link.href} className="hover:text-[#e7434f]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Locations + contact */}
          <div className="grid grid-cols-2 gap-8 md:col-span-1">
            <ul className="space-y-1 text-sm font-semibold text-[#2b1d14]">
              {citiesColOne.map((city) => (
                <li key={city}>
                  <Link href="/contact" className="hover:text-[#e7434f]">
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-1 text-sm font-semibold text-[#2b1d14]">
              {citiesColTwo.map((city) => (
                <li key={city}>
                  <Link href="/contact" className="hover:text-[#e7434f]">
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {contact ? (
          <div className="mt-8 space-y-1 text-sm text-[#2b1d14]/80">
            {contact.phone ? (
              <p>
                <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className="hover:text-[#e7434f]">
                  {contact.phone}
                </a>
              </p>
            ) : null}
            {contact.email ? (
              <p>
                <a href={`mailto:${contact.email}`} className="hover:text-[#e7434f]">
                  {contact.email}
                </a>
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="border-t border-[#f0dcc0]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-[#2b1d14]/80">
          <p>{siteConfig.footer?.legal ?? "© 2026 Poki Cards. All rights reserved."}</p>
          <p>Serving fans, collectors and duelists nationwide.</p>
        </div>
      </div>
    </footer>
  );
}
