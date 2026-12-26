import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { TourListingClient } from "@/components/tours/TourListingClient";
import { getToursByCategory } from "@/data/tours";

export const metadata: Metadata = {
  title: "Weekend Trips & Short Escapes",
  description:
    "Effortless 3 to 5 day luxury weekend getaways to Manali, South Goa, Kerala backwaters, and Royal Rajasthan.",
};

export default function WeekendTripsPage() {
  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="Short Escapes"
        title="Weekend Getaways"
        description="Trade routine for crisp mountain mornings, golden crescent beaches, and heritage courtyards — designed to fit seamlessly around your calendar."
        image="/images/hero-weekend.jpg"
        originalImage
        breadcrumbs={[{ label: "Weekend Trips" }]}
      />
      <TourListingClient
        initialTours={getToursByCategory("weekend")}
        defaultCategory="weekend"
        lockCategory
      />
    </div>
  );
}
