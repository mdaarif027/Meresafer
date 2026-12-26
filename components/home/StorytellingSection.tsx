"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { GsapReveal } from "@/components/animations/GsapReveal";

export function StorytellingSection() {
  return (
    <section className="relative bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Story 1: Editorial spread — Ladakh */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ParallaxImage
              src="/images/editorial-ladakh.jpg"
              alt="Motorcyclist riding across dramatic ochre mountain passes in Ladakh"
              className="aspect-[16/10] w-full rounded-2xl shadow-elevated"
              speed={12}
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
          <GsapReveal className="lg:col-span-5" y={28}>
            <h2 className="font-serif text-3xl font-medium leading-[1.15] text-forest sm:text-4xl lg:text-[2.75rem]">
              Where Silence Meets the Sky in{" "}
              <span className="italic">Ladakh</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Above 15,000 feet, notifications fade and every breath turns
              deliberate. At dawn beside Pangong Tso, wind ripples sapphire
              water while prayer flags hum across distant ridgelines. Our
              acclimatisation-first journeys give you time to linger — sharing
              butter tea inside sunlit monasteries and watching constellations
              emerge over Hanle.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/destinations/ladakh"
                className="group inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition hover:bg-forest-light"
              >
                <span>Read the Guide</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/bike-trips"
                className="gold-underline text-xs font-semibold uppercase tracking-[0.2em] text-forest"
              >
                Explore Bike Expeditions
              </Link>
            </div>
          </GsapReveal>
        </div>

        {/* Story 2: Dual image editorial — Kerala & Rajasthan */}
        <div className="mt-24 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <GsapReveal className="order-2 lg:order-1 lg:col-span-5" y={28}>
            <h2 className="font-serif text-3xl font-medium leading-[1.15] text-forest sm:text-4xl lg:text-[2.75rem]">
              Lanterns on the Water,{" "}
              <span className="italic">Heritage</span> at Dusk
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              From hand-built teakwood houseboats drifting silently past
              cardamom-scented shores in Kerala to amber sandstone palaces
              reflected across Udaipur’s Lake Pichola — India’s quieter luxuries
              reward those who slow down and listen to craft, cuisine, and time.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/destinations/kerala"
                className="group inline-flex items-center gap-2 rounded-full border border-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest transition hover:bg-forest hover:text-ivory"
              >
                <span>Kerala Backwaters</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/destinations/rajasthan"
                className="gold-underline text-xs font-semibold uppercase tracking-[0.2em] text-forest"
              >
                Royal Rajasthan
              </Link>
            </div>
          </GsapReveal>

          <div className="order-1 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:order-2 lg:col-span-7">
            <ParallaxImage
              src="/images/editorial-kerala.jpg"
              alt="Traditional teakwood houseboat glowing at dusk on Kerala backwaters"
              className="aspect-[3/4] w-full rounded-2xl shadow-card"
              speed={10}
              sizes="(max-width: 640px) 100vw, 30vw"
            />
            <ParallaxImage
              src="/images/editorial-rajasthan.jpg"
              alt="Royal sandstone palace overlooking Lake Pichola in Udaipur at sunset"
              className="aspect-[3/4] w-full rounded-2xl shadow-card sm:mt-12"
              speed={14}
              sizes="(max-width: 640px) 100vw, 30vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
