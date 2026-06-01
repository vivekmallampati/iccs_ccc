import Link from "next/link";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { RiseLogo } from "@/components/ui/RiseLogo";
import { SITE_SHORT_NAME } from "@/content/global-rise";
import { IccsFooterLink } from "@/components/layout/IccsAffiliation";

const quickLinks = [
  { href: "/research", label: "Research Framework" },
  { href: "/internships", label: "Internships" },
  { href: "/stories", label: "Indigenous Stories" },
  { href: "/articles", label: "Articles" },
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
            <Link href="/" aria-label={`${SITE_SHORT_NAME} home`}>
              <RiseLogo variant="dark" size="footer" />
            </Link>
            <p className="mt-3 text-sm text-sand-200">
              2012 R St NW, Washington, DC 20009, USA
            </p>
            <p className="mt-2 text-sm text-sand-200">
              Operates under ICCS USA 501(c)(3)
            </p>
            <IccsFooterLink />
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
              Receive news on events, research, internships, and Indigenous stewardship programs.
            </p>
            <div className="mt-4">
              <NewsletterForm source="footer" variant="dark" />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-forest-700 pt-8 text-sm text-sand-200 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_SHORT_NAME}. All rights reserved.</p>
          <p className="italic text-xs max-w-xl">
            Educational summaries on this site honor Indigenous histories. Tribal nations
            remain the authoritative sources for their own stories.
          </p>
        </div>
      </div>
    </footer>
  );
}
