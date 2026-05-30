import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { saveSettings } from "@/features/admin/actions";

export default async function AdminSettingsPage() {
  if (!(await requireAuth("SUPER_ADMIN"))) redirect("/admin");

  const rows = await prisma.siteSetting.findMany();
  const settings = Object.fromEntries(rows.map((r) => [r.key, r.value]));

  const defaults = {
    donateUrl: "https://www.iccsglobal.org/",
    iccsParentUrl: "https://www.iccsglobal.org/",
    siteName: "Charles Curtis Center",
    address: "2012 R St NW, Washington, DC 20009, USA",
    charityLine: "Operates under ICCS USA 501(c)(3)",
  };

  const merged = { ...defaults, ...settings };

  return (
    <div>
      <h1 className="text-2xl font-bold text-forest-900">Site Settings</h1>
      <form action={saveSettings} className="mt-6 max-w-xl space-y-4 rounded-lg border border-sand-200 bg-white p-6">
        {Object.entries({
          donateUrl: "Donate URL",
          iccsParentUrl: "ICCS Parent URL",
          siteName: "Site Name",
          address: "Address",
          charityLine: "Charity Line",
        }).map(([key, label]) => (
          <div key={key}>
            <label className="block text-sm font-medium">{label}</label>
            <input
              name={key}
              defaultValue={merged[key as keyof typeof merged]}
              className="mt-1 w-full rounded border px-3 py-2 min-h-[44px]"
            />
          </div>
        ))}
        <button type="submit" className="rounded-md bg-forest-800 px-6 py-3 text-white font-semibold">
          Save Settings
        </button>
      </form>
    </div>
  );
}
