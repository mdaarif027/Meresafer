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
  imageClassName?: string;
  heightClassName?: string;
  belowHeader?: boolean;
  breadcrumbs?: { label: string; href?: string }[];
}

export function ShowcaseHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imagePosition = "object-center",
  imageClassName = "",
  heightClassName = "min-h-[420px] sm:min-h-[470px] lg:min-h-[540px]",
  belowHeader = false,
  breadcrumbs,
}: ShowcaseHeroProps) {
  const copyContent = (
    <div className="max-w-xl pt-2 sm:pt-4">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/25 bg-black/38 px-3.5 py-1 font-sans text-[11px] font-medium text-white/95 backdrop-blur-md"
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
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-black/35 px-3.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          {eyebrow}
        </span>
      </div>

      <h1 className="font-sans text-3xl font-bold leading-[1.06] tracking-tight text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.58)] sm:text-4xl md:whitespace-nowrap lg:text-[3.5rem]">
        {title}
      </h1>

      <div
        aria-hidden="true"
        className="my-3.5 h-[2px] w-12 rounded-full bg-gold/90"
      />

      <p className="max-w-lg font-sans text-sm font-normal leading-[1.7] text-white/95 [text-shadow:0_2px_12px_rgba(0,0,0,0.72)] sm:text-[15.5px]">
        {description}
      </p>
    </div>
  );

  if (belowHeader) {
    return (
      <section
        className={`relative flex ${heightClassName} flex-col overflow-hidden bg-forest-dark pt-[72px] text-white`}
      >
        <div className="relative flex flex-1 items-start overflow-hidden">
          <Image
            src={image}
            alt={imageAlt || title}
            fill
            priority
            quality={95}
            sizes="100vw"
            className={`object-cover ${imagePosition} ${imageClassName}`}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/48 via-black/18 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/26 via-transparent to-black/18" />

          <div className="relative z-10 mx-auto w-full max-w-[1680px] px-5 pt-6 pb-8 sm:px-8 sm:pt-9 lg:px-12">
            {copyContent}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#C5A46D] via-[#E8A85F] to-[#D97736]"
        />
      </section>
    );
  }

  return (
    <section
      className={`relative flex ${heightClassName} flex-col justify-start overflow-hidden bg-forest-dark pt-24 pb-16 text-white sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-24`}
    >
      <Image
        src={image}
        alt={imageAlt || title}
        fill
        priority
        quality={95}
        sizes="100vw"
        className={`object-cover ${imagePosition}`}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/58 via-black/22 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/25" />

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-5 sm:px-8 lg:px-12">
        {copyContent}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#C5A46D] via-[#E8A85F] to-[#D97736]"
      />
    </section>
  );
}
