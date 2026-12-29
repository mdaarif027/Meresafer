import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ThermometerSun, Compass, CheckCircle2, ArrowRight } from "lucide-react";
import {
  destinations,
  getDestinationBySlug,
  getRelatedDestinations,
} from "@/data/destinations";
import { getToursByDestination, tours } from "@/data/tours";
import { ShowcaseHero } from "@/components/common/ShowcaseHero";
import { TourCard } from "@/components/tours/TourCard";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { formatPrice } from "@/lib/utils";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return { title: "Destination Not Found" };
  return {
    title: `${dest.name} Travel Guide & Tours`,
    description: dest.description,
  };
}

const HERO_IMAGE_POSITIONS: Record<string, string> = {
  kashmir: "object-[center_66%]",
  ladakh: "object-[center_48%]",
  manali: "object-[center_42%]",
  "himachal-pradesh": "object-[center_45%]",
  rajasthan: "object-[center_34%]",
  udaipur: "object-[center_36%]",
  kerala: "object-[center_52%]",
  goa: "object-[center_55%]",
  meghalaya: "object-[center_52%]",
};

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) notFound();

  const matchingTours = getToursByDestination(slug);
  const packagesToShow =
    matchingTours.length > 0 ? matchingTours : tours.slice(0, 3);
  const related = getRelatedDestinations(slug, 3);

  return (
    <div className="bg-ivory">
      <ShowcaseHero
        eyebrow={`${destination.region} • ${destination.country}`}
        title={destination.name}
        description={destination.tagline}
        image={destination.heroImage}
        imageAlt={`${destination.name} — ${destination.tagline}`}
        imagePosition={HERO_IMAGE_POSITIONS[slug] || "object-center"}
        heightClassName={
          slug === "rajasthan" || slug === "udaipur" || slug === "kerala"
            ? "min-h-[460px] sm:min-h-[540px] lg:min-h-[680px] xl:min-h-[720px]"
            : undefined
        }
        breadcrumbs={[
          { label: "Destinations", href: "/destinations" },
          { label: destination.name },
        ]}
      />

      {/* Quick Facts Strip */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:mt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-border-warm/70 rounded-2xl border border-border-warm bg-white shadow-soft sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-[1.55fr_1fr_1fr_1fr] lg:divide-x">
          <div className="flex items-center gap-4 p-5 sm:p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-ivory text-gold-dark">
              <Calendar className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                Best Time to Visit
              </p>
              <p className="mt-1 font-sans text-sm font-semibold leading-snug text-forest">
                {destination.bestTimeToVisit}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 sm:p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-ivory text-gold-dark">
              <Clock className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                Ideal Duration
              </p>
              <p className="mt-1 font-sans text-sm font-semibold text-forest">
                {destination.idealDuration}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 sm:p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-ivory text-gold-dark">
              <ThermometerSun className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                Typical Climate
              </p>
              <p className="mt-1 font-sans text-sm font-semibold text-forest">
                {destination.climate}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 sm:p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-ivory text-gold-dark">
              <Compass className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                Tours Starting From
              </p>
              <p className="mt-1 font-sans text-lg font-bold text-forest">
                {formatPrice(destination.startingPrice)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Introduction + Tips */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
              Destination Essay
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-forest sm:text-4xl">
              Discovering the Soul of {destination.name}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              {destination.editorialIntro}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {destination.description}
            </p>
          </div>

          <div className="rounded-2xl border border-border-warm bg-white p-7 shadow-soft lg:col-span-5">
            <h3 className="font-serif text-xl font-medium text-forest">
              Essential Travel Notes
            </h3>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-charcoal/85">
              {destination.travelTips.map((tip) => (
                <li key={tip} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition hover:bg-forest-light"
            >
              <span>Tailor a {destination.name} Itinerary</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Top Attractions */}
      <section className="bg-ivory-dark/70 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Iconic Places"
            title={`Top Attractions in ${destination.name}`}
            description="Handpicked landmarks, hidden valleys, and timeless cultural stops woven into our seasonal itineraries."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destination.topAttractions.map((attr, idx) => (
              <div
                key={attr.name}
                className="rounded-2xl border border-border-warm bg-white p-6 shadow-soft"
              >
                <span className="font-serif text-2xl italic text-gold">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-serif text-xl font-medium text-forest">
                  {attr.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {attr.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Tour Packages */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Featured Departures"
          title={`Curated ${destination.name} Journeys`}
        />
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {packagesToShow.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-ivory-dark/60 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Photography"
            title={`${destination.name} in Frames`}
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destination.gallery.map((img, i) => (
              <div
                key={`${img}-${i}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-forest-dark shadow-soft"
              >
                <Image
                  src={img}
                  alt={`${destination.name} travel view ${i + 1}`}
                  fill
                  quality={92}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-108"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Destinations */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Continue Exploring"
          title="Related Destinations"
        />
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((rd) => (
            <DestinationCard
              key={rd.slug}
              destination={rd}
              aspectClass="aspect-[4/3]"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
