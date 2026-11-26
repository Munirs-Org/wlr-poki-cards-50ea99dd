"use client";

import { useState } from "react";
import { Mail, Truck } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <section className="w-full bg-[#fff7ea]">
      <div className="mx-auto w-full max-w-5xl px-6 py-12 md:py-16">
        <h2
          className="text-[#2b1d14]"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "30px",
            fontWeight: 700,
            lineHeight: 1.2,
          }}
        >
          Connect with Poki Cards — Contact Poki Cards
        </h2>

        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          {/* Left: form */}
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label className="sr-only" htmlFor="cf-name">
              Name
            </label>
            <input
              id="cf-name"
              name="name"
              type="text"
              required
              placeholder="Name"
              className="w-full rounded-[8px] border border-[#2b1d14] bg-transparent px-4 py-3 text-[16px] text-[#2b1d14] placeholder:text-[#2b1d14]/70 focus:outline-none focus:ring-2 focus:ring-[#e7434f]"
            />
            <label className="sr-only" htmlFor="cf-email">
              Email Address
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              required
              placeholder="Email Address"
              className="w-full rounded-[8px] border border-[#2b1d14] bg-transparent px-4 py-3 text-[16px] text-[#2b1d14] placeholder:text-[#2b1d14]/70 focus:outline-none focus:ring-2 focus:ring-[#e7434f]"
            />
            <label className="sr-only" htmlFor="cf-message">
              Message
            </label>
            <textarea
              id="cf-message"
              name="message"
              required
              rows={5}
              placeholder="Message"
              className="w-full rounded-[8px] border border-[#2b1d14] bg-transparent px-4 py-3 text-[16px] text-[#2b1d14] placeholder:text-[#2b1d14]/70 focus:outline-none focus:ring-2 focus:ring-[#e7434f]"
            />
            <button
              type="submit"
              className="w-full rounded-[8px] bg-[#e7434f] px-4 py-3 text-[16px] font-semibold text-white transition-colors hover:bg-[#d13a46] focus:outline-none focus:ring-2 focus:ring-[#2b1d14]"
            >
              send message
            </button>
            {sent && (
              <p className="text-[15px] text-[#2b1d14]">
                Thanks — your message was sent. We&apos;ll get back to you with
                availability and current pricing.
              </p>
            )}
          </form>

          {/* Right: verified contact details */}
          <div>
            <h3
              className="text-[#2b1d14]"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "26px",
                fontWeight: 700,
                lineHeight: 1.2,
              }}
            >
              Verified Contact Details
            </h3>
            <ul className="mt-6 flex flex-col gap-6">
              <li className="flex items-start gap-4">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px]"
                  style={{ backgroundColor: "#e7434f" }}
                  aria-hidden="true"
                >
                  <Mail className="h-6 w-6 text-white" />
                </span>
                <span className="text-[16px] leading-[1.5] text-[#2b1d14]">
                  Email:
                  <br />
                  <a
                    href="mailto:admin@pokicards.com"
                    className="hover:text-[#e7434f]"
                  >
                    contact@pokicards.com
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px]"
                  style={{ backgroundColor: "#e7434f" }}
                  aria-hidden="true"
                >
                  <Truck className="h-6 w-6 text-white" />
                </span>
                <span className="text-[16px] leading-[1.5] text-[#2b1d14]">
                  Nationwide Delivery across the US — quotes handled on Poki
                  Cards&apos; system.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
