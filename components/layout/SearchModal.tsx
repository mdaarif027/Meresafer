"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, MapPin, Clock, ArrowRight } from "lucide-react";
import { tours } from "@/data/tours";
import { destinations } from "@/data/destinations";
import { formatPrice } from "@/lib/utils";
import {
  normalizeSearchText,
  scoreDestinationMatch,
  scoreTourMatch,
  tokenizeQuery,
} from "@/lib/search";
import { useLenis } from "@/components/animations/SmoothScrollProvider";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const POPULAR_CHIPS = [
  "Kashmir",
  "Ladakh",
  "Manali",
  "Kerala",
  "Bali",
  "Trek",
] as const;

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter();
  const { lenis } = useLenis();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    setQuery("");
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);

    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      window.clearTimeout(timer);
    };
  }, [isOpen, lenis]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [query]);

  const trimmedQuery = query.trim();
  const normalizedQuery = useMemo(
    () => normalizeSearchText(trimmedQuery),
    [trimmedQuery]
  );
  const tokens = useMemo(() => tokenizeQuery(trimmedQuery), [trimmedQuery]);

  const matchingDestinations = useMemo(() => {
    if (!normalizedQuery) return destinations.slice(0, 4);
    return destinations
      .map((dest) => ({
        dest,
        score: scoreDestinationMatch(dest, normalizedQuery, tokens),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((item) => item.dest);
  }, [normalizedQuery, tokens]);

  const allMatchingTours = useMemo(() => {
    if (!normalizedQuery) return tours;
    return tours
      .map((tour) => ({
        tour,
        score: scoreTourMatch(tour, normalizedQuery, tokens),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.tour);
  }, [normalizedQuery, tokens]);

  const visibleTours = useMemo(
    () => allMatchingTours.slice(0, normalizedQuery ? 8 : 4),
    [allMatchingTours, normalizedQuery]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmedQuery) return;
    onClose();
    router.push(`/trips?q=${encodeURIComponent(trimmedQuery)}`);
  };

  const handleClear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  const handleChipClick = (tag: string) => {
    const isActive = normalizedQuery === normalizeSearchText(tag);
    setQuery(isActive ? "" : tag);
    inputRef.current?.focus();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-[#103C40]/72 px-4 pt-12 pb-8 backdrop-blur-md sm:pt-16 lg:pt-20"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search destinations and trips"
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.985 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[82vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[20px] border border-[#E7E3DA] bg-[#F8F5EF] shadow-[0_24px_70px_-20px_rgba(16,60,64,0.48)]"
          >
            {/* Sticky Search Header */}
            <form
              onSubmit={handleSubmit}
              className="sticky top-0 z-10 flex items-center gap-3.5 border-b border-[#E7E3DA] bg-[#F8F5EF] px-5 py-4 sm:px-7 sm:py-5"
            >
              <button
                type="submit"
                aria-label="Search"
                className="shrink-0 text-[#B49A65] transition hover:text-[#24483E]"
              >
                <Search className="h-5 w-5" strokeWidth={2} />
              </button>
              <input
                ref={inputRef}
                type="search"
                enterKeyHint="search"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destinations, treks, bike expeditions..."
                className="w-full bg-transparent font-sans text-base text-[#24483E] placeholder:text-[#66635B]/75 focus:outline-none sm:text-[20px] [&::-webkit-search-cancel-button]:hidden"
                aria-label="Search destinations, treks, bike expeditions"
              />
              {query && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="shrink-0 rounded-full px-2.5 py-1 font-sans text-xs font-medium text-[#66635B] transition hover:bg-[#E7E3DA]/60 hover:text-[#24483E]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E7E3DA] bg-white/70 text-[#24483E] transition hover:border-[#24483E] hover:bg-[#24483E] hover:text-[#F8F5EF]"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </form>

            {/* Scrollable Body */}
            <div
              ref={scrollBodyRef}
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-7 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#B49A65]/80 hover:[&::-webkit-scrollbar-thumb]:bg-[#B49A65]"
            >
              {/* Popular Searches */}
              <div className="mb-7 flex flex-wrap items-center gap-2">
                <span className="mr-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#24483E]">
                  Popular:
                </span>
                {POPULAR_CHIPS.map((tag) => {
                  const isActive =
                    normalizedQuery === normalizeSearchText(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleChipClick(tag)}
                      className={`rounded-full border px-4 py-1.5 font-sans text-[13px] font-medium transition-all duration-200 ${isActive
                        ? "border-[#24483E] bg-[#24483E] text-[#F8F5EF]"
                        : "border-[#E7E3DA] bg-white text-[#24483E] hover:border-[#B49A65] hover:bg-[#24483E] hover:text-[#F8F5EF]"
                        }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              {/* Destinations Section */}
              {matchingDestinations.length > 0 && (
                <div className="mb-8">
                  <h3 className="mb-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B49A65]">
                    Destinations
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {matchingDestinations.map((dest) => (
                      <Link
                        key={dest.slug}
                        href={`/destinations/${dest.slug}`}
                        onClick={onClose}
                        className="group flex items-center gap-3 rounded-[12px] border border-[#E7E3DA] bg-white p-2.5 transition-all duration-250 hover:-translate-y-0.5 hover:border-[#B49A65] hover:shadow-[0_10px_24px_-12px_rgba(16,60,64,0.18)]"
                      >
                        <div className="relative h-[66px] w-[92px] shrink-0 overflow-hidden rounded-[8px] bg-[#E7E3DA]">
                          <Image
                            src={dest.image}
                            alt={dest.name}
                            fill
                            sizes="92px"
                            className="object-cover transition-transform duration-500 group-hover:scale-108"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-sans text-[14px] font-semibold text-[#24483E]">
                            {dest.name}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 truncate font-sans text-[12px] text-[#66635B]">
                            <MapPin className="h-3 w-3 shrink-0 text-[#B49A65]" />
                            <span className="truncate">{dest.region}</span>
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Curated Journeys Section */}
              {visibleTours.length > 0 && (
                <div>
                  <div className="mb-3.5 flex items-center justify-between gap-2">
                    <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B49A65]">
                      Curated Journeys
                    </h3>
                    {normalizedQuery && (
                      <span className="font-sans text-xs text-[#66635B]">
                        {allMatchingTours.length}{" "}
                        {allMatchingTours.length === 1 ? "result" : "results"}
                      </span>
                    )}
                  </div>
                  <div className="space-y-2.5">
                    {visibleTours.map((tour) => (
                      <Link
                        key={tour.slug}
                        href={`/trips/${tour.slug}`}
                        onClick={onClose}
                        className="group flex items-center gap-3 rounded-[12px] border border-[#E7E3DA] bg-white p-2.5 transition-all duration-250 hover:-translate-y-0.5 hover:border-[#B49A65] hover:shadow-[0_10px_24px_-12px_rgba(16,60,64,0.18)]"
                      >
                        <div className="relative h-[72px] w-[112px] shrink-0 overflow-hidden rounded-[8px] bg-[#E7E3DA]">
                          <Image
                            src={tour.image}
                            alt={tour.title}
                            fill
                            sizes="112px"
                            className="object-cover transition-transform duration-500 group-hover:scale-108"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-sans text-[14px] font-semibold text-[#24483E] sm:text-[15px]">
                            {tour.title}
                          </p>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-sans text-[12px] text-[#66635B]">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3 text-[#B49A65]" />
                              {tour.duration}
                            </span>
                            <span>{tour.categoryLabel}</span>
                          </div>
                        </div>
                        <div className="shrink-0 pr-1 text-right">
                          {tour.showPrice !== false ? (
                            <>
                              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#66635B]">
                                From
                              </p>
                              <p className="mt-0.5 font-sans text-[14px] font-bold text-[#24483E] sm:text-[15px]">
                                {formatPrice(tour.price)}
                              </p>
                            </>
                          ) : (
                            <p className="font-sans text-xs font-semibold text-[#24483E]">
                              On Request
                            </p>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>

                  {normalizedQuery && (
                    <div className="mt-5 flex justify-end">
                      <Link
                        href={`/trips?q=${encodeURIComponent(trimmedQuery)}`}
                        onClick={onClose}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#24483E] px-5 py-2.5 font-sans text-xs font-semibold text-[#F8F5EF] transition hover:bg-[#103C40]"
                      >
                        <span>
                          View all {allMatchingTours.length} matching journeys
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {/* Empty State */}
              {matchingDestinations.length === 0 &&
                visibleTours.length === 0 && (
                  <div className="rounded-[14px] border border-[#E7E3DA] bg-white px-6 py-12 text-center">
                    <Search className="mx-auto h-8 w-8 text-[#B49A65]" />
                    <p className="mt-4 font-serif text-xl font-medium text-[#24483E]">
                      No journeys matched &ldquo;{trimmedQuery}&rdquo;
                    </p>
                    <p className="mt-2 font-sans text-sm text-[#66635B]">
                      Try searching for Kashmir, Ladakh, Manali, Kerala, Bali,
                      or Trek.
                    </p>
                    <button
                      type="button"
                      onClick={handleClear}
                      className="mt-5 rounded-full bg-[#24483E] px-5 py-2 font-sans text-xs font-semibold text-[#F8F5EF] transition hover:bg-[#103C40]"
                    >
                      Reset Search
                    </button>
                  </div>
                )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
