"use client";

import { useState } from "react";
import { Mail, Truck } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <section className="w-full bg-[#fff7ea] py-16">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-10 text-3xl font-bold leading-tight text-[#2b1d14]">
          Connect with Poki Cards — Contact Poki Cards
        </h2>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          {/* Left: form */}
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label className="sr-only" htmlFor="contact-name">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="Name"
              className="w-full rounded-[6px] border border-[#f0dcc0] bg-[#fffdf6] px-4 py-3 text-[#2b1d14] placeholder-[#2b1d14]/70 outline-none focus:border-[#e7434f]"
            />
            <label className="sr-only" htmlFor="contact-email">
              Email Address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="Email Address"
              className="w-full rounded-[6px] border border-[#f0dcc0] bg-[#fffdf6] px-4 py-3 text-[#2b1d14] placeholder-[#2b1d14]/70 outline-none focus:border-[#e7434f]"
            />
            <label className="sr-only" htmlFor="contact-message">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              placeholder="Message"
              className="w-full rounded-[6px] border border-[#f0dcc0] bg-[#fffdf6] px-4 py-3 text-[#2b1d14] placeholder-[#2b1d14]/70 outline-none focus:border-[#e7434f]"
            />
            <button
              type="submit"
              className="w-full rounded-[8px] bg-[#e7434f] px-6 py-3 text-white transition-colors hover:bg-[#d43a45]"
            >
              send message
            </button>
            {sent && (
              <p
                role="status"
                className="rounded-[6px] border border-[#f0dcc0] bg-[#ffefd2] px-4 py-3 text-sm text-[#2b1d14]"
              >
                Thanks — your message has been sent. We&apos;ll reply with
                availability and current pricing shortly.
              </p>
            )}
          </form>

          {/* Right: verified contact details */}
          <div>
            <h3 className="mb-6 text-3xl font-bold leading-tight text-[#2b1d14]">
              Verified Contact Details
            </h3>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#e7434f] text-white">
                  <Mail className="h-5 w-5" />
                </span>
                <p className="text-[#2b1d14]">
                  Email:{" "}
                  <a
                    href="mailto:contact@pokicards.com"
                    className="hover:underline"
                  >
                    contact@pokicards.com
                  </a>
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#e7434f] text-white">
                  <Truck className="h-5 w-5" />
                </span>
                <p className="text-[#2b1d14]">
                  Nationwide Delivery across the US — quotes handled on
                  brand&apos;s system.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
