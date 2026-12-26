"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Destination } from "@/data/destinations";
import { formatPrice, cn } from "@/lib/utils";

interface DestinationCardProps {
  destination: Destination;
  className?: string;
  aspectClass?: string;
}

export function DestinationCard({
  destination,
  className,
  aspectClass = "aspect-[4/5]",
}: DestinationCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn("h-full", className)}
    >
      <Link
        href={`/destinations/${destination.slug}`}
        className={cn(
          "group relative block w-full overflow-hidden rounded-2xl border border-black/5 bg-forest-dark shadow-soft transition-all duration-500 hover:border-gold/70 hover:shadow-elevated",
          aspectClass
        )}
      >
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover brightness-[1.03] contrast-[1.05] saturate-[1.08] transition-transform duration-700 ease-out group-hover:scale-108"
        />
        {/* Clean neutral bottom fade so upper photography stays vivid and bottom text stays crisp */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/30 to-transparent" />

        {/* Top Row */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="max-w-[calc(100%-2.75rem)] truncate rounded-full border border-white/25 bg-black/35 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
            {destination.region}
          </span>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-md transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-dark">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        {/* Bottom Content locked to uniform baseline */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <h3 className="font-sans text-xl font-semibold tracking-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.45)] sm:text-[1.4rem]">
            {destination.name}
          </h3>
          <p className="mt-1.5 min-h-[2.6rem] font-sans text-xs leading-relaxed text-white/85 line-clamp-2 sm:text-[13px]">
            {destination.tagline}
          </p>
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/20 pt-3.5 font-sans text-xs">
            <span className="text-white/80 whitespace-nowrap">
              {destination.tripCount} Journeys
            </span>
            <span className="font-semibold text-gold-light whitespace-nowrap">
              From {formatPrice(destination.startingPrice)}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
