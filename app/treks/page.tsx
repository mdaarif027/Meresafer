import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { TourListingClient } from "@/components/tours/TourListingClient";
import { getToursByCategory } from "@/data/tours";

export const metadata: Metadata = {
  title: "Himalayan Trekking Expeditions",
  description:
    "Certified high-altitude Himalayan treks including Kedarkantha Winter Summit, Hampta Pass Crossover, and Valley of Flowers.",
};

export default function TreksPage() {
  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="High Altitude Trails"
        title="Mountain Treks"
        description="Walk pine-shaded ridges, cross glacier passes, and watch sunrise sweep over snow peaks with NIM-certified trek leaders and heated dining camps."
        image="/images/trek-kedarkantha.jpg"
        breadcrumbs={[{ label: "Treks" }]}
      />
      <TourListingClient
        initialTours={getToursByCategory("trek")}
        defaultCategory="trek"
        lockCategory
      />
    </div>
  );
}
