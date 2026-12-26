import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { destinations } from "@/data/destinations";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export const metadata: Metadata = {
  title: "Destinations Guide",
  description:
    "Explore handcrafted destination guides for Kashmir, Ladakh, Manali, Himachal Pradesh, Rajasthan, Kerala, Goa, and Meghalaya.",
};

export default function DestinationsPage() {
  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="Curated Atlas"
        title="Explore Our Destinations"
        description="Eight timeless landscapes across the Indian subcontinent — each mapped with local seasons, boutique retreats, and field-tested itineraries."
        image="/images/editorial-rajasthan.jpg"
        breadcrumbs={[{ label: "Destinations" }]}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {destinations.map((dest) => (
            <DestinationCard
              key={dest.slug}
              destination={dest}
              aspectClass="aspect-[4/5]"
            />
          ))}
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
