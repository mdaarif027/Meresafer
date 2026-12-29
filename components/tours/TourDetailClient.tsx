"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Clock,
  Users,
  Star,
  Calendar,
  Check,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  PhoneCall,
  Sparkles,
  Info,
  Maximize2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import type { Tour } from "@/data/tours";
import { TourCard } from "@/components/tours/TourCard";
import { formatPrice } from "@/lib/utils";

interface TourDetailClientProps {
  tour: Tour;
  relatedTours: Tour[];
}

export function TourDetailClient({ tour, relatedTours }: TourDetailClientProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [openDay, setOpenDay] = useState<number>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedDate, setSelectedDate] = useState(tour.departureDates[0] || "");
  const [travellers, setTravellers] = useState(2);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingDone, setBookingDone] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [notes, setNotes] = useState("");

  const galleryCount = tour.gallery.length;
  const activeSrc = tour.gallery[activeImage] || tour.image;

  const getObjectPosition = (src: string) =>
    src === "/images/khatu-shyam-dome-2.jpg"
      ? "object-[center_30%]"
      : src === "/images/ladakh-camp-tent.jpg"
        ? "object-[center_78%]"
        : "object-center";

  // Auto-advance gallery every 2.6s when multiple images exist
  useEffect(() => {
    if (galleryCount <= 1 || (galleryPaused && !lightboxOpen)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveImage((prev) => (prev + 1) % galleryCount);
    }, 2600);

    return () => window.clearInterval(timer);
  }, [galleryCount, galleryPaused, lightboxOpen, activeImage]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (galleryCount > 1 && e.key === "ArrowRight") {
        setActiveImage((prev) => (prev + 1) % galleryCount);
      }
      if (galleryCount > 1 && e.key === "ArrowLeft") {
        setActiveImage((prev) => (prev - 1 + galleryCount) % galleryCount);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, galleryCount]);

  const totalEstimate = tour.price * travellers;

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(
        window.localStorage.getItem("meresafar_bookings") || "[]"
      );
      const newBooking = {
        id: `MS-${Math.floor(100000 + Math.random() * 900000)}`,
        tourSlug: tour.slug,
        tourTitle: tour.title,
        destination: tour.destination,
        image: tour.image,
        departureDate: selectedDate,
        travellers,
        totalAmount: totalEstimate,
        status: "Confirmed Enquiry",
        guestName: guestName || "Guest Traveller",
        createdAt: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      };
      window.localStorage.setItem(
        "meresafar_bookings",
        JSON.stringify([newBooking, ...existing])
      );
    } catch {
      // Ignore storage errors gracefully
    }
    setBookingDone(true);
  };

  return (
    <div className="bg-ivory pt-24 pb-20 sm:pt-28 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted"
        >
          <Link href="/" className="hover:text-forest">
            Home
          </Link>
          <span>/</span>
          <Link href="/trips" className="hover:text-forest">
            All Trips
          </Link>
          <span>/</span>
          <span className="font-medium text-forest">{tour.title}</span>
        </nav>

        {/* Title Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-3xl flex-1">
            <span className="inline-flex items-center rounded-full border border-gold/40 bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              {tour.categoryLabel}
            </span>
            <h1
              style={{ fontFamily: "var(--font-primary)" }}
              className="mt-3 font-sans text-2xl font-bold leading-[1.18] tracking-tight text-forest sm:text-3xl lg:text-[2.65rem]"
            >
              {tour.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-gold-dark" />
                {tour.destination} (Departs {tour.departure})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gold-dark" />
                {tour.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-gold-dark" />
                {tour.groupSize}
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-forest">
                <Star className="h-4 w-4 fill-gold text-gold" />
                {tour.rating.toFixed(1)}{" "}
                <span className="font-normal text-muted">
                  ({tour.reviewsCount} reviews)
                </span>
              </span>
            </div>
          </div>

          {tour.showPrice !== false && (
            <div className="shrink-0 text-left lg:text-right">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                Starting Price
              </p>
              <div className="mt-0.5 flex items-baseline gap-2.5 lg:justify-end">
                <span className="font-sans text-3xl font-bold text-forest sm:text-4xl">
                  {formatPrice(tour.price)}
                </span>
                {tour.originalPrice && (
                  <span className="text-sm text-muted line-through">
                    {formatPrice(tour.originalPrice)}
                  </span>
                )}
                <span className="text-xs text-muted">/ person</span>
              </div>
            </div>
          )}
        </div>

        {/* Image Gallery */}
        <div
          className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12"
          onMouseEnter={() => setGalleryPaused(true)}
          onMouseLeave={() => setGalleryPaused(false)}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ivory-dark shadow-card lg:col-span-9">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={activeSrc}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={activeSrc}
                  alt={tour.title}
                  fill
                  priority={activeImage === 0}
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 75vw"
                  className={`object-cover ${getObjectPosition(activeSrc)}`}
                />
              </motion.div>
            </AnimatePresence>

            {galleryCount > 1 && (
              <span className="absolute top-4 left-4 z-10 rounded-full bg-forest-dark/70 px-3 py-1 font-sans text-xs font-medium text-ivory backdrop-blur-sm">
                {activeImage + 1} / {galleryCount}
              </span>
            )}

            <button
              onClick={() => setLightboxOpen(true)}
              aria-label="Expand image gallery"
              className="absolute right-4 bottom-4 z-10 inline-flex items-center gap-2 rounded-full bg-forest-dark/75 px-4 py-2 text-xs font-medium text-ivory backdrop-blur-sm transition hover:bg-gold hover:text-forest-dark"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>View Gallery ({galleryCount})</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:col-span-3 lg:grid-cols-1 lg:grid-rows-3">
            {tour.gallery.slice(0, 3).map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition lg:aspect-auto lg:h-full ${
                  activeImage === idx
                    ? "border-gold shadow-soft"
                    : "border-transparent hover:border-gold/50"
                }`}
              >
                <Image
                  src={img}
                  alt={`${tour.title} photo ${idx + 1}`}
                  fill
                  quality={90}
                  sizes="25vw"
                  className={`object-cover ${getObjectPosition(img)}`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Main Content + Sticky Booking Sidebar */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="space-y-12 lg:col-span-8">
            {/* Overview */}
            <section>
              <h2 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                Journey Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {tour.overview}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: "Duration", value: tour.duration },
                  { label: "Difficulty", value: tour.difficulty },
                  { label: "Departure", value: tour.departure },
                  { label: "Group Size", value: tour.groupSize },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-border-warm bg-white p-4"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-forest">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Highlights */}
            <section className="rounded-2xl border border-border-warm bg-white p-6 shadow-soft sm:p-8">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-gold-dark" />
                <h2 className="font-serif text-2xl font-medium text-forest">
                  Trip Highlights
                </h2>
              </div>
              <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {tour.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-charcoal/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Day-wise Itinerary Accordion */}
            <section>
              <h2 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                Day-by-Day Itinerary
              </h2>
              <div className="mt-6 space-y-3">
                {tour.itinerary.map((item) => {
                  const isOpen = openDay === item.day;
                  return (
                    <div
                      key={item.day}
                      className={`overflow-hidden rounded-2xl border transition ${
                        isOpen
                          ? "border-gold/60 bg-white shadow-soft"
                          : "border-border-warm bg-white/80 hover:border-gold/40"
                      }`}
                    >
                      <button
                        onClick={() => setOpenDay(isOpen ? -1 : item.day)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                      >
                        <div className="flex items-center gap-4">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest font-sans text-xs font-semibold text-gold-light">
                            D{item.day}
                          </span>
                          <div>
                            <h3 className="font-sans text-base font-semibold text-forest">
                              {item.title}
                            </h3>
                            {item.highlight && !isOpen && (
                              <p className="text-xs text-gold-dark">
                                {item.highlight}
                              </p>
                            )}
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-forest transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-border-warm/60 px-5 pt-4 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:pl-20">
                              <p>{item.description}</p>
                              {item.highlight && (
                                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-ivory px-3 py-1 text-xs font-medium text-forest">
                                  <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
                                  Highlight: {item.highlight}
                                </p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Inclusions & Exclusions */}
            <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-forest/15 bg-white p-6 shadow-soft">
                <h3 className="font-serif text-xl font-medium text-forest">
                  What&rsquo;s Included
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-charcoal/85">
                  {tour.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border-warm bg-white p-6 shadow-soft">
                <h3 className="font-serif text-xl font-medium text-forest">
                  What&rsquo;s Excluded
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-muted">
                  {tour.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-700/80" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Important Info */}
            <section className="rounded-2xl border border-gold/35 bg-ivory-dark/60 p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Info className="h-5 w-5 text-gold-dark" />
                <h3 className="font-serif text-xl font-medium text-forest">
                  Important Information
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
                {tour.importantInfo.map((info) => (
                  <li key={info} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    <span>{info}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Tour FAQs */}
            {tour.faqs.length > 0 && (
              <section>
                <h2 className="font-serif text-2xl font-medium text-forest">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5 space-y-3">
                  {tour.faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.question}
                        className="rounded-xl border border-border-warm bg-white"
                      >
                        <button
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-forest"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="border-t border-border-warm/60 px-5 pt-3 pb-4 text-sm leading-relaxed text-muted">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          {/* Right Sticky Booking Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl border border-gold/35 bg-white p-6 shadow-card sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                Reserve Your Seat
              </p>
              {tour.showPrice !== false ? (
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-sans text-3xl font-bold text-forest">
                    {formatPrice(tour.price)}
                  </span>
                  <span className="text-xs text-muted">per traveller</span>
                </div>
              ) : (
                <p className="mt-2 font-sans text-xl font-semibold text-forest">
                  Price on Request
                </p>
              )}

              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                    <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                    Select Departure Batch
                  </label>
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full rounded-xl border border-border-warm bg-ivory/60 px-4 py-3 text-sm font-medium text-forest focus:border-forest focus:bg-white focus:outline-none"
                  >
                    {tour.departureDates.map((date) => (
                      <option key={date} value={date}>
                        {date}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                    <Users className="h-3.5 w-3.5 text-gold-dark" />
                    Number of Travellers
                  </label>
                  <div className="flex items-center justify-between rounded-xl border border-border-warm bg-ivory/60 px-3 py-2">
                    <button
                      type="button"
                      onClick={() => setTravellers((t) => Math.max(1, t - 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-semibold text-forest shadow-sm hover:bg-forest hover:text-ivory"
                    >
                      −
                    </button>
                    <span className="text-sm font-semibold text-forest">
                      {travellers} {travellers === 1 ? "Guest" : "Guests"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setTravellers((t) => Math.min(12, t + 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-semibold text-forest shadow-sm hover:bg-forest hover:text-ivory"
                    >
                      +
                    </button>
                  </div>
                </div>

                {tour.showPrice !== false && (
                  <div className="flex items-center justify-between rounded-xl bg-ivory px-4 py-3 text-sm">
                    <span className="text-muted">Estimated Total</span>
                    <span className="font-sans text-lg font-bold text-forest">
                      {formatPrice(totalEstimate)}
                    </span>
                  </div>
                )}

                <button
                  onClick={() => {
                    setBookingDone(false);
                    setBookingOpen(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-ivory shadow-soft transition hover:bg-gold hover:text-forest-dark"
                >
                  <span>Book / Send Enquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-border-warm px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest transition hover:border-forest"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-gold-dark" />
                  <span>Request Custom Date</span>
                </Link>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-border-warm/70 pt-5 text-xs text-muted">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
                  Free rescheduling up to 21 days before departure
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-gold-dark" />
                  Only 20% advance needed to confirm seats
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Trips */}
        <section className="mt-20 border-t border-border-warm pt-16">
          <h2 className="font-serif text-3xl font-medium text-forest">
            You May Also Enjoy
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
            {relatedTours.map((rt) => (
              <TourCard key={rt.slug} tour={rt} />
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox Modal (auto-slides every 2.6s when multiple images exist) */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-forest-dark/95 p-4 backdrop-blur-md"
          >
            <button
              onClick={() => setLightboxOpen(false)}
              aria-label="Close gallery"
              className="absolute top-6 right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition hover:bg-gold hover:text-forest-dark"
            >
              <X className="h-5 w-5" />
            </button>

            {galleryCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImage((prev) => (prev - 1 + galleryCount) % galleryCount);
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 bg-forest-dark/60 text-ivory backdrop-blur-sm transition hover:bg-gold hover:text-forest-dark sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImage((prev) => (prev + 1) % galleryCount);
                  }}
                  aria-label="Next image"
                  className="absolute right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 bg-forest-dark/60 text-ivory backdrop-blur-sm transition hover:bg-gold hover:text-forest-dark sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative h-[74vh] w-full max-w-5xl overflow-hidden rounded-2xl"
            >
              <AnimatePresence mode="sync" initial={false}>
                <motion.div
                  key={activeSrc}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeSrc}
                    alt={`${tour.title} photo ${activeImage + 1}`}
                    fill
                    quality={95}
                    sizes="92vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              {galleryCount > 1 && (
                <span className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/55 px-4 py-1 font-sans text-xs font-medium text-ivory backdrop-blur-sm">
                  {activeImage + 1} / {galleryCount}
                </span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Booking / Enquiry Modal */}
      <AnimatePresence>
        {bookingOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBookingOpen(false)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-forest-dark/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-gold/30 bg-ivory shadow-elevated"
            >
              <div className="flex items-center justify-between border-b border-border-warm bg-white px-6 py-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                    MereSafar Concierge
                  </p>
                  <h3 className="font-sans text-lg font-semibold text-forest">
                    {bookingDone ? "Enquiry Received" : "Complete Your Reservation"}
                  </h3>
                </div>
                <button
                  onClick={() => setBookingOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border-warm text-forest hover:bg-forest hover:text-ivory"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6">
                {bookingDone ? (
                  <div className="py-4 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
                    <h4 className="mt-4 font-serif text-2xl text-forest">
                      Your Seat Request is Saved!
                    </h4>
                    <p className="mt-2 text-sm text-muted">
                      Our travel desk will connect with you shortly to confirm
                      room preferences and departure details for{" "}
                      <strong className="text-forest">{tour.title}</strong> (
                      {selectedDate}, {travellers} guest
                      {travellers > 1 ? "s" : ""}).
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <Link
                        href="/my-bookings"
                        className="rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-forest-light"
                      >
                        View My Bookings
                      </Link>
                      <button
                        onClick={() => setBookingOpen(false)}
                        className="rounded-full border border-border-warm px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest hover:border-forest"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleConfirmBooking} className="space-y-4">
                    <div className="rounded-xl bg-white p-3.5 text-xs text-muted border border-border-warm">
                      <p className="font-sans text-sm font-semibold text-forest">
                        {tour.title}
                      </p>
                      <p className="mt-1">
                        {selectedDate} • {travellers} Traveller
                        {travellers > 1 ? "s" : ""} • Estimate{" "}
                        <strong className="text-forest">
                          {formatPrice(totalEstimate)}
                        </strong>
                      </p>
                    </div>

                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-border-warm bg-white px-4 py-3 text-sm text-forest focus:border-forest focus:outline-none"
                    />
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="Email Address"
                        className="w-full rounded-xl border border-border-warm bg-white px-4 py-3 text-sm text-forest focus:border-forest focus:outline-none"
                      />
                      <input
                        type="tel"
                        required
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="Phone / WhatsApp"
                        className="w-full rounded-xl border border-border-warm bg-white px-4 py-3 text-sm text-forest focus:border-forest focus:outline-none"
                      />
                    </div>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Room preferences, dietary needs, or questions (optional)"
                      className="w-full rounded-xl border border-border-warm bg-white px-4 py-3 text-sm text-forest focus:border-forest focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-full bg-forest py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition hover:bg-gold hover:text-forest-dark"
                    >
                      Confirm Enquiry Request
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
