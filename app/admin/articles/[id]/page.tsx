import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import { ArticleForm } from "@/components/admin/ArticleForm";

type Props = { params: Promise<{ id: string }> };

export default async function EditArticlePage({ params }: Props) {
  if (!(await requireAuth())) redirect("/admin/login");
  const { id } = await params;
  const article = await prisma.article.findUnique({ where: { id } });
  if (!article) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-forest-900">Edit Article</h1>
      <div className="mt-6">
        <ArticleForm article={article} />
      </div>
    </div>
  );
}
