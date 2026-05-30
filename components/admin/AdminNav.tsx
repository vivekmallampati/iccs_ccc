"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import type { Role } from "@prisma/client";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/articles", label: "Articles" },
  { href: "/admin/stories", label: "Stories" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/internships", label: "Internships" },
  { href: "/admin/registrations", label: "Event Registrations" },
  { href: "/admin/members", label: "Members" },
  { href: "/admin/newsletter", label: "Newsletter" },
  { href: "/admin/contacts", label: "Contact Messages" },
];

const superLinks = [
  { href: "/admin/users", label: "Users" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminNav({ role }: { role: Role }) {
  const pathname = usePathname();
  const allLinks = role === "SUPER_ADMIN" ? [...links, ...superLinks] : links;

  return (
    <aside className="w-full border-b border-sand-200 bg-white lg:w-56 lg:border-b-0 lg:border-r lg:min-h-screen">
      <div className="p-4">
        <Link href="/" className="text-sm font-bold text-forest-900">
          ← Public site
        </Link>
        <p className="mt-2 text-xs text-charcoal-700">Admin</p>
      </div>
      <nav className="flex flex-wrap gap-1 px-2 pb-4 lg:flex-col" aria-label="Admin">
        {allLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium",
              pathname === link.href
                ? "bg-forest-800 text-white"
                : "text-charcoal-700 hover:bg-sand-200"
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-sand-200 p-4">
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/" })}
          className="text-sm font-medium text-clay-600 hover:text-clay-500"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}
