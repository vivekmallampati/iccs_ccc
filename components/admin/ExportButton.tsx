import Link from "next/link";

export function ExportButton({ href, label = "Export CSV" }: { href: string; label?: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-md border border-forest-800 px-4 py-2 text-sm font-semibold text-forest-800 hover:bg-forest-800 hover:text-white min-h-[40px]"
    >
      {label}
    </Link>
  );
}
