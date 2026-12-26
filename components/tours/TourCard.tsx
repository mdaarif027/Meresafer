"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, MapPin, Star, ArrowUpRight } from "lucide-react";
import type { Tour } from "@/data/tours";
import { formatPrice, cn } from "@/lib/utils";

interface TourCardProps {
  tour: Tour;
  className?: string;
}

export function TourCard({ tour, className }: TourCardProps) {
  const discountPct =
    tour.originalPrice && tour.originalPrice > tour.price
      ? Math.round(((tour.originalPrice - tour.price) / tour.originalPrice) * 100)
      : 0;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[20px] border border-border-warm/70 bg-white shadow-soft transition-all duration-500 hover:border-gold/65 hover:shadow-elevated",
        className
      )}
    >
      {/* Image */}
      <Link
        href={`/trips/${tour.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-dark"
      >
        <Image
          src={tour.image}
          alt={tour.title}
          fill
          quality={90}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover brightness-[1.03] contrast-[1.04] saturate-[1.08] transition-transform duration-700 ease-out group-hover:scale-106"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15" />

        {/* Category Badge */}
        <span className="absolute top-3.5 left-3.5 rounded-full border border-white/25 bg-black/40 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
          {tour.categoryLabel}
        </span>

        {/* Rating Badge */}
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 font-sans text-xs font-semibold text-forest shadow-sm backdrop-blur-sm">
          <Star className="h-3.5 w-3.5 fill-gold text-gold" />
          <span>{tour.rating.toFixed(1)}</span>
        </div>

        {/* Duration overlay */}
        <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 font-sans text-[11px] font-semibold text-forest shadow-sm backdrop-blur-sm">
          <Clock className="h-3.5 w-3.5 text-gold-dark" />
          <span>{tour.duration}</span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex min-w-0 items-center gap-1.5 font-sans text-xs font-medium text-gold-dark">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{tour.departure}</span>
          <span className="text-border-warm">•</span>
          <span className="truncate text-muted">{tour.destination}</span>
        </div>

        <Link href={`/trips/${tour.slug}`} className="mt-2.5 block">
          <h3 className="min-h-[3.1rem] font-sans text-[1.0625rem] font-semibold leading-snug tracking-tight text-forest transition-colors group-hover:text-forest-light line-clamp-2">
            {tour.title}
          </h3>
        </Link>

        <p className="mt-2 min-h-[2.6rem] font-sans text-[13px] leading-relaxed text-muted line-clamp-2">
          {tour.summary}
        </p>

        {/* Footer */}
        <div
          className={cn(
            "mt-auto flex flex-wrap items-center gap-3 border-t border-border-warm/80 pt-4 mt-5 min-h-[60px]",
            tour.showPrice === false ? "justify-end" : "justify-between"
          )}
        >
          {tour.showPrice !== false && (
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                  Starting From
                </p>
                {discountPct > 0 && (
                  <span className="rounded-full bg-gold/20 px-1.5 py-0.5 font-sans text-[9px] font-bold uppercase tracking-wider text-gold-dark">
                    {discountPct}% Off
                  </span>
                )}
              </div>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="font-sans text-xl font-bold tracking-tight text-forest whitespace-nowrap">
                  {formatPrice(tour.price)}
                </span>
                {tour.originalPrice && (
                  <span className="font-sans text-xs text-muted line-through whitespace-nowrap">
                    {formatPrice(tour.originalPrice)}
                  </span>
                )}
              </div>
            </div>
          )}

          <Link
            href={`/trips/${tour.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest px-4 py-2.5 font-sans text-xs font-semibold tracking-wide text-ivory whitespace-nowrap transition-all duration-300 hover:bg-gold hover:text-forest-dark"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
