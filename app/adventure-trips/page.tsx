import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { TourListingClient } from "@/components/tours/TourListingClient";
import { getToursByCategory } from "@/data/tours";

export const metadata: Metadata = {
  title: "Adventure Trips & Expeditions",
  description:
    "Discover signature overland journeys, Rishikesh white-water rafting, Meghalaya root bridges, Kashmir valleys, and Spiti Valley circuits.",
};

export default function AdventureTripsPage() {
  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="Active Discovery"
        title="Adventure Trips"
        description="From churning turquoise rapids in Rishikesh to cloud-forest waterfalls of Meghalaya and high-altitude Spiti crossings."
        image="/images/hero-group-trip.jpg"
        imagePosition="object-[center_58%]"
        originalImage
        contentContainerClassName="w-full px-4 sm:px-6 lg:px-10 xl:px-12"
        breadcrumbs={[{ label: "Adventure Trips" }]}
      />
      <TourListingClient
        initialTours={getToursByCategory("adventure")}
        defaultCategory="adventure"
        lockCategory
      />
    </div>
  );
}
