import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DataTable } from "@/components/admin/DataTable";
import { ExportButton } from "@/components/admin/ExportButton";
import { formatDate } from "@/lib/utils";

export default async function AdminNewsletterPage() {
  if (!(await requireAuth())) redirect("/admin/login");
  const subs = await prisma.newsletterSignup.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-forest-900">Newsletter Signups</h1>
        <ExportButton href="/api/admin/export/newsletter" />
      </div>
      <div className="mt-6">
        <DataTable headers={["Email", "Source", "Date"]}>
          {subs.map((s) => (
            <tr key={s.id}>
              <td className="px-4 py-3">{s.email}</td>
              <td className="px-4 py-3">{s.source}</td>
              <td className="px-4 py-3">{formatDate(s.createdAt)}</td>
            </tr>
          ))}
        </DataTable>
      </div>
    </div>
  );
}
