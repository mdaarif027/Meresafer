"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { GsapReveal } from "@/components/animations/GsapReveal";

interface GalleryShot {
  src: string;
  title: string;
  location: string;
  span: string;
}

const galleryShots: GalleryShot[] = [
  {
    src: "/images/kashmir-dal.jpg",
    title: "Dawn on Dal Lake",
    location: "Srinagar, Kashmir",
    span: "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto md:min-h-[420px]",
  },
  {
    src: "/images/ladakh-pangong.jpg",
    title: "Cobalt Horizons",
    location: "Pangong Tso, Ladakh",
    span: "aspect-[4/3]",
  },
  {
    src: "/images/meghalaya-emerald.jpg",
    title: "Cloud Forest Cascades",
    location: "Cherrapunji, Meghalaya",
    span: "aspect-[4/3]",
  },
  {
    src: "/images/goa-palolem.jpg",
    title: "Golden Crescent Bay",
    location: "South Goa",
    span: "aspect-[4/3]",
  },
  {
    src: "/images/trek-kedarkantha.jpg",
    title: "First Light on the Ridge",
    location: "Kedarkantha, Uttarakhand",
    span: "aspect-[4/3]",
  },
];

export function GalleryPreviewSection() {
  const [selected, setSelected] = useState<GalleryShot | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section className="relative bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            title="Frames From the Road"
            description="Unfiltered postcards captured across our seasonal departures — from quiet morning lakes to high Himalayan passes."
          />
          <Link
            href="/gallery"
            className="group inline-flex shrink-0 items-center gap-2 border-b border-forest/30 pb-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-forest transition hover:border-gold hover:text-gold-dark"
          >
            <span>Open Full Gallery</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <GsapReveal
          triggerOnChildren
          stagger={0.07}
          y={24}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4"
        >
          {galleryShots.map((shot) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setSelected(shot)}
              aria-label={`View ${shot.title} — ${shot.location}`}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-forest-dark text-left ${shot.span}`}
            >
              <Image
                src={shot.src}
                alt={`${shot.title} — ${shot.location}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/80 via-transparent to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-5 translate-y-1 transition-transform duration-300 group-hover:translate-y-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  {shot.location}
                </p>
                <p className="mt-1 font-sans text-base font-semibold text-ivory">
                  {shot.title}
                </p>
              </div>
            </button>
          ))}
        </GsapReveal>
      </div>

      {/* Exact-image fullscreen lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-forest-dark/95 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photo"
              className="absolute top-6 right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition hover:bg-gold hover:text-forest-dark"
            >
              <X className="h-5 w-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl"
            >
              <div className="relative h-[72vh] w-full overflow-hidden rounded-2xl">
                <Image
                  src={selected.src}
                  alt={`${selected.title} — ${selected.location}`}
                  fill
                  quality={95}
                  sizes="92vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 text-center text-ivory">
                <p className="font-sans text-xl font-semibold">
                  {selected.title}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.24em] text-gold-light">
                  {selected.location}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
