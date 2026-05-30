import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DataTable } from "@/components/admin/DataTable";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteArticle } from "@/features/admin/actions";

export default async function AdminArticlesPage() {
  if (!(await requireAuth())) redirect("/admin/login");

  const articles = await prisma.article.findMany({ orderBy: { updatedAt: "desc" } });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-forest-900">Articles</h1>
        <Link
          href="/admin/articles/new"
          className="rounded-md bg-forest-800 px-4 py-2 text-sm font-semibold text-white hover:bg-forest-700"
        >
          New Article
        </Link>
      </div>
      <div className="mt-6">
        <DataTable headers={["Title", "Slug", "Published", "Actions"]}>
          {articles.map((a) => (
            <tr key={a.id}>
              <td className="px-4 py-3 font-medium">{a.title}</td>
              <td className="px-4 py-3 text-charcoal-700">{a.slug}</td>
              <td className="px-4 py-3">{a.publishedAt ? "Yes" : "Draft"}</td>
              <td className="px-4 py-3 flex gap-3">
                <Link href={`/admin/articles/${a.id}`} className="text-sm text-forest-800 font-medium">
                  Edit
                </Link>
                <DeleteButton action={deleteArticle.bind(null, a.id)} />
              </td>
            </tr>
          ))}
        </DataTable>
      </div>
    </div>
  );
}
