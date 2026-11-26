"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Services", href: "/services" },
  { label: "E Commerce / Sales", href: "/services/e-commerce-sales" },
  { label: "Service Areas", href: "/service-areas" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const siteName = siteConfig.header?.siteName ?? "Poki Cards";

  return (
    <header
      className="sticky top-0 z-50 isolate [transform:translateZ(0)] w-full border-b border-[#f0dcc0]"
      style={{ backgroundColor: "#fff7ea" }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label={`${siteName} home`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/brand/logo.png"
            alt="Poki Cards logo"
            className="h-9 w-9 object-contain"
          />
          <span className="font-display text-xl font-semibold tracking-tight text-[#2b1d14]">
            {siteName}
          </span>
        </Link>

        {/* Center nav (desktop) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[#e7434f]"
                    : "text-[#2b1d14] hover:text-[#e7434f]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-[#2b1d14] px-5 py-2.5 text-sm font-medium text-[#fff7ea] transition-colors hover:bg-[#e7434f] sm:inline-flex"
          >
            get a quote
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#f0dcc0] text-[#2b1d14] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-[#f0dcc0] bg-[#fff7ea] lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col px-4 py-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                  pathname === item.href
                    ? "text-[#e7434f]"
                    : "text-[#2b1d14] hover:text-[#e7434f]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-[#2b1d14] px-5 py-2.5 text-center text-sm font-medium text-[#fff7ea]"
            >
              get a quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
