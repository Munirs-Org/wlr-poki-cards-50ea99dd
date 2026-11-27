"use client";

import { useState } from "react";
import { Mail, Truck } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <section
      id="contact-form"
      className="w-full bg-[#fff7ea] py-16"
      aria-labelledby="contact-form-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="contact-form-heading"
          className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#2b1d14] sm:text-[30px]"
        >
          Connect with Poki Cards — Contact Poki Cards
        </h2>

        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          {/* Left: form */}
          <form
            className="w-full"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            noValidate={false}
          >
            <div className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                aria-label="Name"
                required
                className="w-full rounded-[8px] border border-[#2b1d14] bg-white px-4 py-3 text-base text-[#2b1d14] placeholder:text-[#2b1d14]/60 focus:outline-none focus:ring-2 focus:ring-[#e7434f]"
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                aria-label="Email Address"
                required
                className="w-full rounded-[8px] border border-[#2b1d14] bg-white px-4 py-3 text-base text-[#2b1d14] placeholder:text-[#2b1d14]/60 focus:outline-none focus:ring-2 focus:ring-[#e7434f]"
              />
              <textarea
                name="message"
                placeholder="Message"
                aria-label="Message"
                rows={5}
                required
                className="w-full resize-y rounded-[8px] border border-[#2b1d14] bg-white px-4 py-3 text-base text-[#2b1d14] placeholder:text-[#2b1d14]/60 focus:outline-none focus:ring-2 focus:ring-[#e7434f]"
              />
            </div>
            <button
              type="submit"
              className="mt-6 w-full rounded-[8px] bg-[#e7434f] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#d13a45] focus:outline-none focus:ring-2 focus:ring-[#e7434f] focus:ring-offset-2"
            >
              send message
            </button>
            {sent && (
              <p className="mt-4 text-sm font-medium text-[#e7434f]" role="status">
                Thanks! Your message has been noted — we&apos;ll get back to you shortly.
              </p>
            )}
          </form>

          {/* Right: verified contact details */}
          <div className="w-full">
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#2b1d14] sm:text-[28px]">
              Verified Contact Details
            </h3>
            <ul className="mt-6 space-y-6">
              <li className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] text-[#e7434f]"
                >
                  <Mail className="h-7 w-7" strokeWidth={2} />
                </span>
                <p className="text-base leading-relaxed text-[#2b1d14]">
                  Email:{" "}
                  <a
                    href="mailto:admin@pokicards.com"
                    className="text-[#2b1d14] underline decoration-[#e7434f] underline-offset-2 hover:text-[#e7434f]"
                  >
                    admin@pokicards.com
                  </a>
                </p>
              </li>
              <li className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] text-[#e7434f]"
                >
                  <Truck className="h-7 w-7" strokeWidth={2} />
                </span>
                <p className="text-base leading-relaxed text-[#2b1d14]">
                  Nationwide Delivery across the US — quotes handled on Poki
                  Cards&apos; system.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
