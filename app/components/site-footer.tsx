import Link from "next/link";
import { siteConfig } from "../../site-config";

const navLinks: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Services", href: "/services" },
  { label: "E Commerce / Sales", href: "/services/e-commerce-sales" },
  { label: "Service Areas", href: "/service-areas" },
];

const locationsColumnOne: { label: string; href: string }[] = [
  { label: "Oregon", href: "/service-areas" },
  { label: "Eugene", href: "/contact" },
  { label: "Salem", href: "/contact" },
  { label: "Portland", href: "/contact" },
  { label: "Hillsboro", href: "/contact" },
];

const locationsColumnTwo: { label: string; href: string }[] = [
  { label: "Bend", href: "/contact" },
  { label: "Beaverton", href: "/contact" },
  { label: "Medford", href: "/contact" },
  { label: "Springfield", href: "/contact" },
  { label: "Corvallis", href: "/contact" },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;
  const phone = contact?.phone;
  const email = contact?.email;

  return (
    <footer className="w-full bg-white border-t border-[#f0dcc0]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
                alt="Poki Cards logo"
                className="h-10 w-10 object-contain"
              />
              <span className="font-display text-2xl font-bold text-[#2b1d14]">
                {siteConfig.footer?.siteName ?? "Poki Cards"}
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <li key={`${link.href}-${i}`}>
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-[#2b1d14] hover:text-[#e7434f] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Locations */}
          <div className="md:col-span-4">
            <div className="grid grid-cols-2 gap-x-8">
              <ul className="flex flex-col gap-2">
                {locationsColumnOne.map((loc) => (
                  <li key={loc.label}>
                    <Link
                      href={loc.href}
                      className="text-sm font-medium text-[#2b1d14] hover:text-[#e7434f] transition-colors"
                    >
                      {loc.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="flex flex-col gap-2">
                {locationsColumnTwo.map((loc) => (
                  <li key={loc.label}>
                    <Link
                      href={loc.href}
                      className="text-sm font-medium text-[#2b1d14] hover:text-[#e7434f] transition-colors"
                    >
                      {loc.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {(phone || email) && (
              <div className="mt-6 flex flex-col gap-1">
                {phone && (
                  <a
                    href={`tel:${phone.replace(/[^0-9]/g, "")}`}
                    className="text-sm font-medium text-[#2b1d14] hover:text-[#e7434f] transition-colors"
                  >
                    {phone}
                  </a>
                )}
                {email && (
                  <span className="text-sm text-[#2b1d14]">{email}</span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-[#f0dcc0]">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <p className="text-xs text-[#2b1d14]">
            {siteConfig.footer?.legal ?? "© 2026 Poki Cards. All rights reserved."}
          </p>
          <Link
            href="/contact"
            className="text-xs text-[#2b1d14] underline underline-offset-2 hover:text-[#e7434f] transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
