import type { Metadata } from "next";
import { ShowcaseHero } from "@/components/common/ShowcaseHero";
import { ContactForm } from "@/components/common/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with the MereSafar travel concierge to plan bespoke itineraries, private group departures, or honeymoon escapes.",
};

export default function ContactPage() {
  return (
    <div className="bg-ivory">
      <ShowcaseHero
        eyebrow="Get in Touch"
        title="Contact Us"
        description="Whether you’re dreaming of a quiet Kashmir honeymoon or organizing a private Ladakh expedition for your friends, our travel curators are here. Share your preferred dates, budget, and pace — we will respond promptly with clear options, customized routes, and dedicated guidance from enquiry to return."
        image="/images/editorial-kerala.jpg"
        imagePosition="object-[center_55%]"
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ContactForm />
      </section>
    </div>
  );
}
