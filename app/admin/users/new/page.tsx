import { UserForm } from "@/components/admin/UserForm";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function NewUserPage() {
  if (!(await requireAuth("SUPER_ADMIN"))) redirect("/admin");
  return (
    <div>
      <h1 className="text-2xl font-bold text-forest-900">New Admin User</h1>
      <div className="mt-6"><UserForm /></div>
    </div>
  );
}
