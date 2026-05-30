import Link from "next/link";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

const quickLinks = [
  { href: "/internships", label: "Internships" },
  { href: "/stories", label: "Native American Stories" },
  { href: "/articles", label: "Research & Articles" },
  { href: "/events", label: "Events" },
  { href: "/member", label: "Become a Member" },
  { href: "/donate", label: "Donate" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-sand-200 bg-forest-900 text-sand-100">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <h2 className="text-xl font-bold text-white font-serif">
              Charles Curtis Center
            </h2>
            <p className="mt-3 text-sm text-sand-200">
              2012 R St NW, Washington, DC 20009, USA
            </p>
            <p className="mt-2 text-sm text-sand-200">
              Operates under ICCS USA 501(c)(3)
            </p>
            <p className="mt-4">
              <a
                href="https://www.iccsglobal.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-clay-500 hover:text-clay-600 underline"
              >
                Parent organization: ICCS Global →
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white text-sand-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white">Newsletter</h3>
            <p className="mt-2 text-sm text-sand-200">
              Receive news on events, internships, and cultural heritage programs.
            </p>
            <div className="mt-4">
              <NewsletterForm source="footer" variant="dark" />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-forest-700 pt-8 text-sm text-sand-200 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Charles Curtis Center. All rights reserved.</p>
          <p className="italic text-xs max-w-xl">
            Educational summaries on this site honor Indigenous histories. Tribal nations
            remain the authoritative sources for their own stories.
          </p>
        </div>
      </div>
    </footer>
  );
}
