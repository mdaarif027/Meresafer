"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getDestinationBySlug, type Destination } from "@/data/destinations";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SunsetChapterConfig {
  id: string;
  slug: string;
  phase: string;
  timeLabel: string;
  image: string;
  imageAlt: string;
}

const CHAPTER_CONFIGS: SunsetChapterConfig[] = [
  {
    id: "morning",
    slug: "kashmir",
    phase: "01",
    timeLabel: "Morning Sky",
    image: "/images/kashmir-sonamarg-meadow.jpg",
    imageAlt: "Sunlit alpine meadows and pine ridge beneath bright morning clouds in Kashmir",
  },
  {
    id: "golden",
    slug: "rajasthan",
    phase: "02",
    timeLabel: "Golden Hour",
    image: "/images/jaisalmer-gadisar.jpg",
    imageAlt: "Sandstone pavilions mirrored across calm golden water at Gadisar Lake in Rajasthan",
  },
  {
    id: "sunset",
    slug: "goa",
    phase: "03",
    timeLabel: "Twilight Coast",
    image: "/images/goa-palolem.jpg",
    imageAlt: "Palm-lined crescent bay glowing under warm sunset light in South Goa",
  },
];

interface ResolvedChapter extends SunsetChapterConfig {
  destination: Destination;
}

export function SunsetScrollSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const skyGoldenRef = useRef<HTMLDivElement>(null);
  const skySunsetRef = useRef<HTMLDivElement>(null);
  const skyTwilightRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const topVeilRef = useRef<HTMLDivElement>(null);

  const sunGroupRef = useRef<HTMLDivElement>(null);
  const sunWarmCoreRef = useRef<HTMLDivElement>(null);
  const sunSunsetCoreRef = useRef<HTMLDivElement>(null);
  const sunHaloRef = useRef<HTMLDivElement>(null);
  const horizonGlowRef = useRef<HTMLDivElement>(null);

  const cloudBackRef = useRef<HTMLDivElement>(null);
  const cloudBackWarmRef = useRef<HTMLDivElement>(null);
  const cloudMidRef = useRef<HTMLDivElement>(null);
  const cloudMidWarmRef = useRef<HTMLDivElement>(null);
  const cloudRightRef = useRef<HTMLDivElement>(null);
  const cloudRightWarmRef = useRef<HTMLDivElement>(null);

  const ridgeFarRef = useRef<HTMLDivElement>(null);
  const ridgeMidRef = useRef<HTMLDivElement>(null);
  const ridgeNearRef = useRef<HTMLDivElement>(null);
  const ridgeFarShadeRef = useRef<HTMLDivElement>(null);

  const progressFillRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const chapterImageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const phaseLabelRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const chapters = useMemo<ResolvedChapter[]>(() => {
    return CHAPTER_CONFIGS.map((cfg) => {
      const dest = getDestinationBySlug(cfg.slug);
      return dest ? { ...cfg, destination: dest } : null;
    }).filter((item): item is ResolvedChapter => item !== null);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion || chapters.length < 3) return;

    const mm = gsap.matchMedia();

    const buildTimeline = (isDesktop: boolean) => {
      const sunDropY = isDesktop ? 280 : 190;
      const sunDriftX = isDesktop ? 28 : 12;
      const cloudShift = isDesktop ? 90 : 42;
      const farShift = isDesktop ? -28 : -16;
      const midShift = isDesktop ? -46 : -26;
      const nearShift = isDesktop ? -22 : -12;

      const tl = gsap.timeline({
        defaults: { ease: "none", force3D: true },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });

      // Top ivory veil lifts softly away once inside the experience
      if (topVeilRef.current) {
        tl.fromTo(
          topVeilRef.current,
          { opacity: 0.85 },
          { opacity: 0, duration: 0.14 },
          0
        );
      }

      // Sky gradient opacity crossfades (Blue → Golden Amber → Coral Sunset → Twilight Forest)
      if (skyGoldenRef.current) {
        tl.fromTo(
          skyGoldenRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.34 },
          0.08
        ).to(skyGoldenRef.current, { opacity: 0, duration: 0.3 }, 0.56);
      }
      if (skySunsetRef.current) {
        tl.fromTo(
          skySunsetRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.32 },
          0.36
        ).to(skySunsetRef.current, { opacity: 0.18, duration: 0.28 }, 0.72);
      }
      if (skyTwilightRef.current) {
        tl.fromTo(
          skyTwilightRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.34 },
          0.66
        );
      }

      // Stars emerge gently as twilight deepens
      if (starsRef.current) {
        tl.fromTo(
          starsRef.current,
          { opacity: 0 },
          { opacity: 0.62, duration: 0.3 },
          0.68
        );
      }

      // Sun descends smoothly toward the Himalayan ridge
      if (sunGroupRef.current) {
        tl.fromTo(
          sunGroupRef.current,
          { y: 0, x: 0, scale: 0.92 },
          { y: sunDropY, x: sunDriftX, scale: 1.18, duration: 0.88, ease: "power1.inOut" },
          0
        ).to(
          sunGroupRef.current,
          { opacity: 0.22, duration: 0.22 },
          0.78
        );
      }
      if (sunWarmCoreRef.current) {
        tl.fromTo(
          sunWarmCoreRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.32 },
          0.18
        );
      }
      if (sunSunsetCoreRef.current) {
        tl.fromTo(
          sunSunsetCoreRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3 },
          0.46
        );
      }
      if (sunHaloRef.current) {
        tl.fromTo(
          sunHaloRef.current,
          { scale: 0.85, opacity: 0.55 },
          { scale: 1.45, opacity: 0.95, duration: 0.55 },
          0.12
        ).to(sunHaloRef.current, { opacity: 0.18, duration: 0.26 }, 0.72);
      }

      // Horizon atmospheric glow intensifies as sun kisses ridge, then settles into dusk
      if (horizonGlowRef.current) {
        tl.fromTo(
          horizonGlowRef.current,
          { opacity: 0.12, scaleX: 0.85 },
          { opacity: 0.9, scaleX: 1.15, duration: 0.42 },
          0.26
        ).to(
          horizonGlowRef.current,
          { opacity: 0.15, scaleX: 1, duration: 0.3 },
          0.7
        );
      }

      // Parallax clouds + sunset warm tint
      if (cloudBackRef.current) {
        tl.fromTo(
          cloudBackRef.current,
          { x: -cloudShift * 0.25, y: 0 },
          { x: cloudShift * 0.85, y: -18, duration: 1 },
          0
        );
      }
      if (cloudMidRef.current) {
        tl.fromTo(
          cloudMidRef.current,
          { x: cloudShift * 0.35, y: 0 },
          { x: -cloudShift * 0.75, y: -26, duration: 1 },
          0
        );
      }
      if (cloudRightRef.current) {
        tl.fromTo(
          cloudRightRef.current,
          { x: 0, y: 10 },
          { x: -cloudShift * 0.95, y: -22, duration: 1 },
          0
        );
      }
      [cloudBackWarmRef.current, cloudMidWarmRef.current, cloudRightWarmRef.current].forEach(
        (el) => {
          if (!el) return;
          tl.fromTo(el, { opacity: 0 }, { opacity: 0.9, duration: 0.38 }, 0.24).to(
            el,
            { opacity: 0.18, duration: 0.28 },
            0.72
          );
        }
      );

      // Layered mountain ridge parallax
      if (ridgeFarRef.current) {
        tl.fromTo(
          ridgeFarRef.current,
          { y: 18 },
          { y: farShift, duration: 1 },
          0
        );
      }
      if (ridgeFarShadeRef.current) {
        tl.fromTo(
          ridgeFarShadeRef.current,
          { opacity: 0 },
          { opacity: 0.85, duration: 0.55 },
          0.32
        );
      }
      if (ridgeMidRef.current) {
        tl.fromTo(
          ridgeMidRef.current,
          { y: 26 },
          { y: midShift, duration: 1 },
          0
        );
      }
      if (ridgeNearRef.current) {
        tl.fromTo(
          ridgeNearRef.current,
          { y: 14 },
          { y: nearShift, duration: 1 },
          0
        );
      }

      // Slim horizon progress bar
      if (progressFillRef.current) {
        tl.fromTo(
          progressFillRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1 },
          0
        );
      }

      // Destination Chapters fade-in / slide-up / image parallax choreography
      const windows = [
        { inStart: 0.0, holdStart: 0.06, holdEnd: 0.24, outEnd: 0.34, stayVisibleEnd: false },
        { inStart: 0.30, holdStart: 0.40, holdEnd: 0.58, outEnd: 0.68, stayVisibleEnd: false },
        { inStart: 0.64, holdStart: 0.75, holdEnd: 0.96, outEnd: 1.0, stayVisibleEnd: true },
      ];

      chapters.forEach((_, idx) => {
        const panel = chapterRefs.current[idx];
        const img = chapterImageRefs.current[idx];
        const label = phaseLabelRefs.current[idx];
        const w = windows[idx];
        if (!panel || !w) return;

        if (idx === 0) {
          gsap.set(panel, { autoAlpha: 1, y: 0 });
          tl.to(
            panel,
            {
              autoAlpha: 0,
              y: -24,
              duration: w.outEnd - w.holdEnd,
              ease: "power2.in",
            },
            w.holdEnd
          );
        } else if (w.stayVisibleEnd) {
          gsap.set(panel, { autoAlpha: 0, y: 32 });
          tl.to(
            panel,
            {
              autoAlpha: 1,
              y: 0,
              duration: w.holdStart - w.inStart,
              ease: "power2.out",
            },
            w.inStart
          );
        } else {
          gsap.set(panel, { autoAlpha: 0, y: 32 });
          tl.to(
            panel,
            {
              autoAlpha: 1,
              y: 0,
              duration: w.holdStart - w.inStart,
              ease: "power2.out",
            },
            w.inStart
          ).to(
            panel,
            {
              autoAlpha: 0,
              y: -24,
              duration: w.outEnd - w.holdEnd,
              ease: "power2.in",
            },
            w.holdEnd
          );
        }

        if (img) {
          tl.fromTo(
            img,
            { scale: 1.09, y: isDesktop ? 16 : 8 },
            { scale: 1.0, y: isDesktop ? -10 : -5, duration: w.outEnd - w.inStart + 0.06 },
            Math.max(0, w.inStart)
          );
        }

        if (label) {
          if (idx === 0) {
            gsap.set(label, { opacity: 1 });
            tl.to(label, { opacity: 0.45, duration: 0.08 }, w.holdEnd);
          } else if (w.stayVisibleEnd) {
            gsap.set(label, { opacity: 0.45 });
            tl.to(label, { opacity: 1, duration: 0.08 }, w.inStart + 0.02);
          } else {
            gsap.set(label, { opacity: 0.45 });
            tl.to(label, { opacity: 1, duration: 0.08 }, w.inStart + 0.02).to(
              label,
              { opacity: 0.45, duration: 0.08 },
              w.holdEnd
            );
          }
        }
      });
    };

    mm.add("(min-width: 1024px)", () => buildTimeline(true));
    mm.add("(max-width: 1023px)", () => buildTimeline(false));

    return () => mm.revert();
  }, [reducedMotion, chapters]);

  if (chapters.length === 0) return null;

  // Accessible static fallback for prefers-reduced-motion
  if (reducedMotion) {
    return (
      <>
        <section
          aria-label="Sunset horizon destinations"
          className="relative overflow-hidden py-20 text-ivory lg:py-28"
          style={{
            background:
              "linear-gradient(180deg, #355879 0%, #B46A4D 42%, #2B3B45 72%, #183C32 100%)",
          }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
                From Dawn to Dusk
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium sm:text-4xl lg:text-5xl">
                Follow the Golden Horizon
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {chapters.map((ch) => (
                <Link
                  key={ch.id}
                  href={`/destinations/${ch.destination.slug}`}
                  className="group overflow-hidden rounded-2xl border border-ivory/20 bg-black/30 backdrop-blur-md transition hover:border-gold/60"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={ch.image}
                      alt={ch.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
                      {ch.timeLabel} • {ch.destination.region}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-ivory">
                      {ch.destination.name}
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-ivory/80">
                      {ch.destination.tagline}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        {/* Smooth curved horizon transition into Featured Journeys */}
        <div
          aria-hidden="true"
          className="relative -mt-px w-full overflow-hidden bg-[#183C32] leading-none"
        >
          <svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-14"
          >
            <path
              fill="#F2EFE8"
              d="M0,18 C360,72 1080,0 1440,46 L1440,72 L0,72 Z"
            />
          </svg>
        </div>
      </>
    );
  }

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="Cinematic sunset journey across India"
        className="relative h-[235svh] w-full sm:h-[250svh] lg:h-[275svh]"
      >
      {/* Sticky full-viewport sunset stage (zero pin layout thrashing) */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#183C32]">
        {/* Layer 1: Base Daylight Alpine Sky (blue → soft horizon) */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #1E5482 0%, #4E8EC0 34%, #9FC7DF 64%, #EFE8D9 96%)",
          }}
        />

        {/* Layer 2: Golden Hour Warm Sky */}
        <div
          ref={skyGoldenRef}
          aria-hidden="true"
          className="absolute inset-0 opacity-0 will-change-[opacity]"
          style={{
            background:
              "linear-gradient(180deg, #2D4D6E 0%, #9E745B 32%, #E3A055 62%, #F8D997 92%)",
          }}
        />

        {/* Layer 3: Rich Sunset Amber & Coral Sky */}
        <div
          ref={skySunsetRef}
          aria-hidden="true"
          className="absolute inset-0 opacity-0 will-change-[opacity]"
          style={{
            background:
              "linear-gradient(180deg, #2E2242 0%, #8A3A48 30%, #DB6B3F 62%, #F4AE5B 92%)",
          }}
        />

        {/* Layer 4: Twilight Dusk dissolving seamlessly into MereSafar Forest (#183C32) */}
        <div
          ref={skyTwilightRef}
          aria-hidden="true"
          className="absolute inset-0 opacity-0 will-change-[opacity]"
          style={{
            background:
              "linear-gradient(180deg, #0E1C26 0%, #162E34 38%, #1C3E37 72%, #183C32 100%)",
          }}
        />

        {/* Subtle Starfield emerging in Twilight */}
        <div
          ref={starsRef}
          aria-hidden="true"
          className="sunset-starfield pointer-events-none absolute inset-x-0 top-0 h-[55%] opacity-0 will-change-[opacity]"
        />

        {/* Top soft ivory veil blending smoothly from StorytellingSection */}
        <div
          ref={topVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-32 bg-gradient-to-b from-[#F8F5EF] via-[#F8F5EF]/55 to-transparent will-change-[opacity]"
        />

        {/* Sun Orb + Atmospheric Bloom (positioned in open left sky) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[8%] left-[18%] z-[3] -translate-x-1/2 sm:top-[9%] sm:left-[15%] lg:top-[9%] lg:left-[11%] xl:left-[13%]"
        >
          <div ref={sunGroupRef} className="will-change-transform">
            {/* Wide Atmospheric Halo */}
            <div
              ref={sunHaloRef}
              className="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 will-change-transform sm:h-[420px] sm:w-[420px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,222,148,0.68) 0%, rgba(244,148,74,0.34) 38%, rgba(232,102,62,0.08) 65%, transparent 78%)",
              }}
            />

            {/* Sun Core: bright daylight ivory-gold */}
            <div className="relative h-20 w-20 rounded-full shadow-[0_0_60px_rgba(255,232,175,0.85)] sm:h-28 sm:w-28 lg:h-32 lg:w-32">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 45% 42%, #FFFDF5 0%, #FFEFA8 56%, #F8CB6E 100%)",
                }}
              />
              {/* Sun Core warm golden overlay */}
              <div
                ref={sunWarmCoreRef}
                className="absolute inset-0 rounded-full opacity-0 will-change-[opacity]"
                style={{
                  background:
                    "radial-gradient(circle at 48% 44%, #FFF6D6 0%, #FFD070 50%, #F08A3C 100%)",
                }}
              />
              {/* Sun Core deep sunset coral overlay */}
              <div
                ref={sunSunsetCoreRef}
                className="absolute inset-0 rounded-full opacity-0 will-change-[opacity]"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, #FFE2B3 0%, #F48D42 52%, #D44A34 100%)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Horizon Golden Glow Bar */}
        <div
          ref={horizonGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[16%] z-[4] mx-auto h-48 w-full max-w-6xl opacity-15 will-change-transform sm:h-64 lg:left-[-12%] lg:mx-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 52% at 32% 70%, rgba(255,182,92,0.75) 0%, rgba(232,102,62,0.32) 48%, transparent 80%)",
          }}
        />

        {/* Parallax Cloud Layers */}
        <div
          ref={cloudBackRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-[18%] left-[4%] z-[5] h-24 w-[280px] opacity-75 will-change-transform sm:h-28 sm:w-[420px] lg:w-[520px]"
        >
          <div className="sunset-cloud absolute inset-0" />
          <div
            ref={cloudBackWarmRef}
            className="sunset-cloud-warm absolute inset-0 opacity-0 will-change-[opacity]"
          />
        </div>

        <div
          ref={cloudMidRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-[30%] right-[-4%] z-[5] h-20 w-[260px] opacity-65 will-change-transform sm:h-24 sm:w-[390px] lg:w-[490px]"
        >
          <div className="sunset-cloud absolute inset-0" />
          <div
            ref={cloudMidWarmRef}
            className="sunset-cloud-warm absolute inset-0 opacity-0 will-change-[opacity]"
          />
        </div>

        <div
          ref={cloudRightRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-[44%] left-[22%] z-[5] hidden h-16 w-[360px] opacity-45 will-change-transform sm:block lg:w-[480px]"
        >
          <div className="sunset-cloud absolute inset-0" />
          <div
            ref={cloudRightWarmRef}
            className="sunset-cloud-warm absolute inset-0 opacity-0 will-change-[opacity]"
          />
        </div>

        {/* Layered Mountain Silhouettes (3 depth planes) */}
        {/* Far Himalayan Ridge */}
        <div
          ref={ridgeFarRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-2%] bottom-0 z-[6] h-[34svh] min-h-[190px] will-change-transform"
        >
          <svg
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              fill="#4E6D86"
              fillOpacity="0.62"
              d="M0,210 L110,145 L210,178 L340,98 L470,162 L610,82 L760,150 L910,74 L1050,138 L1190,88 L1320,148 L1440,115 L1440,320 L0,320 Z"
            />
          </svg>
          <div
            ref={ridgeFarShadeRef}
            className="absolute inset-0 opacity-0 will-change-[opacity]"
            style={{
              maskImage:
                "linear-gradient(to top, rgba(0,0,0,0.9) 35%, rgba(0,0,0,0) 95%)",
              WebkitMaskImage:
                "linear-gradient(to top, rgba(0,0,0,0.9) 35%, rgba(0,0,0,0) 95%)",
              background:
                "linear-gradient(180deg, rgba(168,78,66,0.35) 0%, rgba(36,46,56,0.88) 75%)",
            }}
          />
        </div>

        {/* Mid Ridge */}
        <div
          ref={ridgeMidRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-2%] bottom-0 z-[7] h-[25svh] min-h-[150px] will-change-transform"
        >
          <svg
            viewBox="0 0 1440 260"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              fill="#233E3E"
              fillOpacity="0.88"
              d="M0,165 L145,112 L270,152 L420,92 L585,148 L740,104 L885,154 L1060,96 L1220,144 L1340,116 L1440,142 L1440,260 L0,260 Z"
            />
          </svg>
        </div>

        {/* Near Foreground Ridge anchored directly in WhyChooseSection's #183C32 */}
        <div
          ref={ridgeNearRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-2%] -bottom-6 z-[8] h-[18svh] min-h-[115px] will-change-transform"
        >
          <svg
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              fill="#183C32"
              d="M0,118 C170,74 340,140 530,96 C720,52 930,132 1140,84 C1260,56 1360,92 1440,78 L1440,200 L0,200 Z"
            />
          </svg>
        </div>

        {/* Solid bottom seam lock so #183C32 connects seamlessly into WhyChooseSection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[9] h-10 bg-[#183C32]"
        />

        {/* Subtle Top Section Eyebrow */}
        <div className="pointer-events-none absolute inset-x-0 top-16 z-20 mx-auto max-w-7xl px-5 sm:top-20 sm:px-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/22 px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-light" />
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-ivory sm:text-[11px]">
              From Dawn to Dusk
            </span>
          </div>
        </div>

        {/* Destination Storytelling Chapters */}
        <div className="relative z-20 mx-auto flex h-full w-full max-w-7xl items-center px-5 pt-16 pb-20 sm:px-8 lg:pb-16">
          <div className="relative h-[430px] w-full sm:h-[420px] lg:h-[400px]">
            {chapters.map((ch, idx) => (
              <div
                key={ch.id}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                className={`absolute inset-0 grid grid-cols-1 items-center gap-4 will-change-[opacity,transform] sm:gap-6 lg:grid-cols-12 lg:gap-12 ${
                  idx === 0 ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                {/* Destination Copy Card */}
                <div className="order-2 rounded-2xl border border-white/20 bg-black/32 p-5 text-ivory shadow-elevated backdrop-blur-md sm:p-7 lg:order-1 lg:col-span-5 lg:p-8">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-lg italic text-gold-light">
                      {ch.phase}
                    </span>
                    <span className="h-px w-6 bg-gold/70" />
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light sm:text-[11px]">
                      {ch.timeLabel} • {ch.destination.region}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] text-white sm:text-4xl lg:text-[2.85rem]">
                    {ch.destination.name}
                  </h2>

                  <p className="mt-2.5 font-sans text-xs font-medium text-gold-light/95 sm:text-sm">
                    {ch.destination.tagline}
                  </p>

                  <p className="mt-3 hidden font-sans text-sm leading-relaxed text-ivory/85 sm:block">
                    {ch.destination.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <motion.div
                      whileHover={{ x: 2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Link
                        href={`/destinations/${ch.destination.slug}`}
                        className="group inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-forest-dark shadow-soft transition hover:bg-ivory"
                      >
                        <span>Explore {ch.destination.name}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </motion.div>
                  </div>
                </div>

                {/* Framed Destination Photograph with inner scroll parallax */}
                <div className="order-1 lg:order-2 lg:col-span-7">
                  <Link
                    href={`/destinations/${ch.destination.slug}`}
                    className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/25 bg-black/30 shadow-elevated sm:aspect-[16/9] lg:aspect-[16/10]"
                  >
                    <div
                      ref={(el) => {
                        chapterImageRefs.current[idx] = el;
                      }}
                      className="absolute inset-0 -top-[6%] -bottom-[6%] will-change-transform"
                    >
                      <Image
                        src={ch.image}
                        alt={ch.imageAlt}
                        fill
                        quality={90}
                        loading="lazy"
                        sizes="(max-width: 1024px) 92vw, 56vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    <span className="absolute bottom-3.5 left-4 rounded-full border border-white/25 bg-black/45 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-sm">
                      {ch.destination.idealDuration} • {ch.destination.bestTimeToVisit.split("(")[0].trim()}
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Horizon Timeline Rail */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 mx-auto max-w-2xl px-6 sm:bottom-7">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory sm:text-[11px]">
            {chapters.map((ch, idx) => (
              <span
                key={ch.id}
                ref={(el) => {
                  phaseLabelRefs.current[idx] = el;
                }}
                className="will-change-[opacity]"
              >
                {ch.timeLabel}
              </span>
            ))}
          </div>
          <div className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-white/20">
            <div
              ref={progressFillRef}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#FFF0B3] via-[#F4A655] to-[#C5A46D] will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>
      </section>
      {/* Smooth curved horizon transition into Featured Journeys */}
      <div
        aria-hidden="true"
        className="relative -mt-px w-full overflow-hidden bg-[#183C32] leading-none"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14"
        >
          <path
            fill="#F2EFE8"
            d="M0,18 C360,72 1080,0 1440,46 L1440,72 L0,72 Z"
          />
        </svg>
      </div>
    </>
  );
}
