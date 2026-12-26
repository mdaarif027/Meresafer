"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { destinations } from "@/data/destinations";
import { SectionHeading } from "@/components/common/SectionHeading";

export function PopularDestinationsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const items = [...destinations, ...destinations];

  const getStepWidth = useCallback(() => {
    const el = scrollRef.current;
    if (!el || !el.firstElementChild) return 296;
    const card = el.firstElementChild as HTMLElement;
    const styles = window.getComputedStyle(el);
    const gap = parseFloat(styles.columnGap || styles.gap || "20") || 20;
    return card.offsetWidth + gap;
  }, []);

  const scrollByStep = useCallback(
    (direction: "prev" | "next") => {
      const el = scrollRef.current;
      if (!el) return;
      const step = getStepWidth();
      const halfWidth = el.scrollWidth / 2;

      if (direction === "next") {
        if (el.scrollLeft >= halfWidth - 4) {
          el.scrollLeft = el.scrollLeft - halfWidth;
        }
        el.scrollBy({ left: step, behavior: "smooth" });
      } else {
        if (el.scrollLeft <= 4) {
          el.scrollLeft = el.scrollLeft + halfWidth;
        }
        el.scrollBy({ left: -step, behavior: "smooth" });
      }
    },
    [getStepWidth]
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || isPaused) return;

    const timer = window.setInterval(() => {
      scrollByStep("next");
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isPaused, scrollByStep]);

  return (
    <section className="relative bg-ivory pt-10 pb-14 lg:pt-12 lg:pb-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="left"
          title="Popular Destinations"
          description="From snow-draped Himalayan sanctuaries to palm-lined southern backwaters, explore the eight regions our travellers cherish most."
        />
      </div>

      {/* Minimalist Portrait Destination Slider */}
      <div
        className="relative mx-auto mt-9 w-full max-w-[1680px] px-6 sm:px-10 lg:px-12"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left Arrow */}
        <button
          type="button"
          onClick={() => scrollByStep("prev")}
          aria-label="Scroll destinations left"
          className="absolute top-1/2 left-2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-warm bg-white text-forest shadow-card transition hover:scale-105 hover:bg-forest hover:text-ivory sm:left-4"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Cards Track */}
        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((dest, idx) => (
            <Link
              key={`${dest.slug}-${idx}`}
              href={`/destinations/${dest.slug}`}
              className="group relative aspect-[3/4.25] w-[76%] shrink-0 snap-start overflow-hidden rounded-2xl bg-forest-dark shadow-soft sm:w-[calc((100%-40px)/3)] lg:w-[calc((100%-80px)/5)]"
            >
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                quality={92}
                sizes="(max-width: 640px) 220px, (max-width: 1024px) 245px, 285px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <span className="absolute bottom-5 left-5 right-4 truncate font-sans text-base font-bold uppercase tracking-[0.06em] text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.45)] sm:text-[17px]">
                {dest.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={() => scrollByStep("next")}
          aria-label="Scroll destinations right"
          className="absolute top-1/2 right-2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-warm bg-white text-forest shadow-card transition hover:scale-105 hover:bg-forest hover:text-ivory sm:right-4"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
