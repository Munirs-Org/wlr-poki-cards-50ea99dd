"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, Truck } from "lucide-react";

const inputClasses =
  "w-full rounded-[8px] border border-[#f0dcc0] bg-[#ffefd2] px-4 py-3 text-[16px] text-[#2b1d14] placeholder:text-[#2b1d14]/60 focus:outline-none focus:ring-2 focus:ring-[#e7434f]/40";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="w-full bg-[#fff7ea] py-16">
      <div className="mx-auto w-full max-w-6xl px-6">
        <h2 className="text-[30px] font-bold leading-[1.2] text-[#2b1d14]">
          Connect with Poki Cards — Contact Poki Cards
        </h2>

        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          {/* Quote / availability inquiry form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-[12px] border border-[#f0dcc0] bg-white p-6 shadow-sm"
          >
            {submitted ? (
              <div className="rounded-[8px] border border-[#f0dcc0] bg-[#ffefd2] p-6 text-center">
                <p className="text-[18px] font-bold text-[#2b1d14]">
                  Request received
                </p>
                <p className="mt-2 text-[16px] leading-[1.5] text-[#2b1d14]/80">
                  Thanks for reaching out to Poki Cards. We&apos;ll review your
                  inquiry and reply with current availability and today&apos;s
                  price shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-[8px] bg-[#2b1d14] px-5 py-2 text-[16px] font-semibold text-white hover:bg-[#111315]"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1 block text-[14px] font-semibold text-[#2b1d14]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1 block text-[14px] font-semibold text-[#2b1d14]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-phone"
                    className="mb-1 block text-[14px] font-semibold text-[#2b1d14]"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="Your phone number"
                    className={inputClasses}
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-card"
                    className="mb-1 block text-[14px] font-semibold text-[#2b1d14]"
                  >
                    Card / Set of interest
                  </label>
                  <input
                    id="contact-card"
                    name="card"
                    type="text"
                    placeholder="e.g. Charizard, or a specific set"
                    className={inputClasses}
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-graded"
                    className="mb-1 block text-[14px] font-semibold text-[#2b1d14]"
                  >
                    Graded quality preference
                  </label>
                  <select
                    id="contact-graded"
                    name="graded"
                    className={`${inputClasses} appearance-none`}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a graded quality
                    </option>
                    <option value="raw">Raw / ungraded</option>
                    <option value="psa">PSA graded</option>
                    <option value="bgs">BGS graded</option>
                    <option value="cgc">CGC graded</option>
                    <option value="any">No preference</option>
                  </select>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="mb-1 block text-[14px] font-semibold text-[#2b1d14]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell us what you're looking for and we'll quote availability and today's price."
                    className={`${inputClasses} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full rounded-[8px] bg-[#e7434f] px-6 py-3 text-[16px] font-semibold text-white hover:bg-[#d03a45]"
                >
                  send message
                </button>
              </>
            )}
          </form>

          {/* Verified contact details */}
          <div className="rounded-[12px] border border-[#f0dcc0] bg-white p-6 shadow-sm">
            <h3 className="text-[26px] font-bold leading-[1.2] text-[#2b1d14]">
              Verified Contact Details
            </h3>

            <div className="mt-6 space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-[#f0dcc0] bg-[#ffefd2]">
                  <Mail className="h-5 w-5 text-[#e7434f]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[16px] font-semibold text-[#2b1d14]">
                    Email:
                  </p>
                  <a
                    href="mailto:admin@pokicards.com"
                    className="text-[16px] leading-[1.5] text-[#e7434f] hover:underline"
                  >
                    admin@pokicards.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-[#f0dcc0] bg-[#ffefd2]">
                  <Truck className="h-5 w-5 text-[#e7434f]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[16px] font-semibold text-[#2b1d14]">
                    Phone: 1234 123 1234
                  </p>
                  <p className="mt-1 text-[16px] leading-[1.5] text-[#2b1d14]/80">
                    Nationwide Delivery across the US — quotes handled on
                    Poki Cards&apos; system.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
