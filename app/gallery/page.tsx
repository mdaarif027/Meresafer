"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin } from "lucide-react";
import { PageHero } from "@/components/common/PageHero";

interface GalleryItem {
  src: string;
  title: string;
  location: string;
  category: "Mountains" | "Coast & Water" | "Heritage" | "International";
}

const galleryItems: GalleryItem[] = [
  { src: "/images/hero-banner.jpg", title: "Himalayan Golden Hour", location: "Kashmir", category: "Mountains" },
  { src: "/images/kashmir-dal.jpg", title: "Morning Shikara Drift", location: "Srinagar, Kashmir", category: "Coast & Water" },
  { src: "/images/editorial-ladakh.jpg", title: "High-Pass Expedition", location: "Ladakh", category: "Mountains" },
  { src: "/images/ladakh-pangong.jpg", title: "Sapphire Waters", location: "Pangong Tso", category: "Coast & Water" },
  { src: "/images/ladakh-monastery.jpg", title: "Clifftop Gompa", location: "Thiksey, Ladakh", category: "Heritage" },
  { src: "/images/ladakh-nubra.jpg", title: "Silver Desert Dunes", location: "Nubra Valley", category: "Mountains" },
  { src: "/images/manali-valley.jpg", title: "Deodar Valley Mist", location: "Manali, Himachal", category: "Mountains" },
  { src: "/images/himachal-spiti.jpg", title: "Ancient Key Monastery", location: "Spiti Valley", category: "Heritage" },
  { src: "/images/himachal-chandratal.jpg", title: "Moon Lake Silence", location: "Chandratal, Spiti", category: "Coast & Water" },
  { src: "/images/editorial-rajasthan.jpg", title: "Lake Pichola Dusk", location: "Udaipur, Rajasthan", category: "Heritage" },
  { src: "/images/rajasthan-jaipur.jpg", title: "Amber Fort Ramparts", location: "Jaipur, Rajasthan", category: "Heritage" },
  { src: "/images/editorial-kerala.jpg", title: "Lantern Houseboat", location: "Alleppey, Kerala", category: "Coast & Water" },
  { src: "/images/kerala-munnar.jpg", title: "Emerald Tea Ridges", location: "Munnar, Kerala", category: "Mountains" },
  { src: "/images/goa-palolem.jpg", title: "Palolem Sunset", location: "South Goa", category: "Coast & Water" },
  { src: "/images/meghalaya-emerald.jpg", title: "Cloud Forest Plunge", location: "Cherrapunji, Meghalaya", category: "Coast & Water" },
  { src: "/images/trek-kedarkantha.jpg", title: "Winter Summit Ridge", location: "Kedarkantha, Uttarakhand", category: "Mountains" },
  { src: "/images/adventure-rafting.jpg", title: "Ganges Rapids", location: "Rishikesh", category: "Coast & Water" },
  { src: "/images/intl-bali.jpg", title: "Ubud Rice Terraces", location: "Bali, Indonesia", category: "International" },
  { src: "/images/intl-vietnam.jpg", title: "Ha Long Horizons", location: "Vietnam", category: "International" },
  { src: "/images/intl-thailand.jpg", title: "Maya Bay Lagoons", location: "Krabi, Thailand", category: "International" },
  { src: "/images/intl-dubai.jpg", title: "Marina Twilight", location: "Dubai, UAE", category: "International" },
];

const categories = ["All", "Mountains", "Coast & Water", "Heritage", "International"] as const;

export default function GalleryPage() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visible =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="Visual Archive"
        title="Travel Gallery"
        description="Postcards of dawn light, mountain silence, sandstone palaces, and calm coastal tides from our journeys across India and abroad."
        image="/images/meghalaya-emerald.jpg"
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Filters */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                filter === cat
                  ? "bg-forest text-ivory"
                  : "border border-border-warm bg-white text-forest hover:border-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <button
              key={item.src}
              onClick={() => setSelected(item)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-forest-dark text-left shadow-soft"
            >
              <Image
                src={item.src}
                alt={`${item.title} — ${item.location}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  <MapPin className="h-3 w-3" />
                  {item.location}
                </p>
                <p className="mt-1 font-sans text-lg font-semibold text-ivory">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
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
              onClick={() => setSelected(null)}
              aria-label="Close photo"
              className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory hover:bg-gold hover:text-forest-dark"
            >
              <X className="h-5 w-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src={selected.src}
                  alt={selected.title}
                  fill
                  sizes="90vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 text-center text-ivory">
                <p className="font-sans text-xl font-semibold">{selected.title}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.24em] text-gold-light">
                  {selected.location}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
