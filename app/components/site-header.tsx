"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Services", href: "/services" },
  { label: "E Commerce / Sales", href: "/services/e-commerce-sales" },
  { label: "Service Areas", href: "/service-areas" },
];

const ALLOWED_HREFS = new Set(NAV_ITEMS.map((i) => i.href));

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const siteName = siteConfig.header?.siteName ?? "Poki Cards";
  const logoSrc = siteConfig.header?.logoImageSrc ?? "/assets/brand/logo.png";

  return (
    <header
      className="sticky top-0 z-50 isolate w-full border-b border-[#f0dcc0] bg-[#fff7ea] [transform:translateZ(0)]"
      style={{ height: 80 }}
    >
      <div className="mx-auto flex h-[80px] w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <img
            src={logoSrc}
            alt={`${siteName} logo`}
            className="h-9 w-9 object-contain"
            width={36}
            height={36}
          />
          <span className="font-display text-lg font-semibold tracking-tight text-[#2b1d14]">
            {siteName}
          </span>
        </Link>

        {/* Centered nav (desktop) */}
        <nav
          aria-label="Primary"
          className="hidden items-center lg:flex"
          style={{ position: "absolute", left: "50%", transform: "translateX(-50%)" }}
        >
          <ul className="flex items-center">
            {NAV_ITEMS.map((item, i) => (
              <li key={item.href} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden="true" className="px-2 text-xs text-[#2b1d14]/50">
                    ·
                  </span>
                )}
                <Link
                  href={item.href}
                  className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-[#e7434f] ${
                    pathname === item.href ? "text-[#e7434f]" : "text-[#2b1d14]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/contact"
            id="header__button-get-a-quote"
            className="hidden rounded-[9999px] bg-[#2b1d14] px-6 py-2.5 text-sm font-medium text-[#fff7ea] transition-colors hover:bg-[#e7434f] sm:inline-block"
          >
            get a quote
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#f0dcc0] bg-white text-[#2b1d14] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="absolute inset-x-0 top-full border-b border-[#f0dcc0] bg-[#fff7ea] shadow-lg lg:hidden">
          <nav aria-label="Mobile" className="px-4 py-4 sm:px-6">
            <ul className="flex flex-col divide-y divide-[#f0dcc0]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block py-3 text-sm font-medium ${
                      pathname === item.href ? "text-[#e7434f]" : "text-[#2b1d14]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-4 block rounded-[9999px] bg-[#2b1d14] px-6 py-2.5 text-center text-sm font-medium text-[#fff7ea] hover:bg-[#e7434f]"
            >
              get a quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
