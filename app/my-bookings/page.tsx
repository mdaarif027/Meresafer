"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Users, MapPin, ArrowUpRight, Compass, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/common/PageHero";
import { formatPrice } from "@/lib/utils";

interface BookingRecord {
  id: string;
  tourSlug: string;
  tourTitle: string;
  destination: string;
  image: string;
  departureDate: string;
  travellers: number;
  totalAmount: number;
  status: string;
  createdAt: string;
}

const defaultBookings: BookingRecord[] = [
  {
    id: "MS-482910",
    tourSlug: "kashmir-grand-valley-escape",
    tourTitle: "Kashmir Grand Valley & Houseboat Escape",
    destination: "Kashmir",
    image: "/images/kashmir-dal.jpg",
    departureDate: "18 Mar 2027",
    travellers: 2,
    totalAmount: 49980,
    status: "Confirmed",
    createdAt: "14 Dec 2026",
  },
  {
    id: "MS-391042",
    tourSlug: "ladakh-royal-enfield-expedition",
    tourTitle: "Ladakh High-Pass Bike Expedition",
    destination: "Ladakh",
    image: "/images/editorial-ladakh.jpg",
    departureDate: "12 Jun 2027",
    travellers: 1,
    totalAmount: 36990,
    status: "Seat Reserved",
    createdAt: "02 Dec 2026",
  },
];

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<BookingRecord[]>(defaultBookings);
  const [userName, setUserName] = useState("Traveller");

  useEffect(() => {
    try {
      const savedUser = window.localStorage.getItem("meresafar_user");
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (parsed.name) setUserName(parsed.name);
      }
      const savedBookings = window.localStorage.getItem("meresafar_bookings");
      if (savedBookings) {
        const parsed = JSON.parse(savedBookings) as BookingRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setBookings([...parsed, ...defaultBookings]);
        }
      }
    } catch {
      // keep defaults gracefully
    }
  }, []);

  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="Traveller Dashboard"
        title={`Welcome Back, ${userName}`}
        description="Track your upcoming departures, review saved enquiries, and revisit past journeys with MereSafar."
        image="/images/hero-banner.jpg"
        breadcrumbs={[{ label: "My Bookings" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
              Your Journeys ({bookings.length})
            </h2>
            <p className="mt-1 text-sm text-muted">
              Any reservation enquiry submitted from a tour page automatically
              appears here.
            </p>
          </div>
          <Link
            href="/trips"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition hover:bg-forest-light"
          >
            <Compass className="h-4 w-4 text-gold-light" />
            <span>Explore More Trips</span>
          </Link>
        </div>

        <div className="space-y-5">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-white shadow-soft transition hover:border-gold/50 sm:flex-row"
            >
              <div className="relative aspect-[16/10] w-full shrink-0 sm:aspect-auto sm:w-64">
                <Image
                  src={booking.image}
                  alt={booking.tourTitle}
                  fill
                  sizes="(max-width: 640px) 100vw, 256px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                      Ref: {booking.id} • Booked {booking.createdAt}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800 border border-emerald-200">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {booking.status}
                    </span>
                  </div>

                  <h3 className="mt-2 font-sans text-xl font-semibold text-forest">
                    {booking.tourTitle}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted sm:text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-gold-dark" />
                      {booking.destination}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-gold-dark" />
                      {booking.departureDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-gold-dark" />
                      {booking.travellers} Guest
                      {booking.travellers > 1 ? "s" : ""}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border-warm/70 pt-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                      Total Estimate
                    </p>
                    <p className="font-sans text-lg font-bold text-forest">
                      {formatPrice(booking.totalAmount)}
                    </p>
                  </div>
                  <Link
                    href={`/trips/${booking.tourSlug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest transition hover:bg-forest hover:text-ivory"
                  >
                    <span>View Itinerary</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
