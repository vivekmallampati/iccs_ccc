import { saveStory } from "@/features/admin/actions";
import type { Story } from "@prisma/client";

export function StoryForm({ story }: { story?: Story }) {
  return (
    <form action={saveStory} className="max-w-2xl space-y-4 rounded-lg border border-sand-200 bg-white p-6">
      {story?.id && <input type="hidden" name="id" value={story.id} />}
      <div>
        <label className="block text-sm font-medium">Title *</label>
        <input name="title" required defaultValue={story?.title} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Slug (optional)</label>
        <input name="slug" defaultValue={story?.slug} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Subtitle</label>
        <input name="subtitle" defaultValue={story?.subtitle ?? ""} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Hero Image URL</label>
        <input name="heroImageUrl" type="url" defaultValue={story?.heroImageUrl ?? ""} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Image Credit</label>
        <input name="imageCredit" defaultValue={story?.imageCredit ?? ""} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Intro *</label>
        <textarea name="intro" required rows={4} defaultValue={story?.intro} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Sections (JSON array) *</label>
        <textarea
          name="sections"
          required
          rows={8}
          defaultValue={story ? JSON.stringify(story.sections, null, 2) : '[{"heading":"","body":"","imageUrl":"","imageCredit":""}]'}
          className="mt-1 w-full rounded border px-3 py-2 font-mono text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">External Links (JSON array) *</label>
        <textarea
          name="externalLinks"
          required
          rows={6}
          defaultValue={story ? JSON.stringify(story.externalLinks, null, 2) : '[{"title":"","url":"","description":""}]'}
          className="mt-1 w-full rounded border px-3 py-2 font-mono text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Sort Order</label>
        <input name="sortOrder" type="number" defaultValue={story?.sortOrder ?? 0} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="published" defaultChecked={story?.published ?? true} />
        <span className="text-sm">Published</span>
      </label>
      <button type="submit" className="rounded-md bg-forest-800 px-6 py-3 text-white font-semibold">
        Save Story
      </button>
    </form>
  );
}
