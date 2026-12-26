import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tours, getTourBySlug, getRelatedTours } from "@/data/tours";
import { TourDetailClient } from "@/components/tours/TourDetailClient";

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) return { title: "Journey Not Found" };

  return {
    title: tour.title,
    description: tour.summary,
  };
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) notFound();

  const related = getRelatedTours(slug, 3);
  return <TourDetailClient tour={tour} relatedTours={related} />;
}
