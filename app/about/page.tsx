import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Compass,
  Map,
  ShieldCheck,
  Headphones,
  Wallet,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";
import { ShowcaseHero } from "@/components/common/ShowcaseHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { GsapReveal } from "@/components/animations/GsapReveal";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { AboutOfferGrid } from "@/components/about/AboutOfferGrid";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover MereSafar — thoughtful Indian travel experiences spanning Weekend Tours, Upcoming Trips, Group Trips, and Customized Tours.",
};

const whyChooseItems = [
  {
    icon: Compass,
    title: "Thoughtfully Planned Routes",
    description:
      "Balanced itineraries built for comfort and discovery, giving you time to enjoy each place without rushing.",
  },
  {
    icon: Map,
    title: "Handpicked Indian Destinations",
    description:
      "From Himalayan valleys and desert heritage towns to backwaters and spiritual circuits, every stop is chosen with care.",
  },
  {
    icon: Wallet,
    title: "Clear & Honest Pricing",
    description:
      "Straightforward inclusions and exclusions so you know exactly what is covered before you pack your bags.",
  },
  {
    icon: ShieldCheck,
    title: "Focus on Safety & Comfort",
    description:
      "Reliable transport, clean accommodations, and well-coordinated trip execution for peace of mind throughout the journey.",
  },
  {
    icon: Headphones,
    title: "Responsive Travel Support",
    description:
      "Quick assistance via WhatsApp and email before departure and during your trip whenever you need guidance.",
  },
  {
    icon: HeartHandshake,
    title: "Travel With Warmth",
    description:
      "Welcoming group departures and respectful partnerships with local stays, drivers, and regional hosts.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-ivory">
      {/* 1. Full-width Travel Hero */}
      <ShowcaseHero
        eyebrow="About MereSafar"
        title="Every Journey Has a Story"
        description="Thoughtfully curated travel across India — designed to help you slow down, explore deeply, and return home with lasting memories. Rooted in honest pricing, dependable logistics, and personal care, we partner with welcoming local stays and experienced leaders to make every journey feel effortless."
        image="/images/hero-banner.jpg"
        imageAlt="Golden sunrise over snow-capped Himalayan mountains and misty pine valley in Kashmir"
        imagePosition="object-[center_45%]"
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* 2. Our Story (Two-Column Layout) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ParallaxImage
              src="/images/about-story-heritage.jpg"
              alt="Historic chateau towers rising above charming heritage architecture in autumn light"
              className="mx-auto aspect-[3/4] w-full max-w-[440px] rounded-2xl shadow-card lg:max-w-none"
              imageClassName="object-[center_26%]"
              speed={6}
              sizes="(max-width: 1024px) 92vw, 42vw"
            />
          </div>

          <GsapReveal className="lg:col-span-7" y={28}>
            <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
              <span className="h-px w-8 bg-gold" />
              <span>Our Story</span>
            </div>
            <h2 className="font-serif text-3xl font-bold leading-[1.1] tracking-tight text-forest sm:text-4xl lg:text-[2.75rem]">
              Turning Travel Plans Into Lasting Memories
            </h2>
            <p className="mt-5 font-sans text-base leading-relaxed text-muted">
              MereSafar was created for travellers who want more than rushed
              sightseeing checklists. Whether it is a crisp mountain sunrise in
              Himachal, the golden glow of Rajasthan’s heritage cities, or a
              peaceful evening along the ghats, we believe travel should feel
              seamless, personal, and genuinely enriching.
            </p>
            <p className="mt-4 font-sans text-base leading-relaxed text-muted">
              From short weekend escapes to longer group expeditions and
              completely customized itineraries, our focus stays simple: clear
              communication, comfortable stays, reliable logistics, and
              journeys crafted around how people truly love to explore.
            </p>
          </GsapReveal>
        </div>
      </section>

      {/* 3. What We Offer (4 Cards) */}
      <section className="bg-ivory-dark/70 py-16 lg:py-24 bg-luxury-grain">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Offer"
            title="Journeys Crafted for Every Kind of Traveller"
            description="Choose a ready-to-go weekend escape, join a vibrant group departure, or let us tailor a private itinerary around your schedule."
            titleClassName="font-bold leading-[1.1]"
          />
          <AboutOfferGrid />
        </div>
      </section>

      {/* 4. Why Choose MereSafar */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Why Choose MereSafar"
          title="Built Around Comfort, Clarity & Care"
          description="Every trip is organized with attention to practical details so you can stay present for the scenery and the company."
          titleClassName="font-bold leading-[1.1]"
        />

        <GsapReveal
          triggerOnChildren
          stagger={0.07}
          y={24}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyChooseItems.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border border-border-warm bg-white p-7 shadow-soft transition-all duration-300 hover:border-gold/55 hover:shadow-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-gold-light transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-5 w-5" />
              </div>
              <h3
                className="mt-5 font-serif text-lg font-bold tracking-tight text-forest"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
                {description}
              </p>
            </div>
          ))}
        </GsapReveal>
      </section>

      {/* 5. Our Mission (Travel Background) */}
      <section className="relative overflow-hidden bg-forest-dark py-20 text-ivory lg:py-28">
        <Image
          src="/images/editorial-rajasthan.jpg"
          alt="Sandstone heritage palace illuminated at sunset over Lake Pichola in Udaipur, Rajasthan"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-forest-dark/90 via-forest-dark/75 to-forest-dark/85" />

        <GsapReveal className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8" y={28}>
          <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
            <span className="h-px w-8 bg-gold" />
            <span>Our Mission</span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 className="font-serif text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl text-balance">
            Making Meaningful Travel{" "}
            <span className="text-gold-light">Accessible &amp; Effortless</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed text-ivory/85 sm:text-lg">
            Our mission is to connect travellers with the beauty, culture, and
            warmth of India through dependable planning, transparent pricing, and
            personalized care — so every journey feels inspiring from the very
            first enquiry to the final return home.
          </p>
        </GsapReveal>
      </section>

      {/* 6. Final CTA Section */}
      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-forest-dark px-6 py-16 text-center text-ivory shadow-elevated sm:px-12 lg:py-20">
            <Image
              src="/images/meghalaya-emerald.jpg"
              alt="Misty emerald waterfall cascading down green cliffs in Meghalaya"
              fill
              sizes="(max-width: 1024px) 100vw, 1152px"
              className="object-cover object-center opacity-30"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-dark/75 via-forest-dark/70 to-forest-dark/85" />

            <GsapReveal className="relative z-10 mx-auto max-w-2xl" y={22}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
                Ready to Travel?
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
                Your Next Adventure Starts Here
              </h2>
              <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-ivory/80 sm:text-base">
                Browse our upcoming departures and weekend escapes, or reach out
                to plan a customized trip crafted around your calendar.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/trips"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-forest-dark transition-all duration-300 hover:bg-ivory"
                >
                  <span>Explore Trips</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/40 bg-white/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-gold-light hover:bg-forest/80"
                >
                  <span>Contact Us</span>
                </Link>
              </div>
            </GsapReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
