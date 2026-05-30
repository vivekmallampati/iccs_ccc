import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import { StoryForm } from "@/components/admin/StoryForm";

type Props = { params: Promise<{ id: string }> };

export default async function EditStoryPage({ params }: Props) {
  if (!(await requireAuth())) redirect("/admin/login");
  const { id } = await params;
  const story = await prisma.story.findUnique({ where: { id } });
  if (!story) notFound();
  return (
    <div>
      <h1 className="text-2xl font-bold text-forest-900">Edit Story</h1>
      <div className="mt-6"><StoryForm story={story} /></div>
    </div>
  );
}
