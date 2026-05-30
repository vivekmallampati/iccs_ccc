import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DataTable } from "@/components/admin/DataTable";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteStory } from "@/features/admin/actions";

export default async function AdminStoriesPage() {
  if (!(await requireAuth())) redirect("/admin/login");
  const stories = await prisma.story.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-forest-900">Stories</h1>
        <Link href="/admin/stories/new" className="rounded-md bg-forest-800 px-4 py-2 text-sm font-semibold text-white">
          New Story
        </Link>
      </div>
      <div className="mt-6">
        <DataTable headers={["Title", "Slug", "Published", "Actions"]}>
          {stories.map((s) => (
            <tr key={s.id}>
              <td className="px-4 py-3 font-medium">{s.title}</td>
              <td className="px-4 py-3">{s.slug}</td>
              <td className="px-4 py-3">{s.published ? "Yes" : "No"}</td>
              <td className="px-4 py-3 flex gap-3">
                <Link href={`/admin/stories/${s.id}`} className="text-sm font-medium text-forest-800">Edit</Link>
                <DeleteButton action={deleteStory.bind(null, s.id)} />
              </td>
            </tr>
          ))}
        </DataTable>
      </div>
    </div>
  );
}
