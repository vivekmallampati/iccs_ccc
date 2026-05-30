import { auth } from "@/lib/auth";
import { AdminNav } from "@/components/admin/AdminNav";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col lg:flex-row bg-sand-100">
      <AdminNav role={session.user.role} />
      <main className="flex-1 p-6 lg:p-8">{children}</main>
    </div>
  );
}
