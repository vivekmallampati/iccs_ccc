import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import { UserForm } from "@/components/admin/UserForm";

type Props = { params: Promise<{ id: string }> };

export default async function EditUserPage({ params }: Props) {
  if (!(await requireAuth("SUPER_ADMIN"))) redirect("/admin");
  const { id } = await params;
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) notFound();
  return (
    <div>
      <h1 className="text-2xl font-bold text-forest-900">Edit User</h1>
      <div className="mt-6"><UserForm user={user} /></div>
    </div>
  );
}
