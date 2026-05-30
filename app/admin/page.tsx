import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const session = await requireAuth();
  if (!session) redirect("/admin/login");

  const [
    articles,
    events,
    internships,
    members,
    newsletter,
    registrations,
  ] = await Promise.all([
    prisma.article.count(),
    prisma.event.count(),
    prisma.internshipApplication.count(),
    prisma.memberSignup.count(),
    prisma.newsletterSignup.count(),
    prisma.eventRegistration.count(),
  ]);

  const recentInternships = await prisma.internshipApplication.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  const stats = [
    { label: "Articles", count: articles, href: "/admin/articles" },
    { label: "Events", count: events, href: "/admin/events" },
    { label: "Internship Applications", count: internships, href: "/admin/internships" },
    { label: "Members", count: members, href: "/admin/members" },
    { label: "Newsletter", count: newsletter, href: "/admin/newsletter" },
    { label: "Event Registrations", count: registrations, href: "/admin/registrations" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-forest-900">Dashboard</h1>
      <p className="mt-1 text-charcoal-700">
        Welcome, {session.user.name ?? session.user.email}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-lg border border-sand-200 bg-white p-6 shadow-sm hover:border-forest-700"
          >
            <p className="text-3xl font-bold text-forest-900">{stat.count}</p>
            <p className="mt-1 text-sm text-charcoal-700">{stat.label}</p>
          </Link>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-forest-900">Recent Internship Applications</h2>
        <ul className="mt-4 space-y-2">
          {recentInternships.map((app) => (
            <li
              key={app.id}
              className="rounded-md border border-sand-200 bg-white px-4 py-3 text-sm"
            >
              <span className="font-medium">{app.name}</span> — {app.email} ·{" "}
              {formatDate(app.createdAt)}
            </li>
          ))}
          {recentInternships.length === 0 && (
            <li className="text-charcoal-700">No applications yet.</li>
          )}
        </ul>
      </section>
    </div>
  );
}
