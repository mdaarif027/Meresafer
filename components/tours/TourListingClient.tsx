"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import type { Tour, TripCategory } from "@/data/tours";
import { TourCard } from "@/components/tours/TourCard";
import { normalizeSearchText, scoreTourMatch, tokenizeQuery } from "@/lib/search";

interface TourListingClientProps {
  initialTours: Tour[];
  defaultCategory?: TripCategory | "all";
  lockCategory?: boolean;
  initialSearch?: string;
  initialDestination?: string;
}

const categoryTabs: { id: TripCategory | "all"; label: string }[] = [
  { id: "all", label: "All Journeys" },
  { id: "weekend", label: "Weekend Trips" },
  { id: "trek", label: "Treks" },
  { id: "adventure", label: "Adventure" },
  { id: "bike", label: "Bike Trips" },
  { id: "international", label: "International" },
];

const durationOptions = [
  { id: "all", label: "Any Duration" },
  { id: "short", label: "3 – 5 Days" },
  { id: "medium", label: "6 – 7 Days" },
  { id: "long", label: "8+ Days" },
];

const priceOptions = [
  { id: "all", label: "Any Budget" },
  { id: "under15", label: "Under ₹15,000" },
  { id: "15to30", label: "₹15,000 – ₹30,000" },
  { id: "over30", label: "Above ₹30,000" },
];

export function TourListingClient({
  initialTours,
  defaultCategory = "all",
  lockCategory = false,
  initialSearch = "",
  initialDestination = "all",
}: TourListingClientProps) {
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState<TripCategory | "all">(defaultCategory);
  const [destination, setDestination] = useState(initialDestination);
  const [duration, setDuration] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState<"popular" | "price-asc" | "price-desc" | "duration">("popular");
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    setSearch(initialSearch);
  }, [initialSearch]);

  useEffect(() => {
    setCategory(defaultCategory);
  }, [defaultCategory]);

  useEffect(() => {
    setDestination(initialDestination);
  }, [initialDestination]);

  const destinationOptions = useMemo(() => {
    const names = Array.from(new Set(initialTours.map((t) => t.destination)));
    return ["all", ...names.sort()];
  }, [initialTours]);

  const filteredTours = useMemo(() => {
    const normalizedQuery = normalizeSearchText(search);
    const tokens = tokenizeQuery(search);
    const list = initialTours.filter((t) => {
      if (category !== "all" && t.category !== category) return false;
      if (destination !== "all" && t.destination !== destination) return false;

      if (duration === "short" && t.days > 5) return false;
      if (duration === "medium" && (t.days < 6 || t.days > 7)) return false;
      if (duration === "long" && t.days < 8) return false;

      if (priceRange === "under15" && t.price >= 15000) return false;
      if (priceRange === "15to30" && (t.price < 15000 || t.price > 30000)) return false;
      if (priceRange === "over30" && t.price <= 30000) return false;

      if (normalizedQuery && scoreTourMatch(t, normalizedQuery, tokens) === 0) {
        return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "duration") return a.days - b.days;
      if (normalizedQuery) {
        return (
          scoreTourMatch(b, normalizedQuery, tokens) -
          scoreTourMatch(a, normalizedQuery, tokens)
        );
      }
      return b.popularScore - a.popularScore;
    });
  }, [initialTours, search, category, destination, duration, priceRange, sortBy]);

  const visibleTours = filteredTours.slice(0, visibleCount);
  const hasFilters =
    search !== "" ||
    (!lockCategory && category !== "all") ||
    destination !== "all" ||
    duration !== "all" ||
    priceRange !== "all";

  const resetFilters = () => {
    setSearch("");
    if (!lockCategory) setCategory("all");
    setDestination("all");
    setDuration("all");
    setPriceRange("all");
    setSortBy("popular");
    setVisibleCount(12);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Category Tabs */}
      {!lockCategory && (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {categoryTabs.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setCategory(tab.id);
                  setVisibleCount(12);
                }}
                className={`relative rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? "text-ivory"
                    : "border border-border-warm bg-white text-forest hover:border-gold"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="listing-cat-pill"
                    className="absolute inset-0 rounded-full bg-forest"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Filter Toolbar */}
      <div className="mb-10 rounded-2xl border border-border-warm bg-white p-4 shadow-soft sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="relative sm:col-span-2 lg:col-span-4">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gold-dark" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search trips, destinations, departures..."
              className="w-full rounded-xl border border-border-warm bg-ivory/60 py-2.5 pr-4 pl-10 text-sm text-forest placeholder:text-muted focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            aria-label="Filter by destination"
            className="rounded-xl border border-border-warm bg-ivory/60 px-3.5 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none lg:col-span-2"
          >
            {destinationOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt === "all" ? "All Destinations" : opt}
              </option>
            ))}
          </select>

          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            aria-label="Filter by price range"
            className="rounded-xl border border-border-warm bg-ivory/60 px-3.5 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none lg:col-span-2"
          >
            {priceOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>

          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            aria-label="Filter by duration"
            className="rounded-xl border border-border-warm bg-ivory/60 px-3.5 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none lg:col-span-2"
          >
            {durationOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(
                e.target.value as "popular" | "price-asc" | "price-desc" | "duration"
              )
            }
            aria-label="Sort journeys"
            className="rounded-xl border border-border-warm bg-ivory/60 px-3.5 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none lg:col-span-2"
          >
            <option value="popular">Sort: Popularity</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="duration">Duration: Shortest</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-warm/60 pt-3 text-xs text-muted">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-gold-dark" />
            <span>
              Showing <strong className="text-forest">{visibleTours.length}</strong>{" "}
              of <strong className="text-forest">{filteredTours.length}</strong>{" "}
              curated journeys
            </span>
          </div>
          {hasFilters && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-semibold text-forest transition hover:text-gold-dark"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {visibleTours.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleTours.map((tour) => (
              <TourCard key={tour.slug} tour={tour} />
            ))}
          </div>

          {filteredTours.length > visibleCount && (
            <div className="mt-14 text-center">
              <button
                onClick={() => setVisibleCount((c) => c + 6)}
                className="inline-flex items-center gap-2 rounded-full border border-forest bg-transparent px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-forest transition hover:bg-forest hover:text-ivory"
              >
                Load More Journeys ({filteredTours.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-border-warm bg-white px-6 py-16 text-center shadow-soft">
          <h3 className="font-serif text-2xl text-forest">
            No journeys match your current filters
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Broaden your budget, duration, or destination filter to explore our
            full handcrafted collection.
          </p>
          <button
            onClick={resetFilters}
            className="mt-6 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition hover:bg-forest-light"
          >
            View All Journeys
          </button>
        </div>
      )}
    </div>
  );
}
