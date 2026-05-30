import { saveArticle } from "@/features/admin/actions";
import type { Article } from "@prisma/client";

export function ArticleForm({ article }: { article?: Article }) {
  return (
    <form action={saveArticle} className="max-w-2xl space-y-4 rounded-lg border border-sand-200 bg-white p-6">
      {article?.id && <input type="hidden" name="id" value={article.id} />}
      <div>
        <label className="block text-sm font-medium">Title *</label>
        <input name="title" required defaultValue={article?.title} className="mt-1 w-full rounded border px-3 py-2 min-h-[44px]" />
      </div>
      <div>
        <label className="block text-sm font-medium">Slug (optional)</label>
        <input name="slug" defaultValue={article?.slug} className="mt-1 w-full rounded border px-3 py-2 min-h-[44px]" />
      </div>
      <div>
        <label className="block text-sm font-medium">Excerpt *</label>
        <textarea name="excerpt" required rows={2} defaultValue={article?.excerpt} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Body (HTML) *</label>
        <textarea name="body" required rows={12} defaultValue={article?.body} className="mt-1 w-full rounded border px-3 py-2 font-mono text-sm" />
      </div>
      <div>
        <label className="block text-sm font-medium">Tags (comma-separated)</label>
        <input name="tags" defaultValue={article?.tags.join(", ")} className="mt-1 w-full rounded border px-3 py-2 min-h-[44px]" />
      </div>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="featured" defaultChecked={article?.featured} />
        <span className="text-sm">Featured</span>
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="published" defaultChecked={!!article?.publishedAt} />
        <span className="text-sm">Published</span>
      </label>
      <button type="submit" className="rounded-md bg-forest-800 px-6 py-3 text-white font-semibold min-h-[44px]">
        Save Article
      </button>
    </form>
  );
}
