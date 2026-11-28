import Link from "next/link";
import { siteConfig } from "../../site-config";

const navigationLinks = [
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

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact;
  const phone = contact?.phone;

  return (
    <footer className="w-full bg-white border-t border-[#f0dcc0]">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="flex items-start gap-3">
            <img
              src="/assets/brand/logo.png"
              alt="Poki Cards logo"
              className="h-10 w-10 object-contain"
            />
            <span className="font-display text-xl font-semibold text-[#2b1d14]">
              {siteConfig.footer?.siteName ?? siteConfig.header?.siteName}
            </span>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-2 gap-y-2 text-sm font-semibold text-[#2b1d14]">
              {navigationLinks.map((link, i) => (
                <li key={`${link.label}-${link.href}`} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true" className="text-[#2b1d14]">&middot;</span>}
                  <Link href={link.href} className="hover:text-[#e7434f] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Locations */}
          <div>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm font-semibold text-[#2b1d14]">
              {locations.map((city) => (
                <li key={city}>{city}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-[#f0dcc0]">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#2b1d14]">
            Copyright &copy; {siteConfig.footer?.siteName ?? "Poki Cards"}. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-[#2b1d14]">
            <span>Terms /</span>
            <Link href="/contact" className="underline hover:text-[#e7434f] transition-colors">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
