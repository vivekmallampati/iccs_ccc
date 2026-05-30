import { ArticleForm } from "@/components/admin/ArticleForm";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function NewArticlePage() {
  if (!(await requireAuth())) redirect("/admin/login");
  return (
    <div>
      <h1 className="text-2xl font-bold text-forest-900">New Article</h1>
      <div className="mt-6">
        <ArticleForm />
      </div>
    </div>
  );
}
