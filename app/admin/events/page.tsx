import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DataTable } from "@/components/admin/DataTable";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteEvent } from "@/features/admin/actions";
import { formatDate } from "@/lib/utils";

export default async function AdminEventsPage() {
  if (!(await requireAuth())) redirect("/admin/login");
  const events = await prisma.event.findMany({ orderBy: { startDate: "desc" } });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-forest-900">Events</h1>
        <Link href="/admin/events/new" className="rounded-md bg-forest-800 px-4 py-2 text-sm font-semibold text-white">
          New Event
        </Link>
      </div>
      <div className="mt-6">
        <DataTable headers={["Title", "Date", "Registration", "Actions"]}>
          {events.map((e) => (
            <tr key={e.id}>
              <td className="px-4 py-3 font-medium">{e.title}</td>
              <td className="px-4 py-3">{formatDate(e.startDate)}</td>
              <td className="px-4 py-3">{e.registrationOpen ? "Open" : "Closed"}</td>
              <td className="px-4 py-3 flex gap-3">
                <Link href={`/admin/events/${e.id}`} className="text-sm font-medium text-forest-800">Edit</Link>
                <DeleteButton action={deleteEvent.bind(null, e.id)} />
              </td>
            </tr>
          ))}
        </DataTable>
      </div>
    </div>
  );
}
