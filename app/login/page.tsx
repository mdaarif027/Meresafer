"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      window.localStorage.setItem(
        "meresafar_user",
        JSON.stringify({
          name: name || email.split("@")[0] || "Traveller",
          email,
        })
      );
    } catch {
      // ignore storage errors
    }
    router.push("/my-bookings");
  };

  return (
    <div className="min-h-screen bg-ivory pt-20">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
        {/* Left Visual Editorial Panel */}
        <div className="relative hidden overflow-hidden bg-forest-dark lg:col-span-6 lg:flex lg:flex-col lg:justify-between lg:p-14">
          <Image
            src="/images/kashmir-dal.jpg"
            alt="Sunrise shikara gliding over Dal Lake in Kashmir"
            fill
            priority
            sizes="50vw"
            className="object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/40 to-forest-dark/60" />

          <div className="relative z-10">
            <BrandLogo variant="light" />
          </div>

          <div className="relative z-10 max-w-md text-ivory">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              Member Portal
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-tight">
              Your Itineraries, Permits &amp; Memories in One Place.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory/80">
              Sign in to review upcoming departure batches, download packing
              guides, manage room requests, and stay connected with your trip
              captain.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex items-center justify-center px-4 py-14 sm:px-8 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-md rounded-2xl border border-border-warm bg-white p-7 shadow-card sm:p-10"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
              Welcome to MereSafar
            </p>
            <h1 className="mt-2 font-serif text-3xl font-medium text-forest">
              {mode === "login" ? "Sign In" : "Create Account"}
            </h1>
            <p className="mt-2 text-sm text-muted">
              {mode === "login"
                ? "Access your bookings, enquiries, and saved journeys."
                : "Join our community of thoughtful travellers."}
            </p>

            {/* Toggle */}
            <div className="mt-6 grid grid-cols-2 rounded-full bg-ivory p-1">
              <button
                type="button"
                onClick={() => setMode("login")}
                className={`rounded-full py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                  mode === "login"
                    ? "bg-forest text-ivory shadow-sm"
                    : "text-muted hover:text-forest"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`rounded-full py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                  mode === "signup"
                    ? "bg-forest text-ivory shadow-sm"
                    : "text-muted hover:text-forest"
                }`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === "signup" && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gold-dark" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ananya Deshmukh"
                      className="w-full rounded-xl border border-border-warm bg-ivory/60 py-3 pr-4 pl-10 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gold-dark" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-border-warm bg-ivory/60 py-3 pr-4 pl-10 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gold-dark" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-border-warm bg-ivory/60 py-3 pr-4 pl-10 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-forest py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition hover:bg-gold hover:text-forest-dark"
              >
                <span>
                  {mode === "login" ? "Continue to My Bookings" : "Create Account"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-muted">
              By continuing, you agree to our{" "}
              <Link href="/terms" className="underline hover:text-forest">
                Terms &amp; Conditions
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline hover:text-forest">
                Privacy Policy
              </Link>
              .
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
