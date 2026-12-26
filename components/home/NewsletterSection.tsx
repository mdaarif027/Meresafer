"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="relative bg-ivory-dark py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-forest px-6 py-14 text-center text-ivory shadow-elevated sm:px-12 lg:py-16">
          <div className="pointer-events-none absolute -top-16 -left-16 h-60 w-60 rounded-full border border-gold/20" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full border border-gold/15" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/15 text-gold-light">
              <Mail className="h-5 w-5" />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              The Dispatch
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium sm:text-4xl">
              Seasonal Departures &amp; Quiet Escapes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory/75 sm:text-base">
              Receive early access to small-group Himalayan batches, private
              villa openings, and thoughtful destination essays once a month.
            </p>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-gold/50 bg-gold/15 px-6 py-3 text-sm font-medium text-gold-light"
                >
                  <CheckCircle2 className="h-4.5 w-4.5" />
                  <span>
                    Welcome to MereSafar. Your next journey awaits in your
                    inbox.
                  </span>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for newsletter"
                    className="flex-1 rounded-full border border-ivory/25 bg-white/10 px-5 py-3.5 text-sm text-ivory placeholder:text-ivory/55 backdrop-blur-sm focus:border-gold focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-forest-dark transition hover:bg-ivory"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            <p className="mt-4 text-[11px] text-ivory/55">
              Thoughtful correspondence only. Unsubscribe anytime in one click.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
