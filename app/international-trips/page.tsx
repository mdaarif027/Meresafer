import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { TourListingClient } from "@/components/tours/TourListingClient";
import { getToursByCategory } from "@/data/tours";

export const metadata: Metadata = {
  title: "International Holiday Packages",
  description:
    "Curated boutique international holidays across Bali, Vietnam, Thailand, and Dubai with seamless visa and concierge support.",
};

export default function InternationalTripsPage() {
  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="Beyond Borders"
        title="International Holidays"
        description="Emerald rice-terrace villas in Bali, overnight cruises inside Ha Long Bay, turquoise Maya Bay lagoons, and twilight yachts in Dubai."
        image="/images/intl-bali.jpg"
        breadcrumbs={[{ label: "International Trips" }]}
      />
      <TourListingClient
        initialTours={getToursByCategory("international")}
        defaultCategory="international"
        lockCategory
      />
    </div>
  );
}
