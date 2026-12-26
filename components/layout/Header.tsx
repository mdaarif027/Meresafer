"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, User, Compass, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { SearchModal } from "@/components/layout/SearchModal";
import { cn } from "@/lib/utils";

const primaryNav = [
  { label: "Home", href: "/" },
  { label: "Weekend Tours", href: "/weekend-trips" },
  { label: "Upcoming Trips", href: "/trips" },
  { label: "Group Trips", href: "/adventure-trips" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const mobileExtraNav = [
  { label: "Adventure Trips", href: "/adventure-trips" },
  { label: "Bike Expeditions", href: "/bike-trips" },
  { label: "International Trips", href: "/international-trips" },
  { label: "Travel Gallery", href: "/gallery" },
  { label: "FAQs", href: "/faqs" },
  { label: "My Bookings", href: "/my-bookings" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isHeroPage = pathname === "/";
  const useLightText = isHeroPage && !isScrolled;

  useEffect(() => {
    primaryNav.forEach((item) => {
      router.prefetch(item.href);
    });
  }, [router]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else if (!searchOpen) {
      document.body.style.overflow = "";
    }
  }, [mobileOpen, searchOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          isScrolled || !isHeroPage
            ? "border-b border-border-warm/80 bg-ivory/95 py-3 shadow-soft backdrop-blur-md"
            : "bg-gradient-to-b from-forest-dark/70 via-forest-dark/30 to-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group shrink-0" aria-label="MereSafar Home">
            <BrandLogo variant={useLightText ? "light" : "dark"} />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-2"
          >
            {primaryNav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  onMouseEnter={() => router.prefetch(item.href)}
                  className={cn(
                    "relative whitespace-nowrap px-2 py-2 text-[12px] font-medium tracking-wide transition-colors xl:px-3 xl:text-[13px]",
                    useLightText
                      ? active
                        ? "text-gold-light"
                        : "text-ivory/90 hover:text-gold-light"
                      : active
                        ? "text-forest font-semibold"
                        : "text-charcoal/80 hover:text-forest"
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className={cn(
                        "absolute inset-x-3 bottom-0.5 h-px",
                        useLightText ? "bg-gold-light" : "bg-gold-dark"
                      )}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search trips and destinations"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300",
                useLightText
                  ? "border-ivory/30 bg-white/10 text-ivory hover:border-gold hover:bg-gold hover:text-forest-dark"
                  : "border-border-warm bg-white text-forest hover:border-forest hover:bg-forest hover:text-ivory"
              )}
            >
              <Search className="h-4 w-4" />
            </button>

            <a
              href="https://wa.me/916367301944"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp +916367301944"
              className={cn(
                "hidden items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300 sm:inline-flex",
                useLightText
                  ? "border-gold/70 bg-forest-dark/40 text-ivory hover:bg-gold hover:text-forest-dark"
                  : "border-forest bg-forest text-ivory hover:bg-forest-light"
              )}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.28Z" />
              </svg>
              <span>+916367301944</span>
            </a>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border transition lg:hidden",
                useLightText
                  ? "border-ivory/30 bg-white/10 text-ivory"
                  : "border-border-warm bg-white text-forest"
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] bg-forest-dark/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col bg-ivory shadow-elevated"
            >
              <div className="flex items-center justify-between border-b border-border-warm px-6 py-4">
                <BrandLogo variant="dark" />
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-warm text-forest hover:bg-forest hover:text-ivory"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6" data-lenis-prevent>
                <div className="space-y-1">
                  {primaryNav.map((item) => {
                    const active =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3 font-sans text-base font-medium transition",
                          active
                            ? "bg-forest text-ivory"
                            : "text-forest hover:bg-ivory-dark"
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 opacity-70" />
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-8 border-t border-border-warm pt-6">
                  <p className="mb-3 px-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                    Explore More
                  </p>
                  <div className="grid grid-cols-1 gap-1">
                    {mobileExtraNav.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-medium text-charcoal/80 transition hover:bg-ivory-dark hover:text-forest"
                      >
                        <Compass className="h-3.5 w-3.5 text-gold-dark" />
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-border-warm p-6">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-ivory transition hover:bg-forest-light"
                >
                  <User className="h-4 w-4" />
                  <span>Sign In / My Account</span>
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
