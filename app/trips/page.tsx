import type { Metadata } from "next";
import { ShowcaseHero } from "@/components/common/ShowcaseHero";
import { TourListingClient } from "@/components/tours/TourListingClient";
import { tours } from "@/data/tours";

export const metadata: Metadata = {
  title: "All Trips & Curated Journeys",
  description:
    "Browse all MereSafar curated tours across India and beyond — filter by destination, travel style, budget, and duration.",
};

export default async function AllTripsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const initialSearch = params.q ?? "";
  const validCategories = ["weekend", "trek", "adventure", "bike"];
  const initialCat =
    params.category && validCategories.includes(params.category)
      ? (params.category as "weekend" | "trek" | "adventure" | "bike")
      : "all";

  return (
    <div className="bg-ivory">
      <ShowcaseHero
        eyebrow="Complete Collection"
        title="All Curated Journeys"
        description="Handcrafted itineraries balancing iconic horizons with intimate boutique stays, vetted captains, and transparent pricing. From quiet Himalayan valleys and high-altitude lakes to sunlit southern backwaters, every seasonal batch is paced thoughtfully so you can travel deeply and worry less."
        image="/images/hero-upcoming-wide.jpg"
        imagePosition="object-[center_45%]"
        breadcrumbs={[{ label: "All Trips" }]}
      />
      <TourListingClient
        initialTours={tours}
        defaultCategory={initialCat}
        initialSearch={initialSearch}
      />
    </div>
  );
}
