"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function MobileCta() {
  const pathname = usePathname();
  if (pathname.startsWith("/internships/apply") || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-sand-200 bg-white p-3 shadow-lg md:hidden">
      <Link
        href="/internships/apply"
        className="flex w-full items-center justify-center rounded-md bg-clay-600 px-4 py-3 text-center font-semibold text-white min-h-[44px]"
      >
        Apply for Internship
      </Link>
    </div>
  );
}
