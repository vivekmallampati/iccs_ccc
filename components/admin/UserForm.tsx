import { saveUser } from "@/features/admin/actions";
import type { User } from "@prisma/client";

export function UserForm({ user }: { user?: User }) {
  return (
    <form action={saveUser} className="max-w-md space-y-4 rounded-lg border border-sand-200 bg-white p-6">
      {user?.id && <input type="hidden" name="id" value={user.id} />}
      <div>
        <label className="block text-sm font-medium">Email *</label>
        <input name="email" type="email" required defaultValue={user?.email} className="mt-1 w-full rounded border px-3 py-2 min-h-[44px]" />
      </div>
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input name="name" defaultValue={user?.name ?? ""} className="mt-1 w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">
          Password {user ? "(leave blank to keep)" : "*"}
        </label>
        <input name="password" type="password" minLength={8} required={!user} className="mt-1 w-full rounded border px-3 py-2 min-h-[44px]" />
      </div>
      <div>
        <label className="block text-sm font-medium">Role *</label>
        <select name="role" defaultValue={user?.role ?? "EDITOR"} className="mt-1 w-full rounded border px-3 py-2 min-h-[44px]">
          <option value="EDITOR">Editor</option>
          <option value="SUPER_ADMIN">Super Admin</option>
        </select>
      </div>
      <button type="submit" className="rounded-md bg-forest-800 px-6 py-3 text-white font-semibold">
        Save User
      </button>
    </form>
  );
}
