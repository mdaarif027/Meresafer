"use client";

import React from "react";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { GsapReveal } from "@/components/animations/GsapReveal";

const testimonials = [
  {
    name: "Ananya Deshmukh",
    location: "Mumbai",
    trip: "Kashmir Grand Valley Escape",
    initials: "AD",
    rating: 5,
    quote:
      "Every detail felt thoughtfully orchestrated — our cedar houseboat on Dal Lake, the quiet sunrise shikara before the crowds, and our captain Tariq who knew every orchard family along the valley. Easily the finest holiday we have taken in India.",
  },
  {
    name: "Rohan Malhotra",
    location: "New Delhi",
    trip: "Ladakh High-Pass Bike Expedition",
    initials: "RM",
    rating: 5,
    quote:
      "Crossing Khardung La on a Royal Enfield with a mechanic, medical oxygen, and an unshakeable road captain made a lifelong dream feel effortless. Staying under Hanle’s Milky Way sky still gives me goosebumps.",
  },
  {
    name: "Meera & Kabir Nair",
    location: "Bengaluru",
    trip: "Kerala Backwaters & Munnar Tea Trails",
    initials: "MN",
    rating: 5,
    quote:
      "Nothing felt rushed or templated. From our misty tea plantation bungalow in Munnar to freshly prepared pearl spot curry on the private Alleppey houseboat, MereSafar truly understands slow luxury.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative bg-ivory-dark/70 py-20 lg:py-28 bg-luxury-grain">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Stories Carried Home"
          description="Reflections from guests who traded ordinary itineraries for meaningful journeys with MereSafar."
        />

        <GsapReveal
          triggerOnChildren
          stagger={0.1}
          y={28}
          className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="flex flex-col rounded-2xl border border-border-warm bg-white p-7 shadow-soft transition-shadow duration-300 hover:shadow-card sm:p-8"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-gold text-gold"
                    />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-gold/45" />
              </div>

              <p className="mt-5 flex-1 font-serif text-lg italic leading-relaxed text-forest/95">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="mt-7 flex items-center gap-3.5 border-t border-border-warm/70 pt-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-forest font-sans text-sm font-semibold text-gold-light">
                  {t.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-forest">
                    {t.name}
                  </p>
                  <p className="truncate text-xs text-muted">
                    {t.location} • {t.trip}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </GsapReveal>
      </div>
    </section>
  );
}
