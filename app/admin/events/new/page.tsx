import { EventForm } from "@/components/admin/EventForm";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function NewEventPage() {
  if (!(await requireAuth())) redirect("/admin/login");
  return (
    <div>
      <h1 className="text-2xl font-bold text-forest-900">New Event</h1>
      <div className="mt-6"><EventForm /></div>
    </div>
  );
}
