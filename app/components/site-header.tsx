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

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const siteName = siteConfig?.header?.siteName || "Poki Cards";
  const logoSrc = siteConfig?.header?.logoImageSrc || "/assets/brand/logo.png";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className="sticky top-0 z-50 isolate w-full border-b border-[#f0dcc0] bg-[#fff7ea]/95 backdrop-blur supports-[backdrop-filter]:bg-[#fff7ea]/85"
      style={{ transform: "translateZ(0)" }}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label={`${siteName} home`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt={`${siteName} logo`}
            className="h-9 w-9 object-contain"
          />
          <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#2b1d14]">
            {siteName}
          </span>
        </Link>

        {/* Center nav — desktop */}
        <nav
          aria-label="Primary"
          className="hidden flex-1 items-center justify-center lg:flex"
        >
          <ul className="flex items-center gap-1.5">
            {NAV_ITEMS.map((item, index) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href} className="flex items-center">
                  <Link
                    href={item.href}
                    className={`rounded-md px-2 py-1.5 text-sm font-medium transition-colors hover:text-[#e7434f] ${
                      active ? "text-[#e7434f]" : "text-[#2b1d14]"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {index < NAV_ITEMS.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="ml-1.5 text-[#2b1d14]/40"
                    >
                      ·
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* CTA — desktop */}
        <div className="hidden shrink-0 lg:block">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-[#2b1d14] px-5 py-2.5 text-sm font-semibold text-[#fff7ea] transition-colors hover:bg-[#111315]"
          >
            get a quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#2b1d14] hover:bg-[#ffefd2] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open ? (
        <div id="mobile-nav" className="border-t border-[#f0dcc0] bg-[#fff7ea] lg:hidden">
          <nav aria-label="Mobile" className="px-4 py-3">
            <ul className="flex flex-col divide-y divide-[#f0dcc0]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-3 text-base font-medium text-[#2b1d14] hover:text-[#e7434f]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-3 mb-2 inline-flex w-full items-center justify-center rounded-full bg-[#2b1d14] px-5 py-3 text-sm font-semibold text-[#fff7ea] hover:bg-[#111315]"
            >
              get a quote
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
