"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Star,
  Users,
  Compass,
  ShieldCheck,
  Headphones,
} from "lucide-react";

interface ShowcaseHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  imagePosition?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

const STATS = [
  {
    icon: Star,
    value: "4.9★",
    label: "Rating",
    sub: "Verified Guest Reviews",
  },
  {
    icon: Users,
    value: "12,400+",
    label: "Travellers",
    sub: "Hosted Across India",
  },
  {
    icon: Compass,
    value: "45+",
    label: "Curated Routes",
    sub: "Mountains, Lakes & Coast",
  },
  {
    icon: ShieldCheck,
    value: "96%",
    label: "Repeat Guests",
    sub: "Trusted & Referred",
  },
  {
    icon: Headphones,
    value: "24 / 7",
    label: "Concierge",
    sub: "Dedicated Trip Support",
  },
];

export function ShowcaseHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imagePosition = "object-center",
  breadcrumbs,
}: ShowcaseHeroProps) {
  return (
    <section className="relative flex min-h-[450px] flex-col justify-between overflow-hidden bg-forest-dark pt-24 pb-7 text-white sm:min-h-[490px] sm:pt-28 sm:pb-8 lg:min-h-[540px] lg:pt-28 lg:pb-9">
      {/* Full-bleed background photograph (original colors preserved) */}
      <Image
        src={image}
        alt={imageAlt || title}
        fill
        priority
        quality={95}
        sizes="100vw"
        className={`object-cover ${imagePosition}`}
      />

      {/* Subtle cinematic scrim solely for crisp text & stats readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/58 via-black/22 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/48" />

      {/* Top Left Copy */}
      <div className="relative z-10 mx-auto w-full max-w-[1680px] flex-1 px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl pt-2 sm:pt-4">
          <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav
                aria-label="Breadcrumb"
                className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/25 bg-black/32 px-3.5 py-1 font-sans text-[11px] font-medium text-white/90 backdrop-blur-sm"
              >
                <Link href="/" className="transition hover:text-gold-light">
                  Home
                </Link>
                {breadcrumbs.map((b, idx) => (
                  <React.Fragment key={idx}>
                    <ChevronRight className="h-3 w-3 text-white/55" />
                    {b.href ? (
                      <Link
                        href={b.href}
                        className="transition hover:text-gold-light"
                      >
                        {b.label}
                      </Link>
                    ) : (
                      <span className="font-semibold text-gold-light">
                        {b.label}
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </nav>
            )}
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-black/28 px-3.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {eyebrow}
            </span>
          </div>

          <h1 className="font-sans text-3xl font-bold leading-[1.08] tracking-tight text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.48)] sm:text-4xl lg:text-[3.35rem]">
            {title}
          </h1>

          <p className="mt-3 max-w-lg font-sans text-sm font-normal leading-relaxed text-white/92 [text-shadow:0_2px_14px_rgba(0,0,0,0.55)] sm:text-[15.5px]">
            {description}
          </p>
        </div>
      </div>

      {/* Bottom Translucent Glass Stats Bar */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-[1260px] px-4 sm:px-6 lg:mt-12 lg:px-8">
        <div className="rounded-2xl border border-white/15 bg-[#101c28]/78 px-4 py-4 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-7 sm:py-4.5">
          <div className="grid grid-cols-2 gap-y-4 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-white/15">
            {STATS.map(({ icon: Icon, value, label, sub }, idx) => (
              <div
                key={label}
                className={`flex flex-col px-2.5 sm:px-4 ${
                  idx === STATS.length - 1 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div className="flex items-center gap-2 font-sans text-lg font-bold tracking-tight text-white sm:text-xl">
                  <Icon className="h-4 w-4 shrink-0 text-gold-light sm:h-[18px] sm:w-[18px]" />
                  <span className="whitespace-nowrap">{value}</span>
                </div>
                <p className="mt-1 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-white/90">
                  {label}
                </p>
                <p className="mt-0.5 font-sans text-[11px] text-white/70">
                  {sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slim bottom accent bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#C5A46D] via-[#E8A85F] to-[#D97736]"
      />
    </section>
  );
}
