import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  imagePosition?: string;
  bannerClassName?: string;
  contentContainerClassName?: string;
  inlineMeta?: boolean;
  textWrapperClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  originalImage?: boolean;
  breadcrumbs?: { label: string; href?: string }[];
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imagePosition = "object-center",
  bannerClassName = "pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24",
  contentContainerClassName = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
  inlineMeta = false,
  textWrapperClassName = "max-w-3xl",
  titleClassName = "font-serif text-4xl font-medium leading-[1.1] tracking-tight [text-shadow:0_4px_24px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl text-balance",
  descriptionClassName = "mt-5 max-w-2xl text-base leading-relaxed text-ivory/95 [text-shadow:0_2px_14px_rgba(0,0,0,0.5)] sm:text-lg",
  originalImage = false,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section
      className={`relative overflow-hidden bg-forest-dark text-ivory ${bannerClassName}`}
    >
      <Image
        src={image}
        alt={imageAlt || title}
        fill
        priority
        quality={95}
        sizes="100vw"
        className={
          originalImage
            ? `object-cover ${imagePosition}`
            : `object-cover ${imagePosition} brightness-[1.04] contrast-[1.06] saturate-[1.12]`
        }
      />
      {!originalImage && (
        <>
          {/* Delicate neutral vignette so original photography stays vivid and crisp */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/28 to-black/10" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/35" />
        </>
      )}

      <div className={`relative z-10 ${contentContainerClassName}`}>
        {inlineMeta ? (
          <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav
                aria-label="Breadcrumb"
                className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3.5 py-1 font-sans text-[11px] font-medium text-ivory/90 backdrop-blur-sm"
              >
                <Link href="/" className="transition hover:text-gold-light">
                  Home
                </Link>
                {breadcrumbs.map((b, idx) => (
                  <React.Fragment key={idx}>
                    <ChevronRight className="h-3 w-3 text-ivory/50" />
                    {b.href ? (
                      <Link href={b.href} className="transition hover:text-gold-light">
                        {b.label}
                      </Link>
                    ) : (
                      <span className="font-semibold text-gold-light">{b.label}</span>
                    )}
                  </React.Fragment>
                ))}
              </nav>
            )}
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-black/30 px-3.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {eyebrow}
            </span>
          </div>
        ) : (
          breadcrumbs && breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="mb-5 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-4 py-1.5 font-sans text-xs font-medium text-ivory/90 backdrop-blur-sm"
            >
              <Link href="/" className="transition hover:text-gold-light">
                Home
              </Link>
              {breadcrumbs.map((b, idx) => (
                <React.Fragment key={idx}>
                  <ChevronRight className="h-3.5 w-3.5 text-ivory/50" />
                  {b.href ? (
                    <Link href={b.href} className="transition hover:text-gold-light">
                      {b.label}
                    </Link>
                  ) : (
                    <span className="font-semibold text-gold-light">{b.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )
        )}

        <div className={textWrapperClassName}>
          {!inlineMeta && (
            <div className="mb-4 flex">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-black/25 px-3.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {eyebrow}
              </span>
            </div>
          )}
          <h1 className={titleClassName}>
            {title}
          </h1>
          <p className={descriptionClassName}>
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
