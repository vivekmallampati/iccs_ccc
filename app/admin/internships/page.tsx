import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DataTable } from "@/components/admin/DataTable";
import { ExportButton } from "@/components/admin/ExportButton";
import { formatDate } from "@/lib/utils";

export default async function AdminInternshipsPage() {
  if (!(await requireAuth())) redirect("/admin/login");
  const apps = await prisma.internshipApplication.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-forest-900">Internship Applications</h1>
        <ExportButton href="/api/admin/export/internships" />
      </div>
      <div className="mt-6">
        <DataTable headers={["Name", "Email", "Age", "Tribe", "Resume", "Date"]}>
          {apps.map((a) => (
            <tr key={a.id}>
              <td className="px-4 py-3 font-medium">{a.name}</td>
              <td className="px-4 py-3">{a.email}</td>
              <td className="px-4 py-3">{a.age}</td>
              <td className="px-4 py-3">{a.tribe ?? "—"}</td>
              <td className="px-4 py-3">
                <a href={a.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-forest-800 underline">
                  View PDF
                </a>
              </td>
              <td className="px-4 py-3">{formatDate(a.createdAt)}</td>
            </tr>
          ))}
        </DataTable>
        {apps.length === 0 && <p className="mt-4 text-charcoal-700">No applications yet.</p>}
      </div>
    </div>
  );
}
