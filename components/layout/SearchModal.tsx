"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowUpRight, MapPin, Clock } from "lucide-react";
import { tours } from "@/data/tours";
import { destinations } from "@/data/destinations";
import { formatPrice } from "@/lib/utils";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const trimmed = query.trim().toLowerCase();

  const matchingDestinations = useMemo(() => {
    if (!trimmed) return destinations.slice(0, 4);
    return destinations
      .filter(
        (d) =>
          d.name.toLowerCase().includes(trimmed) ||
          d.region.toLowerCase().includes(trimmed) ||
          d.tagline.toLowerCase().includes(trimmed)
      )
      .slice(0, 4);
  }, [trimmed]);

  const matchingTours = useMemo(() => {
    if (!trimmed) return tours.slice(0, 4);
    return tours
      .filter(
        (t) =>
          t.title.toLowerCase().includes(trimmed) ||
          t.destination.toLowerCase().includes(trimmed) ||
          t.categoryLabel.toLowerCase().includes(trimmed) ||
          t.departure.toLowerCase().includes(trimmed)
      )
      .slice(0, 6);
  }, [trimmed]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-forest-dark/70 px-4 pt-16 pb-8 backdrop-blur-md sm:pt-24"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-gold/25 bg-ivory shadow-elevated"
          >
            <div className="flex items-center gap-3 border-b border-border-warm px-5 py-4 sm:px-6">
              <Search className="h-5 w-5 shrink-0 text-gold-dark" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destinations, treks, bike expeditions..."
                className="w-full bg-transparent text-base text-forest placeholder:text-muted/70 focus:outline-none sm:text-lg"
                aria-label="Search destinations and trips"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="rounded-full px-2 py-1 text-xs font-medium text-muted hover:text-forest"
                >
                  Clear
                </button>
              )}
              <button
                onClick={onClose}
                aria-label="Close search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-warm text-forest transition hover:border-forest hover:bg-forest hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto px-5 py-6 sm:px-6" data-lenis-prevent>
              {!trimmed && (
                <div className="mb-6 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    Popular:
                  </span>
                  {["Kashmir", "Ladakh", "Manali", "Kerala", "Bali", "Trek"].map(
                    (tag) => (
                      <button
                        key={tag}
                        onClick={() => setQuery(tag)}
                        className="rounded-full border border-border-warm bg-white px-3 py-1 text-xs font-medium text-forest transition hover:border-gold hover:bg-forest hover:text-ivory"
                      >
                        {tag}
                      </button>
                    )
                  )}
                </div>
              )}

              {matchingDestinations.length > 0 && (
                <div className="mb-7">
                  <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                    Destinations
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {matchingDestinations.map((dest) => (
                      <Link
                        key={dest.slug}
                        href={`/destinations/${dest.slug}`}
                        onClick={onClose}
                        className="group flex items-center gap-3.5 rounded-xl border border-border-warm/80 bg-white p-2.5 transition hover:border-gold/70 hover:shadow-soft"
                      >
                        <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={dest.image}
                            alt={dest.name}
                            fill
                            sizes="64px"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-sans text-sm font-semibold text-forest">
                            {dest.name}
                          </p>
                          <p className="flex items-center gap-1 truncate text-xs text-muted">
                            <MapPin className="h-3 w-3 text-gold-dark" />
                            {dest.region}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-forest" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {matchingTours.length > 0 && (
                <div>
                  <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                    Curated Journeys
                  </h3>
                  <div className="space-y-2.5">
                    {matchingTours.map((tour) => (
                      <Link
                        key={tour.slug}
                        href={`/trips/${tour.slug}`}
                        onClick={onClose}
                        className="group flex items-center gap-4 rounded-xl border border-border-warm/80 bg-white p-2.5 transition hover:border-gold/70 hover:shadow-soft"
                      >
                        <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={tour.image}
                            alt={tour.title}
                            fill
                            sizes="80px"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-sans text-sm font-semibold text-forest">
                            {tour.title}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3 text-gold-dark" />
                              {tour.duration}
                            </span>
                            <span>{tour.categoryLabel}</span>
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-[10px] uppercase tracking-wider text-muted">
                            From
                          </p>
                          <p className="font-sans text-sm font-semibold text-forest">
                            {formatPrice(tour.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {matchingDestinations.length === 0 &&
                matchingTours.length === 0 && (
                  <div className="py-12 text-center">
                    <p className="font-serif text-xl text-forest">
                      No journeys matched &ldquo;{query}&rdquo;
                    </p>
                    <p className="mt-2 text-sm text-muted">
                      Try searching for Kashmir, Ladakh, Manali, Rajasthan,
                      Kerala, Goa, or International escapes.
                    </p>
                  </div>
                )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
