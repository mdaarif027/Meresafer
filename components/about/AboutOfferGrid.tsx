"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const offerings = [
  {
    title: "Weekend Tours",
    description:
      "Well-paced short escapes to Rajasthan, Himachal, and sacred heritage towns designed to fit seamlessly into your weekend.",
    href: "/weekend-trips",
    image: "/images/manali-valley.jpg",
    alt: "Lush Manali valley with deodar pine forests and snow-capped Himalayan peaks",
  },
  {
    title: "Upcoming Trips",
    description:
      "Scheduled seasonal departures across high-altitude lakes, coastal retreats, and scenic valleys ready to join as soon as your bags are packed.",
    href: "/trips",
    image: "/images/ladakh-pangong.jpg",
    alt: "Vibrant blue waters of Pangong Tso lake framed by Ladakh mountains",
  },
  {
    title: "Group Trips",
    description:
      "Shared adventures where solo travellers, friends, and families connect over campfires, mountain roads, and memorable local experiences.",
    href: "/adventure-trips",
    image: "/images/adventure-rafting.jpg",
    alt: "Travellers enjoying white-water rafting on the emerald Ganges river in Rishikesh",
  },
  {
    title: "Customized Tours",
    description:
      "Tailor-made itineraries shaped around your travel dates, preferred stays, pace, and interests — whether for couples, families, or private groups.",
    href: "/contact",
    image: "/images/editorial-kerala.jpg",
    alt: "Traditional wooden houseboat gliding calmly across Kerala backwaters at dusk",
  },
];

export function AboutOfferGrid() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {offerings.map((item, idx) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.55,
            delay: idx * 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{ y: -6 }}
          className="h-full"
        >
          <Link
            href={item.href}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-warm bg-white shadow-soft transition-shadow duration-300 hover:border-gold/55 hover:shadow-card"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-dark">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-dark/45 via-transparent to-transparent" />
              <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-ivory/35 bg-forest-dark/45 text-ivory backdrop-blur-sm transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-dark">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-sans text-lg font-semibold text-forest">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark transition-colors group-hover:text-forest">
                Explore More
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
