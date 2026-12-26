"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHero } from "@/components/common/PageHero";

const faqGroups = [
  {
    category: "Bookings & Payments",
    items: [
      {
        q: "How do I reserve a seat on a MereSafar departure?",
        a: "Select your preferred trip, choose a batch date, and submit your reservation enquiry. Our concierge confirms availability and shares a secure payment link — just 20% advance locks your seat.",
      },
      {
        q: "What is your cancellation and rescheduling policy?",
        a: "Enjoy complimentary batch rescheduling up to 21 days before departure. Cancellations beyond 30 days receive a 90% credit voucher or refund as outlined in our Terms & Conditions.",
      },
      {
        q: "Are there any hidden costs or local surcharges?",
        a: "Never. Every itinerary clearly lists exact inclusions, exclusions, and applicable 5% GST upfront so there are zero surprises on the road.",
      },
    ],
  },
  {
    category: "Safety & Trip Leaders",
    items: [
      {
        q: "How safe are your high-altitude Ladakh & Spiti expeditions?",
        a: "Acclimatisation comes first. Every Ladakh and Spiti convoy travels with a backup SUV, certified mechanic, comprehensive medical kit, pulse oximeters, and supplemental medical oxygen.",
      },
      {
        q: "Can solo travellers and women join group departures comfortably?",
        a: "Yes — over 40% of our community joins solo. We carefully curate balanced small groups, assign vetted boutique properties, and pair solo travellers with compatible roommates or offer private room upgrades.",
      },
    ],
  },
  {
    category: "Custom & Private Trips",
    items: [
      {
        q: "Do you design private honeymoons or family itineraries?",
        a: "Absolutely. Our private travel studio tailors bespoke Kashmir houseboat escapes, Rajasthan palace circuits, Kerala retreats, and international holidays around your preferred dates and rhythm.",
      },
      {
        q: "Do you assist with flights and international visas?",
        a: "Yes — our concierge provides flight recommendations and end-to-end documentation assistance for Bali, Vietnam, Thailand, and Dubai visas.",
      },
    ],
  },
];

export default function FaqsPage() {
  const [openKey, setOpenKey] = useState<string>("0-0");

  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="Help & Guidance"
        title="Frequently Asked Questions"
        description="Everything you need to know about reservations, acclimatisation, solo travel, and custom itinerary planning."
        image="/images/ladakh-monastery.jpg"
        breadcrumbs={[{ label: "FAQs" }]}
      />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="space-y-12">
          {faqGroups.map((group, gIdx) => (
            <div key={group.category}>
              <h2 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                {group.category}
              </h2>
              <div className="mt-5 space-y-3">
                {group.items.map((item, iIdx) => {
                  const key = `${gIdx}-${iIdx}`;
                  const isOpen = openKey === key;
                  return (
                    <div
                      key={item.q}
                      className={`overflow-hidden rounded-2xl border bg-white transition ${
                        isOpen ? "border-gold/60 shadow-soft" : "border-border-warm"
                      }`}
                    >
                      <button
                        onClick={() => setOpenKey(isOpen ? "" : key)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-medium text-forest"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-gold-dark transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-border-warm/60 px-6 pt-4 pb-5 text-sm leading-relaxed text-muted">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-gold/35 bg-forest p-8 text-center text-ivory sm:p-10">
          <h3 className="font-serif text-2xl sm:text-3xl">
            Still Have a Question?
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm text-ivory/75">
            Our travel desk is happy to walk through packing lists, altitude
            preparation, or private departure customization.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest-dark transition hover:bg-ivory"
          >
            <span>Contact Concierge</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
