import Link from "next/link";
import { notFound } from "next/navigation";
import { getEventBySlug } from "@/features/events/queries";
import { EventRegistrationForm } from "@/components/forms/EventRegistrationForm";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Event" };
  return { title: event.title, description: event.description.slice(0, 160) };
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const atCapacity =
    event.capacity !== null &&
    event._count.registrations >= (event.capacity ?? 0);

  const canRegister = event.registrationOpen && !atCapacity;

  return (
    <>
      <section className="bg-forest-900 text-white py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link href="/events" className="text-sm text-clay-500 hover:text-clay-600">
            ← All Events
          </Link>
          <h1 className="mt-4 text-4xl font-bold">{event.title}</h1>
          <p className="mt-4 text-sand-200">
            {formatDate(event.startDate)}
            {event.location && ` · ${event.location}`}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="prose-content">
            <p className="whitespace-pre-wrap text-charcoal-700 leading-relaxed">
              {event.description}
            </p>
            {event.capacity && (
              <p className="mt-4 text-sm text-charcoal-700">
                Capacity: {event._count.registrations} / {event.capacity} registered
              </p>
            )}
          </div>
          <div className="rounded-lg border border-sand-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-forest-900">Register</h2>
            <p className="mt-2 text-sm text-charcoal-700">
              Complete the form to register for this event.
            </p>
            <div className="mt-6">
              <EventRegistrationForm
                eventId={event.id}
                disabled={!canRegister}
              />
            </div>
            {atCapacity && event.registrationOpen && (
              <p className="mt-4 text-sm text-red-600">This event is at full capacity.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
