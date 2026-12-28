import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { PopularDestinationsSection } from "@/components/home/PopularDestinationsSection";
import { FeaturedTripsSection } from "@/components/home/FeaturedTripsSection";
import { TravelCategoriesSection } from "@/components/home/TravelCategoriesSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { StorytellingSection } from "@/components/home/StorytellingSection";
import { SunsetScrollSection } from "@/components/home/SunsetScrollSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { GalleryPreviewSection } from "@/components/home/GalleryPreviewSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export const metadata: Metadata = {
  title: "MereSafar | Discover Places. Create Memories.",
  description:
    "Handcrafted luxury travel experiences across Kashmir, Ladakh, Manali, Himachal Pradesh, Rajasthan, Kerala, Goa, and Meghalaya.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PopularDestinationsSection />
      <SunsetScrollSection />
      <FeaturedTripsSection />
      <TravelCategoriesSection />
      <StorytellingSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <GalleryPreviewSection />
      <NewsletterSection />
    </>
  );
}
