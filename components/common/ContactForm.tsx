"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const fullName = [firstName, middleName, lastName]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" ");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="rounded-2xl border border-border-warm bg-white p-6 shadow-card sm:p-9">
      <h2 className="font-serif text-3xl font-medium text-forest">
        Send us a Message
      </h2>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center"
          >
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
            <h3 className="mt-4 font-serif text-2xl text-forest">
              Thank You, {fullName || "Traveller"}!
            </h3>
            <p className="mt-2 text-sm text-muted">
              Your{" "}
              <strong className="text-forest">
                {inquiryType || "General Inquiry"}
              </strong>{" "}
              has been received. We will reach out shortly via{" "}
              <span className="text-forest">{email}</span>.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFirstName("");
                setMiddleName("");
                setLastName("");
                setEmail("");
                setPhone("");
                setInquiryType("");
                setMessage("");
              }}
              className="mt-6 rounded-full border border-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-forest transition hover:bg-forest hover:text-ivory"
            >
              Send Another Message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="mt-7 space-y-5"
          >
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                Name
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="w-full rounded-xl border border-border-warm bg-ivory/60 px-4 py-3 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
                  />
                  <span className="mt-1 block text-xs text-muted">First</span>
                </div>
                <div>
                  <input
                    type="text"
                    value={middleName}
                    onChange={(e) => setMiddleName(e.target.value)}
                    placeholder="Middle name"
                    className="w-full rounded-xl border border-border-warm bg-ivory/60 px-4 py-3 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
                  />
                  <span className="mt-1 block text-xs text-muted">Middle</span>
                </div>
                <div>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="w-full rounded-xl border border-border-warm bg-ivory/60 px-4 py-3 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
                  />
                  <span className="mt-1 block text-xs text-muted">Last</span>
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                Email <span className="text-rose-600">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full rounded-xl border border-border-warm bg-ivory/60 px-4 py-3 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                Phone No.
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98297 88451"
                className="w-full rounded-xl border border-border-warm bg-ivory/60 px-4 py-3 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                Inquiry Type <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                required
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
                placeholder="General Inquiry"
                className="w-full rounded-xl border border-border-warm bg-ivory/60 px-4 py-3 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                Comment or Message
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your Travel plans or Questions"
                className="w-full rounded-xl border border-border-warm bg-ivory/60 px-4 py-3 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition hover:bg-gold hover:text-forest-dark sm:w-auto"
            >
              <span>Submit</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
