import { StoryForm } from "@/components/admin/StoryForm";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function NewStoryPage() {
  if (!(await requireAuth())) redirect("/admin/login");
  return (
    <div>
      <h1 className="text-2xl font-bold text-forest-900">New Story</h1>
      <div className="mt-6"><StoryForm /></div>
    </div>
  );
}
