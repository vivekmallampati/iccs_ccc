import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DataTable } from "@/components/admin/DataTable";
import { ExportButton } from "@/components/admin/ExportButton";
import { formatDate } from "@/lib/utils";

export default async function AdminRegistrationsPage() {
  if (!(await requireAuth())) redirect("/admin/login");
  const regs = await prisma.eventRegistration.findMany({
    include: { event: { select: { title: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-forest-900">Event Registrations</h1>
        <ExportButton href="/api/admin/export/registrations" />
      </div>
      <div className="mt-6">
        <DataTable headers={["Event", "Name", "Email", "Tribe", "Date"]}>
          {regs.map((r) => (
            <tr key={r.id}>
              <td className="px-4 py-3">{r.event.title}</td>
              <td className="px-4 py-3 font-medium">{r.name}</td>
              <td className="px-4 py-3">{r.email}</td>
              <td className="px-4 py-3">{r.tribe ?? "—"}</td>
              <td className="px-4 py-3">{formatDate(r.createdAt)}</td>
            </tr>
          ))}
        </DataTable>
      </div>
    </div>
  );
}
