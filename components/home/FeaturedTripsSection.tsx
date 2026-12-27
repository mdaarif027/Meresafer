"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Calendar, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { tours, type Tour } from "@/data/tours";
import { formatPrice } from "@/lib/utils";

const CARD_SLIDES: Record<
  string,
  { src: string; label?: string; position?: string; fit?: "cover" | "contain" }[]
> = {
  "royal-rajasthan-heritage-sojourn": [
    { src: "/images/rajasthan-amber-courtyard.jpg", label: "Rajasthan", position: "object-[center_56%]" },
    { src: "/images/udaipur-city-palace.jpg", label: "Udaipur" },
    { src: "/images/jaisalmer-fort-real.jpg", label: "Jaisalmer" },
  ],
  "khatu-shyam-weekend-tours": [
    { src: "/images/khatu-shyam-front.jpg" },
    { src: "/images/khatu-shyam-dome-2.jpg", position: "object-[center_30%]" },
    { src: "/images/khatu-shyam-courtyard-3.jpg" },
  ],
};

const MONTH_FILTERS = [
  { id: "all", label: "All Months" },
  { id: "Dec", label: "Dec" },
  { id: "Jan", label: "Jan 2027" },
  { id: "Feb", label: "Feb 2027" },
  { id: "Mar", label: "Mar 2027" },
  { id: "Apr", label: "Apr 2027" },
] as const;

function getShortDuration(days: number): string {
  const nights = Math.max(1, days - 1);
  return `${days}D / ${nights}N`;
}

function getDateSummary(dates: string[]): string {
  if (!dates || dates.length === 0) return "Flexible dates";
  const cleaned = dates.map((d) => {
    if (d.toLowerCase().includes("every ")) {
      return d.split("(")[0].trim();
    }
    return d.replace(/ 20\d{2}/, "").replace(/^.*:\s*/, "").trim();
  });
  const first = cleaned.slice(0, 2);
  const extra = dates.length - first.length;
  return extra > 0 ? `${first.join(", ")} +${extra} more` : first.join(", ");
}

function getRouteChain(tour: Tour): string {
  const stops = tour.itinerary
    .map((step) => {
      const part = step.title
        .replace(/^Arrive\s+/i, "")
        .replace(/^Depart\s+/i, "")
        .replace(/^Return to\s+/i, "")
        .replace(/^Drive to\s+/i, "")
        .replace(/^Travel to\s+/i, "")
        .replace(/^Explore\s+/i, "")
        .replace(/\s*\(.*?\)/g, "")
        .split(/&|via|—/i)[0]
        .trim();
      return part.split(" to ").pop()?.trim() || part;
    })
    .filter(Boolean);

  const unique: string[] = [];
  for (const s of stops) {
    if (s.length <= 20 && !unique.includes(s)) {
      unique.push(s);
    }
  }
  return unique.length >= 2 ? unique.slice(0, 6).join(" → ") : tour.summary;
}

function FeaturedBatchCard({ tour, isTopPick }: { tour: Tour; isTopPick: boolean }) {
  const routeChain = getRouteChain(tour);
  const slides = CARD_SLIDES[tour.slug];
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    if (!slides || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [slides]);

  const handleSlideChange = (e: React.MouseEvent, delta: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (!slides) return;
    setSlideIdx((prev) => (prev + delta + slides.length) % slides.length);
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-warm bg-white shadow-soft transition-shadow duration-300 hover:border-gold/55 hover:shadow-card"
    >
      {/* Image */}
      <Link
        href={`/trips/${tour.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-dark"
      >
        {slides ? (
          slides.map((slide, idx) =>
            slide.fit === "contain" ? (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  idx === slideIdx ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={slide.src}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="scale-110 object-cover object-center blur-xl brightness-[0.8]"
                />
                <Image
                  src={slide.src}
                  alt={slide.label ? `${tour.title} — ${slide.label}` : tour.title}
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain object-center transition-transform duration-700 ease-out group-hover:scale-104"
                />
              </div>
            ) : (
              <Image
                key={slide.src}
                src={slide.src}
                alt={`${tour.title} — ${slide.label}`}
                fill
                quality={90}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className={`object-cover ${slide.position || "object-center"} transition-opacity duration-700 ease-in-out group-hover:scale-106 ${
                  idx === slideIdx ? "opacity-100" : "opacity-0"
                }`}
              />
            )
          )
        ) : (
          <Image
            src={tour.image}
            alt={tour.title}
            fill
            quality={90}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

        {/* Top-left pills */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          {isTopPick && (
            <span className="rounded-md bg-black/65 px-2.5 py-1 font-sans text-[11px] font-medium text-white backdrop-blur-sm">
              Popular
            </span>
          )}
          <span className="rounded-md bg-black/65 px-2.5 py-1 font-sans text-[11px] font-medium text-white backdrop-blur-sm">
            {tour.category === "weekend" ? "Weekend departures" : "Group departures"}
          </span>
        </div>

        {/* Bottom-left duration pill */}
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-black/65 px-2.5 py-1 font-sans text-[11px] font-semibold text-white backdrop-blur-sm">
          <Clock className="h-3.5 w-3.5 text-gold-light" />
          <span>{getShortDuration(tour.days)}</span>
        </div>

        {/* Bottom-right slide counter pill for multi-image cards */}
        {slides && slides.length > 1 && (
          <div className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-black/65 px-1.5 py-1 font-sans text-[11px] font-semibold text-white backdrop-blur-sm">
            <button
              type="button"
              onClick={(e) => handleSlideChange(e, -1)}
              aria-label="Previous image"
              className="flex h-4 w-4 items-center justify-center rounded transition hover:bg-white/20"
            >
              <ChevronLeft className="h-3 w-3" />
            </button>
            <span className="min-w-[2.1rem] text-center tabular-nums">
              {slideIdx + 1}/{slides.length}
            </span>
            {slides[slideIdx].label && (
              <span className="pr-0.5 text-[10px] font-medium text-gold-light">
                {slides[slideIdx].label}
              </span>
            )}
            <button
              type="button"
              onClick={(e) => handleSlideChange(e, 1)}
              aria-label="Next image"
              className="flex h-4 w-4 items-center justify-center rounded transition hover:bg-white/20"
            >
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Small tag chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-md border border-border-warm bg-ivory px-2.5 py-0.5 font-sans text-[11px] font-medium text-forest">
            {tour.destination} Trips
          </span>
          <span className="rounded-md border border-border-warm bg-ivory px-2.5 py-0.5 font-sans text-[11px] font-medium text-muted">
            {tour.categoryLabel}
          </span>
        </div>

        {/* Title */}
        <Link href={`/trips/${tour.slug}`} className="mt-3 block">
          <h3 className="min-h-[3.1rem] font-sans text-[17px] font-bold leading-snug text-forest transition-colors group-hover:text-forest-light line-clamp-2 sm:text-[18px]">
            {tour.title}
          </h3>
        </Link>

        {/* Departure & Dates */}
        <div className="mt-3 space-y-2 font-sans text-[13px] text-muted">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 shrink-0 text-gold-dark" />
            <span className="truncate">
              Starts from{" "}
              <strong className="font-semibold text-charcoal">
                {tour.departure}
              </strong>
            </span>
          </p>
          <p className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 shrink-0 text-gold-dark" />
            <span className="truncate">{getDateSummary(tour.departureDates)}</span>
          </p>
        </div>

        {/* Route chain */}
        <p className="mt-3.5 min-h-[2.5rem] font-sans text-[13px] leading-relaxed text-muted line-clamp-2">
          {routeChain}
        </p>

        {/* Footer: Price + Dual CTAs (wraps cleanly on narrow screens, zero overflow) */}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
          {tour.showPrice !== false ? (
            <div className="min-w-0 leading-tight">
              <p className="font-sans text-[11px] font-medium text-muted">
                Starting from
              </p>
              <p className="mt-0.5 font-sans text-xl font-bold tracking-tight text-forest whitespace-nowrap">
                {formatPrice(tour.price)}
              </p>
              {tour.originalPrice && (
                <p className="font-sans text-xs text-muted line-through">
                  {formatPrice(tour.originalPrice)}
                </p>
              )}
              <p className="font-sans text-[11px] text-muted">per person</p>
            </div>
          ) : (
            <div className="min-w-0 leading-tight">
              <p className="font-sans text-[11px] font-medium text-muted">
                Pricing
              </p>
              <p className="mt-0.5 font-sans text-base font-semibold text-forest">
                On Request
              </p>
            </div>
          )}

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/contact"
              className="rounded-lg border border-border-warm bg-white px-3 py-2.5 font-sans text-xs font-semibold text-forest transition hover:border-forest hover:bg-ivory whitespace-nowrap"
            >
              Enquire
            </Link>
            <Link
              href={`/trips/${tour.slug}`}
              className="rounded-lg bg-forest px-3.5 py-2.5 font-sans text-xs font-semibold text-ivory transition hover:bg-gold hover:text-forest-dark whitespace-nowrap"
            >
              View Itinerary
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function FeaturedTripsSection() {
  const [selectedMonth, setSelectedMonth] = useState<string>("all");

  const filteredTours = useMemo(() => {
    const baseTours = tours.filter(
      (t) =>
        t.slug !== "udaipur-weekend-tour" &&
        t.slug !== "jaisalmer-backpacking-trip"
    );
    const byMonth =
      selectedMonth === "all"
        ? baseTours
        : baseTours.filter((t) =>
            t.departureDates.some(
              (d) =>
                d.toLowerCase().includes(selectedMonth.toLowerCase()) ||
                d.toLowerCase().includes("every ")
            )
          );

    return [...byMonth]
      .sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          b.popularScore - a.popularScore
      )
      .slice(0, 15);
  }, [selectedMonth]);

  return (
    <section className="relative bg-ivory-dark/65 pt-10 pb-16 lg:pt-14 lg:pb-20 bg-luxury-grain">
      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div>
          <h2 className="font-sans text-2xl font-bold tracking-tight text-forest sm:text-3xl lg:text-[2.1rem]">
            Featured <span className="text-gold-dark">Journeys</span>
          </h2>
        </div>

        {/* Month Filter Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {MONTH_FILTERS.map((m) => {
            const active = selectedMonth === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMonth(m.id)}
                className={`rounded-full px-4 py-1.5 font-sans text-xs font-medium transition ${
                  active
                    ? "bg-forest text-ivory shadow-sm"
                    : "border border-border-warm bg-white text-charcoal/80 hover:border-gold hover:text-forest"
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        {/* 4-Column Batch Cards Grid */}
        {filteredTours.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredTours.map((tour, idx) => (
              <FeaturedBatchCard
                key={tour.slug}
                tour={tour}
                isTopPick={idx === 0}
              />
            ))}
          </div>
        ) : (
          <div className="mt-7 rounded-2xl border border-border-warm bg-white p-10 text-center">
            <p className="font-sans text-sm text-muted">
              No scheduled departures found for {selectedMonth}.
            </p>
            <button
              type="button"
              onClick={() => setSelectedMonth("all")}
              className="mt-4 rounded-full bg-forest px-5 py-2 font-sans text-xs font-semibold text-ivory transition hover:bg-forest-light"
            >
              Show All Months
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
