import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DataTable } from "@/components/admin/DataTable";
import { ExportButton } from "@/components/admin/ExportButton";
import { formatDate } from "@/lib/utils";

export default async function AdminMembersPage() {
  if (!(await requireAuth())) redirect("/admin/login");
  const members = await prisma.memberSignup.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-forest-900">Members</h1>
        <ExportButton href="/api/admin/export/members" />
      </div>
      <div className="mt-6">
        <DataTable headers={["Name", "Email", "Tribe", "Message", "Date"]}>
          {members.map((m) => (
            <tr key={m.id}>
              <td className="px-4 py-3 font-medium">{m.name}</td>
              <td className="px-4 py-3">{m.email}</td>
              <td className="px-4 py-3">{m.tribe ?? "—"}</td>
              <td className="px-4 py-3 max-w-xs truncate">{m.message ?? "—"}</td>
              <td className="px-4 py-3">{formatDate(m.createdAt)}</td>
            </tr>
          ))}
        </DataTable>
      </div>
    </div>
  );
}
