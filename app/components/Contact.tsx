/*
  Contact section — glass-morphism card with contact info on the left
  and form on the right. Gold CTA, dark theme. No backend wired up.
*/
"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-dark-900/50">
      <div className="max-w-5xl mx-auto bg-dark-800/60 border border-dark-700/50 rounded-2xl p-8 md:p-14 backdrop-blur-sm">
        {submitted ? (
          <div className="text-center py-20">
            <div className="w-14 h-14 rounded-full bg-gold-500 flex items-center justify-center mx-auto mb-6">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="text-dark-950"
              >
                <path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="text-xl font-medium mb-2 text-white">Message Sent</h3>
            <p className="text-gold-500/60 text-sm">
              We&apos;ll be in touch within 24 hours.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-16">
            <div className="md:col-span-2 flex flex-col justify-between">
              <div>
                <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4 text-white">
                  Get Your Free Estimate
                </h2>
                <p className="text-gold-300/40 leading-relaxed mb-8">
                  Tell us about your project. We&apos;ll get back to you with an
                  honest, no-obligation quote — fast.
                </p>
              </div>
              <div className="hidden md:block space-y-4 text-sm text-gold-400/40">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gold-500/60 mb-1">
                    Call Us
                  </p>
                  <p>(555) 123-4567</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gold-500/60 mb-1">
                    Email
                  </p>
                  <p>kevin@luespainting.com</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gold-500/60 mb-1">
                    Service Area
                  </p>
                  <p>Greater Metro Area</p>
                  <p>& Surrounding Communities</p>
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="md:col-span-3 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-xs font-medium text-gold-500/60 uppercase tracking-wider mb-2"
                  >
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    required
                    className="w-full border-0 border-b border-dark-600/60 bg-transparent py-2.5 text-white placeholder-dark-600 focus:border-gold-500 focus:ring-0 transition-colors outline-none"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-xs font-medium text-gold-500/60 uppercase tracking-wider mb-2"
                  >
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    required
                    className="w-full border-0 border-b border-dark-600/60 bg-transparent py-2.5 text-white placeholder-dark-600 focus:border-gold-500 focus:ring-0 transition-colors outline-none"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-gold-500/60 uppercase tracking-wider mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full border-0 border-b border-dark-600/60 bg-transparent py-2.5 text-white placeholder-dark-600 focus:border-gold-500 focus:ring-0 transition-colors outline-none"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-medium text-gold-500/60 uppercase tracking-wider mb-2"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className="w-full border-0 border-b border-dark-600/60 bg-transparent py-2.5 text-white placeholder-dark-600 focus:border-gold-500 focus:ring-0 transition-colors outline-none"
                    placeholder="(555) 000-0000"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="serviceType"
                  className="block text-xs font-medium text-gold-500/60 uppercase tracking-wider mb-2"
                >
                  Service Type
                </label>
                <select
                  id="serviceType"
                  className="w-full border-0 border-b border-dark-600/60 bg-transparent py-2.5 text-white focus:border-gold-500 focus:ring-0 transition-colors outline-none appearance-none cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled className="bg-dark-900 text-dark-600">
                    Select a service
                  </option>
                  <option value="interior" className="bg-dark-900">Interior Painting</option>
                  <option value="exterior" className="bg-dark-900">Exterior Painting</option>
                  <option value="drywall" className="bg-dark-900">Drywall Repair</option>
                  <option value="handyman" className="bg-dark-900">General Handyman</option>
                  <option value="pressure" className="bg-dark-900">Pressure Washing</option>
                  <option value="deck" className="bg-dark-900">Deck & Fence Staining</option>
                  <option value="other" className="bg-dark-900">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-gold-500/60 uppercase tracking-wider mb-2"
                >
                  Tell Us About Your Project
                </label>
                <textarea
                  id="message"
                  rows={3}
                  required
                  className="w-full border-0 border-b border-dark-600/60 bg-transparent py-2.5 text-white placeholder-dark-600 focus:border-gold-500 focus:ring-0 transition-colors outline-none resize-none"
                  placeholder="Room details, surfaces, timeline..."
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-gold-500 text-dark-950 text-sm font-medium py-3.5 rounded-full hover:bg-gold-400 active:scale-[0.98] transition-all"
                >
                  Request Free Estimate
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
