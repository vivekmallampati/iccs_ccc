import { prisma } from "@/lib/db";

const DEFAULTS: Record<string, string> = {
  donateUrl: "https://www.iccsglobal.org/",
  iccsParentUrl: "https://www.iccsglobal.org/",
  siteName: "Charles Curtis Center",
  address: "2012 R St NW, Washington, DC 20009, USA",
  charityLine: "Operates under ICCS USA 501(c)(3)",
};

export async function getSetting(key: string): Promise<string> {
  const row = await prisma.siteSetting.findUnique({ where: { key } });
  return row?.value ?? DEFAULTS[key] ?? "";
}

export async function getSettings(
  keys: string[]
): Promise<Record<string, string>> {
  const rows = await prisma.siteSetting.findMany({
    where: { key: { in: keys } },
  });
  const map = { ...DEFAULTS };
  for (const row of rows) map[row.key] = row.value;
  return Object.fromEntries(keys.map((k) => [k, map[k] ?? ""]));
}
