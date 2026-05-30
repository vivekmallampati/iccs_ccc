"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/internships", label: "Internships" },
  { href: "/stories", label: "Stories" },
  { href: "/articles", label: "Research" },
  { href: "/events", label: "Events" },
  { href: "/member", label: "Member" },
  { href: "/donate", label: "Donate" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sand-200 bg-white/95 backdrop-blur">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-forest-800 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="max-w-[200px] sm:max-w-none">
          <span className="block text-lg font-bold leading-tight text-forest-900 font-serif md:text-xl">
            Charles Curtis Center
          </span>
          <span className="hidden text-xs text-charcoal-700 sm:block">
            World Ancient Traditions & Cultural Heritage
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal-700 hover:text-forest-800"
            >
              {link.label}
            </Link>
          ))}
          <Button href="/internships/apply" size="sm">
            Apply
          </Button>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-md border border-sand-200 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={cn(
                "block h-0.5 w-6 bg-forest-900 transition",
                open && "translate-y-2 rotate-45"
              )}
            />
            <span
              className={cn("block h-0.5 w-6 bg-forest-900 transition", open && "opacity-0")}
            />
            <span
              className={cn(
                "block h-0.5 w-6 bg-forest-900 transition",
                open && "-translate-y-2 -rotate-45"
              )}
            />
          </div>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "border-t border-sand-200 bg-white lg:hidden",
          open ? "block" : "hidden"
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-3 text-base font-medium text-charcoal-700 hover:bg-sand-100"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button href="/internships/apply" className="mt-2 w-full">
            Apply for Internship
          </Button>
        </nav>
      </div>
    </header>
  );
}
