import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { TourListingClient } from "@/components/tours/TourListingClient";
import { getToursByCategory } from "@/data/tours";

export const metadata: Metadata = {
  title: "Himalayan Bike Expeditions",
  description:
    "Supported Royal Enfield Himalayan bike trips across Ladakh, Khardung La, Pangong Tso, and Spiti Valley with backup SUV and mechanic.",
};

export default function BikeTripsPage() {
  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="Two Wheels, High Passes"
        title="Bike Expeditions"
        description="Ride meticulously maintained Royal Enfield motorcycles across the world’s highest motorable roads — backed by veteran road captains, mechanics, and oxygen support."
        image="/images/editorial-ladakh.jpg"
        breadcrumbs={[{ label: "Bike Trips" }]}
      />
      <TourListingClient
        initialTours={getToursByCategory("bike")}
        defaultCategory="bike"
        lockCategory
      />
    </div>
  );
}
