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
      className="sticky top-0 z-50 isolate [transform:translateZ(0)] w-full border-b"
      style={{ backgroundColor: "#fff7ea", borderColor: "#f0dcc0" }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/brand/logo.png"
            alt="Poki Cards logo"
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span
            className="text-xl font-semibold tracking-tight"
            style={{ color: "#2b1d14", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {siteName}
          </span>
        </Link>

        {/* Center nav (desktop) */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-[#e7434f]"
                style={{ color: active ? "#e7434f" : "#2b1d14" }}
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
            className="hidden shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:inline-flex"
            style={{ backgroundColor: "#2b1d14", borderRadius: "9999px" }}
          >
            get a quote
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border lg:hidden"
            style={{ borderColor: "#f0dcc0", color: "#2b1d14" }}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          className="border-t lg:hidden"
          style={{ borderColor: "#f0dcc0", backgroundColor: "#fff7ea" }}
        >
          <nav className="flex flex-col px-4 py-3" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm font-medium"
                style={{ color: "#2b1d14" }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 mb-3 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-white"
              style={{ backgroundColor: "#e7434f" }}
            >
              get a quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
