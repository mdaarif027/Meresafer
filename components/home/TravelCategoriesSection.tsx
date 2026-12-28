"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { travelCategories } from "@/data/tours";
import { SectionHeading } from "@/components/common/SectionHeading";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function TravelCategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const parent = track.parentElement;
        if (!parent) return;

        const getDistance = () =>
          Math.max(0, track.scrollWidth - parent.clientWidth);

        if (getDistance() <= 20) return;

        gsap.to(track, {
          x: () => -getDistance(),
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-ivory py-20 lg:h-[175vh] lg:py-0"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Ways to Wander"
            description="Whether you seek a brisk weekend mountain reset, a supported motorcycle crossing, or an unhurried island retreat."
          />

          <div className="mt-12 overflow-x-auto pb-4 lg:overflow-visible lg:pb-0">
            <div
              ref={trackRef}
              className="flex gap-6 will-change-transform lg:w-max"
            >
              {travelCategories.map((cat, idx) => (
                <Link
                  key={cat.id}
                  href={cat.href}
                  className="group relative flex h-[400px] w-[290px] shrink-0 flex-col justify-end overflow-hidden rounded-2xl bg-forest-dark shadow-soft sm:h-[430px] sm:w-[340px] lg:w-[380px]"
                >
                  <Image
                    src={cat.image}
                    alt={cat.label}
                    fill
                    sizes="(max-width: 640px) 290px, 380px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/92 via-forest-dark/35 to-transparent" />

                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                    <span className="font-serif text-lg italic text-gold-light">
                      0{idx + 1}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 bg-white/10 text-ivory backdrop-blur-sm transition duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-dark">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="relative z-10 p-6 sm:p-7">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
                      {cat.count} Journeys
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-ivory sm:text-3xl">
                      {cat.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/80">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
