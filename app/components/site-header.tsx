"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

const siteName = siteConfig.header?.siteName ?? siteConfig.footer?.siteName ?? "Poki Cards";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 isolate border-b border-[#f0dcc0]"
      style={{
        background: "#fff7ea",
        transform: "translateZ(0)",
        height: 80,
      }}
    >
      <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-md bg-[#e7434f]"
            aria-hidden="true"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="4" y="3" width="12" height="14" rx="2" fill="#fff7ea" />
              <rect x="7" y="6" width="6" height="4" rx="1" fill="#2b1d14" />
              <rect x="7" y="12" width="6" height="2" rx="1" fill="#e7434f" />
            </svg>
          </span>
          <span className="font-[family-name:var(--font-display,var(--font-body))] text-lg font-semibold tracking-tight text-[#2b1d14]">
            {siteName}
          </span>
        </Link>

        {/* Centered nav (desktop) */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors ${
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
        <div className="hidden shrink-0 md:block">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-[#2b1d14] px-5 py-2.5 text-sm font-medium text-[#fff7ea] transition-colors hover:bg-[#e7434f]"
          >
            get a quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#2b1d14] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-[#f0dcc0] bg-[#fff7ea] md:hidden">
          <nav className="flex flex-col px-4 py-3" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                  pathname === item.href
                    ? "text-[#e7434f]"
                    : "text-[#2b1d14] hover:bg-[#ffefd2]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#2b1d14] px-5 py-2.5 text-sm font-medium text-[#fff7ea]"
            >
              get a quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
