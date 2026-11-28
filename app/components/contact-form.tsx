"use client";

import { useState } from "react";
import { Mail, Phone, Truck } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  const inputClass =
    "w-full rounded-lg border border-[#2b1d14] bg-[#ffefd2] px-4 py-3 text-base text-[#2b1d14] placeholder:text-[#2b1d14]/60 focus:outline-none focus:ring-2 focus:ring-[#e7434f]";

  return (
    <section id="contact-form" className="w-full bg-[#fff7ea]">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2 className="text-3xl font-bold text-[#2b1d14] md:text-[30px] md:leading-[1.2]">
          Connect with Poki Cards — Contact Poki Cards
        </h2>

        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          {/* Form card (left) */}
          <div className="rounded-xl border border-[#f0dcc0] bg-white p-6 shadow-sm md:p-8">
            {submitted ? (
              <div className="py-10 text-center">
                <p className="text-xl font-bold text-[#2b1d14]">
                  Quote request received!
                </p>
                <p className="mt-2 text-base text-[#2b1d14]/80">
                  Thank you — our team will reply with availability and
                  current-date pricing shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="cf-name"
                    className="sr-only"
                  >
                    Name
                  </label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="cf-email" className="sr-only">
                    Email Address
                  </label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    required
                    placeholder="Email Address"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="cf-message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="cf-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Message — tell us the cards you're interested in and your preferred graded quality"
                    className={`${inputClass} resize-y`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#e7434f] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#d13541] focus:outline-none focus:ring-2 focus:ring-[#2b1d14]"
                >
                  send message
                </button>
              </form>
            )}
          </div>

          {/* Verified contact details (right) */}
          <div>
            <h3 className="text-2xl font-bold text-[#2b1d14] md:text-[28px]">
              Verified Contact Details
            </h3>
            <ul className="mt-6 space-y-5">
              <li className="flex items-start gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#e7434f]/10 text-[#e7434f]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-base text-[#2b1d14]">
                  Email:{" "}
                  <a
                    href="mailto:admin@pokicards.com"
                    className="font-medium underline decoration-[#e7434f] underline-offset-2 hover:text-[#e7434f]"
                  >
                    admin@pokicards.com
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#e7434f]/10 text-[#e7434f]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-base text-[#2b1d14]">
                  Phone:{" "}
                  <a
                    href="tel:+11234123123"
                    className="font-medium underline decoration-[#e7434f] underline-offset-2 hover:text-[#e7434f]"
                  >
                    1234 123 1234
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#e7434f]/10 text-[#e7434f]">
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-base text-[#2b1d14]">
                  Nationwide Delivery across the US — quote requests are
                  handled directly on Poki Cards&apos; system, with
                  availability and current-date pricing confirmed by our team.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
