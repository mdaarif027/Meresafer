"use client";

import React from "react";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { GsapReveal } from "@/components/animations/GsapReveal";

const testimonials = [
  {
    name: "Ananya Deshmukh",
    initial: "A",
    avatarClass: "bg-[#5B45A4]",
    rating: 5,
    quote:
      "Every detail felt thoughtfully orchestrated — our cedar houseboat on Dal Lake, the quiet sunrise shikara before the crowds, and our captain Tariq who knew every orchard family along the valley. Easily the finest holiday we have taken in India.",
  },
  {
    name: "Rohan Malhotra",
    initial: "R",
    avatarClass: "bg-[#9B4196]",
    rating: 5,
    quote:
      "Crossing Khardung La on a Royal Enfield with a mechanic, medical oxygen, and an unshakeable road captain made a lifelong dream feel effortless. Staying under Hanle’s Milky Way sky still gives me goosebumps.",
  },
  {
    name: "Meera & Kabir Nair",
    initial: "M",
    avatarClass: "bg-[#183C32]",
    rating: 5,
    quote:
      "Nothing felt rushed or templated. From our misty tea plantation bungalow in Munnar to freshly prepared pearl spot curry on the private Alleppey houseboat, MereSafar truly understands slow luxury.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative bg-ivory-dark/70 py-16 lg:py-24 bg-luxury-grain">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Stories Carried Home"
          description="Reflections from guests who traded ordinary itineraries for meaningful journeys with MereSafar."
        />

        <GsapReveal
          triggerOnChildren
          stagger={0.1}
          y={24}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="flex min-h-[250px] flex-col rounded-2xl bg-white p-7 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.16)]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#FACC15] text-[#FACC15]"
                    />
                  ))}
                </div>
                <Quote
                  aria-hidden="true"
                  className="h-7 w-7 fill-[#C5A46D]/22 text-transparent"
                />
              </div>

              <p className="mt-6 flex-1 font-sans text-[14px] font-normal not-italic leading-[1.68] text-[#2C2C2C] line-clamp-4 sm:text-[14.5px]">
                {t.quote}
              </p>

              <div className="mt-6 flex items-center gap-3.5">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-sans text-lg font-medium text-white ${t.avatarClass}`}
                >
                  {t.initial}
                </div>
                <p className="truncate font-sans text-[14px] font-bold text-[#1F1F1F]">
                  {t.name}
                </p>
              </div>
            </article>
          ))}
        </GsapReveal>
      </div>
    </section>
  );
}
