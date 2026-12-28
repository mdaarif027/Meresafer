"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

interface SmoothScrollContextValue {
  lenis: Lenis | null;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
});

export function useLenis() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const lastPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let tickerCb: ((time: number) => void) | null = null;
    let onScroll: (() => void) | null = null;
    let resizeTimer: number | null = null;

    const cleanupLenis = () => {
      if (lenisRef.current) {
        if (onScroll) lenisRef.current.off("scroll", onScroll);
        if (tickerCb) gsap.ticker.remove(tickerCb);
        lenisRef.current.destroy();
        lenisRef.current = null;
        setLenis(null);
      }
      onScroll = null;
      tickerCb = null;
    };

    const initLenis = () => {
      cleanupLenis();
      if (mediaQuery.matches) return;

      const instance = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
      });

      lenisRef.current = instance;
      setLenis(instance);

      onScroll = () => ScrollTrigger.update();
      instance.on("scroll", onScroll);

      tickerCb = (time: number) => {
        instance.raf(time * 1000);
      };

      gsap.ticker.add(tickerCb);
      gsap.ticker.lagSmoothing(0);
    };

    const handleMotionChange = () => {
      initLenis();
      ScrollTrigger.refresh();
    };

    const handleLoad = () => {
      ScrollTrigger.refresh();
    };

    const handleResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 180);
    };

    initLenis();
    mediaQuery.addEventListener("change", handleMotionChange);
    window.addEventListener("load", handleLoad);
    window.addEventListener("resize", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("load", handleLoad);
      window.removeEventListener("resize", handleResize);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      cleanupLenis();
    };
  }, []);

  useEffect(() => {
    const isRouteChange =
      lastPathnameRef.current !== null && lastPathnameRef.current !== pathname;
    lastPathnameRef.current = pathname;

    if (isRouteChange) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }

    const id = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <SmoothScrollContext.Provider value={{ lenis }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
