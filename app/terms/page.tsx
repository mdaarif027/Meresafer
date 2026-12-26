import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Booking terms, payment schedules, cancellation policies, and traveller safety guidelines for MereSafar journeys.",
};

export default function TermsPage() {
  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Transparent booking guidelines crafted to protect both our guests and mountain expedition teams."
        image="/images/rajasthan-jaipur.jpg"
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />
      <article className="mx-auto max-w-3xl space-y-8 px-4 py-16 text-sm leading-relaxed text-muted sm:px-6 lg:py-24 sm:text-base">
        <section>
          <h2 className="font-serif text-2xl font-medium text-forest">
            1. Reservation &amp; Payment Schedule
          </h2>
          <p className="mt-3">
            A 20% advance confirms your seat on scheduled departures. The
            remaining balance is payable 15 days prior to departure. Prices are
            listed per guest on a twin/triple-sharing basis excluding 5% GST.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-medium text-forest">
            2. Rescheduling &amp; Cancellations
          </h2>
          <p className="mt-3">
            Complimentary date rescheduling is available once up to 21 days
            before departure. Cancellations made 30+ days prior receive a 90%
            credit voucher or refund; 15–29 days prior incur a 35% retention;
            within 14 days non-refundable hotel commitments apply.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-medium text-forest">
            3. Weather &amp; High-Altitude Adjustments
          </h2>
          <p className="mt-3">
            In Himalayan regions such as Ladakh, Spiti, and Kashmir, safety
            always supersedes schedule. Road captains may adapt routes or
            overnight halts in response to snowfall, landslides, or official
            advisories.
          </p>
        </section>
      </article>
    </div>
  );
}
