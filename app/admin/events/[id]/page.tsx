import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import { EventForm } from "@/components/admin/EventForm";

type Props = { params: Promise<{ id: string }> };

export default async function EditEventPage({ params }: Props) {
  if (!(await requireAuth())) redirect("/admin/login");
  const { id } = await params;
  const event = await prisma.event.findUnique({ where: { id } });
  if (!event) notFound();
  return (
    <div>
      <h1 className="text-2xl font-bold text-forest-900">Edit Event</h1>
      <div className="mt-6"><EventForm event={event} /></div>
    </div>
  );
}
