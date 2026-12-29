"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface ShowcaseHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  imagePosition?: string;
  heightClassName?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export function ShowcaseHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imagePosition = "object-center",
  heightClassName = "min-h-[420px] sm:min-h-[470px] lg:min-h-[540px]",
  breadcrumbs,
}: ShowcaseHeroProps) {
  return (
    <section
      className={`relative flex ${heightClassName} flex-col justify-start overflow-hidden bg-forest-dark pt-24 pb-16 text-white sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-24`}
    >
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

      {/* Subtle cinematic scrim solely for crisp text readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/58 via-black/22 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/25" />

      {/* Top Left Copy */}
      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl pt-2 sm:pt-4">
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

          <h1 className="font-sans text-3xl font-bold leading-[1.08] tracking-tight text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.48)] sm:text-4xl md:whitespace-nowrap lg:text-[3.35rem]">
            {title}
          </h1>

          <p className="mt-3 max-w-2xl font-sans text-sm font-normal leading-relaxed text-white/92 [text-shadow:0_2px_14px_rgba(0,0,0,0.55)] sm:text-[15.5px]">
            {description}
          </p>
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
