import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ExportButton } from "@/components/admin/ExportButton";
import { formatDate } from "@/lib/utils";

export default async function AdminContactsPage() {
  if (!(await requireAuth())) redirect("/admin/login");
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-forest-900">Contact Messages</h1>
        <ExportButton href="/api/admin/export/contacts" />
      </div>
      <div className="mt-6 space-y-4">
        {messages.map((m) => (
          <div key={m.id} className="rounded-lg border border-sand-200 bg-white p-4">
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <span className="font-semibold">{m.name} &lt;{m.email}&gt;</span>
              <span className="text-charcoal-700">{formatDate(m.createdAt)}</span>
            </div>
            {m.subject && <p className="mt-2 font-medium">{m.subject}</p>}
            <p className="mt-2 text-charcoal-700 whitespace-pre-wrap">{m.message}</p>
          </div>
        ))}
        {messages.length === 0 && <p className="text-charcoal-700">No messages yet.</p>}
      </div>
    </div>
  );
}
