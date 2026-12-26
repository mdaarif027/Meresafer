"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";

interface HeroSlide {
  id: string;
  destination: string;
  tag: string;
  heading: string;
  subtitle: string;
  description: string;
  highlights: string[];
  buttonLabel: string;
  href: string;
  image: string;
  imagePosition?: string;
  alt: string;
}

const SLIDE_INTERVAL_MS = 6000;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "manali",
    destination: "Manali",
    tag: "Manali • Himachal Pradesh",
    heading: "Discover Magic of Manali",
    subtitle: "Experience mountains, snow and alpine adventures.",
    description:
      "Wake to misty deodar valleys, stroll riverside cafés in Old Manali, and enjoy sweeping snow views across Solang Valley.",
    highlights: ["Solang Valley", "Old Manali", "Atal Tunnel"],
    buttonLabel: "Explore Manali",
    href: "/destinations/manali",
    image: "/images/hero-manali.jpg",
    alt: "Lush Manali valley with deodar pine forests and snow-capped Himalayan peaks",
  },
  {
    id: "kashmir",
    destination: "Kashmir",
    tag: "Kashmir • Jammu & Kashmir",
    heading: "Paradise Awaits in Kashmir",
    subtitle: "Discover misty valleys and timeless landscapes.",
    description:
      "Drift across calm Dal Lake at sunrise, breathe crisp pine air in Pahalgam, and admire sweeping meadows atop Gulmarg.",
    highlights: ["Dal Lake", "Gulmarg", "Betaab Valley"],
    buttonLabel: "Explore Kashmir",
    href: "/destinations/kashmir",
    image: "/images/hero-kashmir-slider.jpg",
    imagePosition: "object-[center_58%]",
    alt: "Yellow wooden shikara boat gliding across Dal Lake with snow-capped mountains in Srinagar, Kashmir",
  },
  {
    id: "udaipur",
    destination: "Udaipur",
    tag: "Udaipur • City of Lakes",
    heading: "Royal Beauty of Udaipur",
    subtitle: "Explore lakes, palaces and Rajasthan charm.",
    description:
      "Wander marble courtyards, watch twilight turn Lake Pichola to gold, and savour warm hospitality across timeless ghats.",
    highlights: ["Lake Pichola", "City Palace", "Sajjangarh"],
    buttonLabel: "Explore Udaipur",
    href: "/trips/udaipur-weekend-tour",
    image: "/images/hero-udaipur-slider.jpg",
    imagePosition: "object-[center_56%]",
    alt: "Serene Jag Mandir island palace silhouetted against golden sunrise across Lake Pichola in Udaipur",
  },
  {
    id: "jaisalmer",
    destination: "Jaisalmer",
    tag: "Jaisalmer • Golden City",
    heading: "Discover the Golden Desert",
    subtitle: "Experience desert dunes and royal heritage.",
    description:
      "Explore glowing sandstone forts, catch calm reflections at Gadisar Lake, and gather beside bonfires under starry skies.",
    highlights: ["Gadisar Lake", "Jaisalmer Fort", "Sam Dunes"],
    buttonLabel: "Explore Jaisalmer",
    href: "/trips/jaisalmer-backpacking-trip",
    image: "/images/hero-jaisalmer-slider.jpg",
    imagePosition: "object-[center_48%]",
    alt: "Golden shrine architecture shimmering against a deep blue sky and calm reflecting pool",
  },
  {
    id: "goa",
    destination: "Goa",
    tag: "Goa • Konkan Coast",
    heading: "Perfect Beach Escape in Goa",
    subtitle: "Enjoy calm beaches, sunsets and coastal charm.",
    description:
      "Unwind along palm-lined coves in South Goa, stroll pastel heritage lanes, and linger over golden Arabian Sea sunsets.",
    highlights: ["Palolem Beach", "Fontainhas", "Sunset Sails"],
    buttonLabel: "Explore Goa",
    href: "/destinations/goa",
    image: "/images/hero-goa-slider.jpg",
    imagePosition: "object-[center_62%]",
    alt: "Aerial coastal view of golden Goa beach with turquoise waves, palm trees and lush headland",
  },
  {
    id: "spiti",
    destination: "Spiti Valley",
    tag: "Spiti • Himachal Pradesh",
    heading: "Adventure Beyond Ordinary",
    subtitle: "Explore stark peaks and hidden valleys of Spiti.",
    description:
      "Travel cliffside mountain roads to ancient hilltop monasteries, tranquil villages, and the mirror waters of Chandratal.",
    highlights: ["Key Monastery", "Chandratal", "Kunzum Pass"],
    buttonLabel: "Explore Spiti",
    href: "/trips/spiti-valley-winter-and-summer-circuit",
    image: "/images/himachal-spiti.jpg",
    alt: "Cliffside Key Monastery overlooking dramatic high-altitude Spiti Valley mountains",
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const isPlaying = !prefersReducedMotion;
  const activeSlide = HERO_SLIDES[currentIndex];

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPlaying, currentIndex]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = touchStartX.current - endX;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  return (
    <section
      aria-label="Featured travel destinations slider"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-forest-dark pt-28 pb-24 lg:pt-32"
    >
      {/* Animated Background Slides */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={activeSlide.id}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.06 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, scale: 1 }
          }
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.9, ease: "easeInOut" },
            scale: { duration: prefersReducedMotion ? 0 : 6.2, ease: "easeOut" },
          }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src={activeSlide.image}
            alt={activeSlide.alt}
            fill
            priority={currentIndex === 0}
            quality={95}
            loading={currentIndex === 0 ? "eager" : "lazy"}
            sizes="100vw"
            className={`object-cover ${activeSlide.imagePosition || "object-center"} brightness-[1.04] contrast-[1.06] saturate-[1.12]`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle neutral cinematic vignette so original photo colors stay vivid and crisp */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/45 via-transparent to-black/45" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.34)_0%,rgba(0,0,0,0.06)_62%,rgba(0,0,0,0.28)_100%)]" />

      {/* Center Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 text-center sm:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold/60 bg-black/45 px-5 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light shadow-md backdrop-blur-md">
              <Compass className="h-3.5 w-3.5" />
              <span>{activeSlide.tag}</span>
            </div>

            <h1 className="mx-auto max-w-5xl font-serif text-3xl font-semibold leading-[1.1] tracking-tight text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.55),0_6px_30px_rgba(0,0,0,0.5)] sm:text-5xl lg:whitespace-nowrap lg:text-[3.75rem] xl:text-[4.35rem]">
              {activeSlide.heading}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl font-sans text-base font-semibold leading-relaxed text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.65),0_4px_20px_rgba(0,0,0,0.45)] sm:text-lg lg:text-xl">
              {activeSlide.subtitle}
            </p>

            <p className="mx-auto mt-3 max-w-2xl font-sans text-sm font-medium leading-relaxed text-white/95 [text-shadow:0_2px_8px_rgba(0,0,0,0.7),0_4px_18px_rgba(0,0,0,0.5)] sm:text-base">
              {activeSlide.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {activeSlide.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-black/45 px-4 py-1.5 font-sans text-xs font-medium text-white shadow-sm backdrop-blur-md"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-light" />
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={activeSlide.href}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-3.5 font-sans text-sm font-semibold tracking-wide text-forest-dark shadow-elevated transition-all duration-300 hover:bg-white"
              >
                <span>{activeSlide.buttonLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/trips"
                className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-black/35 px-7 py-3.5 font-sans text-sm font-semibold tracking-wide text-white shadow-md backdrop-blur-md transition-all duration-300 hover:border-gold-light hover:bg-forest/85"
              >
                <span>View All Trips</span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
