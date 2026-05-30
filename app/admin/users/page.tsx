import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DataTable } from "@/components/admin/DataTable";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteUser } from "@/features/admin/actions";

export default async function AdminUsersPage() {
  const session = await requireAuth("SUPER_ADMIN");
  if (!session) redirect("/admin");

  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-forest-900">Admin Users</h1>
        <Link href="/admin/users/new" className="rounded-md bg-forest-800 px-4 py-2 text-sm font-semibold text-white">
          New User
        </Link>
      </div>
      <div className="mt-6">
        <DataTable headers={["Email", "Name", "Role", "Actions"]}>
          {users.map((u) => (
            <tr key={u.id}>
              <td className="px-4 py-3">{u.email}</td>
              <td className="px-4 py-3">{u.name ?? "—"}</td>
              <td className="px-4 py-3">{u.role}</td>
              <td className="px-4 py-3 flex gap-3">
                <Link href={`/admin/users/${u.id}`} className="text-sm font-medium text-forest-800">Edit</Link>
                {u.id !== session.user.id && (
                  <DeleteButton action={deleteUser.bind(null, u.id)} />
                )}
              </td>
            </tr>
          ))}
        </DataTable>
      </div>
    </div>
  );
}
