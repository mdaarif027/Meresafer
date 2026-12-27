"use client";

import React from "react";
import {
  Compass,
  Sparkles,
  BadgeIndianRupee,
  Headphones,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { GsapReveal } from "@/components/animations/GsapReveal";

const pillars = [
  {
    icon: Compass,
    title: "Experienced Trip Leaders",
    description:
      "Every expedition is led by certified mountaineers, veteran road captains, and warm regional storytellers who know every bend and hidden tea stall.",
  },
  {
    icon: Sparkles,
    title: "Carefully Curated Experiences",
    description:
      "We skip generic tourist checklists in favour of heritage houseboats, private artisan studios, sunlit ridge trails, and unforgettable local meals.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Transparent Pricing",
    description:
      "Clear inclusions, honest GST breakdowns, and zero surprise local surcharges — what you review on the itinerary is exactly what you pay.",
  },
  {
    icon: Headphones,
    title: "Dedicated Concierge Support",
    description:
      "From pre-trip packing guidance and permit handling to 24/7 on-ground assistance, our travel desk stays one message away throughout.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Memorable Journeys",
    description:
      "Oxygen-equipped backup vehicles on high-altitude circuits, thoroughly vetted boutique stays, and strict small-group ratios.",
  },
];

const stats = [
  { value: "12,400+", label: "Travellers Hosted" },
  { value: "4.9 / 5", label: "Verified Guest Rating" },
  { value: "45+", label: "Handcrafted Routes" },
  { value: "96%", label: "Repeat & Referral Guests" },
];

export function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-forest py-20 text-ivory lg:py-28">
      {/* Subtle decorative gold lines */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -bottom-28 -left-28 h-[28rem] w-[28rem] rounded-full border border-gold/10" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          theme="dark"
          title="Why Travel With MereSafar"
          description="Elevated comfort meets raw curiosity. Every detail is orchestrated so your attention stays on the horizon."
        />

        <GsapReveal
          triggerOnChildren
          stagger={0.08}
          y={28}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {pillars.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border border-ivory/12 bg-forest-light/40 p-7 backdrop-blur-sm transition-all duration-300 hover:border-gold/45 hover:bg-forest-light/65"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/35 bg-gold/10 text-gold-light transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-sans text-lg font-semibold text-ivory">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ivory/75">
                {description}
              </p>
            </div>
          ))}

          {/* Editorial quote card filling the 6th grid slot gracefully */}
          <div className="flex flex-col justify-between rounded-2xl border border-gold/40 bg-gradient-to-br from-gold/20 via-gold/10 to-transparent p-7">
            <p className="font-sans text-[19px] font-normal not-italic leading-relaxed text-ivory/95 sm:text-[20px]">
              Travel is never just a list of pinned locations — it is the
              quiet warmth of remembering how a place made you feel.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
                MereSafar Founders
              </span>
            </div>
          </div>
        </GsapReveal>

        {/* Stats strip */}
        <GsapReveal
          triggerOnChildren
          stagger={0.07}
          y={20}
          className="mt-16 grid grid-cols-2 gap-8 border-t border-ivory/15 pt-12 text-center lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-sans text-3xl font-semibold text-gold-light sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-ivory/70">
                {stat.label}
              </p>
            </div>
          ))}
        </GsapReveal>
      </div>
    </section>
  );
}
