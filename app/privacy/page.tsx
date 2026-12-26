import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How MereSafar collects, protects, and uses guest information across bookings, newsletters, and travel enquiries.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Your trust and personal privacy are fundamental to every journey we curate."
        image="/images/kerala-backwaters.jpg"
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <article className="mx-auto max-w-3xl space-y-8 px-4 py-16 text-sm leading-relaxed text-muted sm:px-6 lg:py-24 sm:text-base">
        <section>
          <h2 className="font-serif text-2xl font-medium text-forest">
            1. Information We Collect
          </h2>
          <p className="mt-3">
            When you submit an enquiry, subscribe to our dispatch, or reserve a
            journey, we collect essential contact details including your name,
            email address, phone number, travel preferences, and identity
            documents solely where required for Inner Line Permits, hotels, or
            international visas.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-medium text-forest">
            2. How We Use Your Information
          </h2>
          <p className="mt-3">
            We use your information exclusively to coordinate bookings, confirm
            accommodations and permits, communicate itinerary updates, and
            provide 24/7 concierge support. We never sell or lease guest data to
            third-party marketers.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-medium text-forest">
            3. Contact Our Privacy Desk
          </h2>
          <p className="mt-3">
            To request updates or deletion of your stored information, write to
            us at{" "}
            <a
              href="mailto:concierge@meresafar.in"
              className="font-medium text-forest underline"
            >
              concierge@meresafar.in
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
