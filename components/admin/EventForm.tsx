import { saveEvent } from "@/features/admin/actions";
import type { Event } from "@prisma/client";

function toLocalDatetime(d: Date | null | undefined) {
  if (!d) return "";
  const date = new Date(d);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 16);
}

export function EventForm({ event }: { event?: Event }) {
  return (
    <form action={saveEvent} className="max-w-2xl space-y-4 rounded-lg border border-sand-200 bg-white p-6">
      {event?.id && <input type="hidden" name="id" value={event.id} />}
      <div>
        <label className="block text-sm font-medium">Title *</label>
        <input name="title" required defaultValue={event?.title} className="mt-1 w-full rounded border px-3 py-2 min-h-[44px]" />
      </div>
      <div>
        <label className="block text-sm font-medium">Slug (optional)</label>
        <input name="slug" defaultValue={event?.slug} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Description *</label>
        <textarea name="description" required rows={6} defaultValue={event?.description} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Location</label>
        <input name="location" defaultValue={event?.location ?? ""} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Start Date *</label>
        <input name="startDate" type="datetime-local" required defaultValue={toLocalDatetime(event?.startDate)} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">End Date</label>
        <input name="endDate" type="datetime-local" defaultValue={toLocalDatetime(event?.endDate)} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Capacity (optional)</label>
        <input name="capacity" type="number" min={1} defaultValue={event?.capacity ?? ""} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="registrationOpen" defaultChecked={event?.registrationOpen ?? true} />
        <span className="text-sm">Registration open</span>
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="featured" defaultChecked={event?.featured} />
        <span className="text-sm">Featured</span>
      </label>
      <button type="submit" className="rounded-md bg-forest-800 px-6 py-3 text-white font-semibold">
        Save Event
      </button>
    </form>
  );
}
