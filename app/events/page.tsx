import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { getUpcomingEvents } from "@/features/events/queries";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description: "Seminars, workshops, and gatherings at Global RISE Center.",
};

export default async function EventsPage() {
  const events = await getUpcomingEvents();

  return (
    <>
      <PageHero
        title="Events"
        subtitle="Join us for orientations, workshops, and gatherings on Indigenous knowledge, stewardship, and cultural resilience."
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {events.map((event) => (
            <Card
              key={event.id}
              title={event.title}
              description={event.description.slice(0, 200) + "…"}
              meta={`${formatDate(event.startDate)}${event.location ? ` · ${event.location}` : ""}`}
              href={`/events/${event.slug}`}
            >
              <span
                className={`mt-3 inline-block text-xs font-semibold uppercase ${
                  event.registrationOpen ? "text-green-700" : "text-charcoal-700"
                }`}
              >
                {event.registrationOpen ? "Registration open" : "Registration closed"}
              </span>
            </Card>
          ))}
        </div>
        {events.length === 0 && (
          <p className="text-center text-charcoal-700">No events scheduled yet.</p>
        )}
      </section>
    </>
  );
}
