import React from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  ArrowUpRight,
} from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";

const quickLinks = [
  { label: "All Trips", href: "/trips" },
  { label: "Weekend Getaways", href: "/weekend-trips" },
  { label: "Mountain Treks", href: "/treks" },
  { label: "Adventure Trips", href: "/adventure-trips" },
  { label: "Bike Expeditions", href: "/bike-trips" },
  { label: "International Holidays", href: "/international-trips" },
];

const companyLinks = [
  { label: "About MereSafar", href: "/about" },
  { label: "Travel Gallery", href: "/gallery" },
  { label: "FAQs", href: "/faqs" },
  { label: "My Bookings", href: "/my-bookings" },
  { label: "Contact Us", href: "/contact" },
];

const popularDestinations = [
  { label: "Kashmir", href: "/destinations/kashmir" },
  { label: "Ladakh", href: "/destinations/ladakh" },
  { label: "Manali", href: "/destinations/manali" },
  { label: "Himachal Pradesh", href: "/destinations/himachal-pradesh" },
  { label: "Rajasthan", href: "/destinations/rajasthan" },
  { label: "Kerala", href: "/destinations/kerala" },
  { label: "Goa", href: "/destinations/goa" },
  { label: "Meghalaya", href: "/destinations/meghalaya" },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
  { icon: Twitter, label: "Twitter", href: "https://x.com" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-dark text-ivory">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/75">
              Discover Places. Create Memories. MereSafar crafts bespoke
              Himalayan expeditions, heritage escapes, and soul-stirring global
              journeys led by seasoned storytellers and mountain captains.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/80 transition hover:border-gold hover:bg-gold hover:text-forest-dark"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
              Journeys
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 transition hover:text-gold-light"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
              Destinations
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-3 text-sm text-ivory/75 sm:grid-cols-1">
              {popularDestinations.map((dest) => (
                <li key={dest.href}>
                  <Link
                    href={dest.href}
                    className="transition hover:text-gold-light"
                  >
                    {dest.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-ivory/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  24, Mehrauli Heritage Lane,
                  <br />
                  New Delhi 110030
                </span>
              </li>
              <li>
                <a
                  href="tel:+919820145678"
                  className="flex items-center gap-2.5 transition hover:text-gold-light"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  <span>+91 98201 45678</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:concierge@meresafar.in"
                  className="flex items-center gap-2.5 transition hover:text-gold-light"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" />
                  <span>concierge@meresafar.in</span>
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light transition hover:text-white"
            >
              <span>Plan a Private Trip</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/60 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} MereSafar Journeys Pvt. Ltd. All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="transition hover:text-gold-light">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-gold-light">
              Terms &amp; Conditions
            </Link>
            <Link href="/faqs" className="transition hover:text-gold-light">
              Booking Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
