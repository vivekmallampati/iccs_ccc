import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { exportToCsv, downloadCsvResponse } from "@/features/admin/export";

const exporters: Record<string, () => Promise<Record<string, unknown>[]>> = {
  internships: async () => {
    const rows = await prisma.internshipApplication.findMany({
      orderBy: { createdAt: "desc" },
    });
    return rows.map((r) => ({
      id: r.id,
      name: r.name,
      email: r.email,
      tribe: r.tribe ?? "",
      age: r.age,
      education: r.education,
      interestAreas: r.interestAreas,
      resumeUrl: r.resumeUrl,
      createdAt: r.createdAt.toISOString(),
    }));
  },
  registrations: async () => {
    const rows = await prisma.eventRegistration.findMany({
      include: { event: { select: { title: true } } },
      orderBy: { createdAt: "desc" },
    });
    return rows.map((r) => ({
      id: r.id,
      event: r.event.title,
      name: r.name,
      email: r.email,
      tribe: r.tribe ?? "",
      notes: r.notes ?? "",
      createdAt: r.createdAt.toISOString(),
    }));
  },
  members: async () => {
    const rows = await prisma.memberSignup.findMany({ orderBy: { createdAt: "desc" } });
    return rows.map((r) => ({
      id: r.id,
      name: r.name,
      email: r.email,
      tribe: r.tribe ?? "",
      message: r.message ?? "",
      createdAt: r.createdAt.toISOString(),
    }));
  },
  newsletter: async () => {
    const rows = await prisma.newsletterSignup.findMany({ orderBy: { createdAt: "desc" } });
    return rows.map((r) => ({
      id: r.id,
      email: r.email,
      source: r.source,
      createdAt: r.createdAt.toISOString(),
    }));
  },
  contacts: async () => {
    const rows = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
    return rows.map((r) => ({
      id: r.id,
      name: r.name,
      email: r.email,
      subject: r.subject ?? "",
      message: r.message,
      createdAt: r.createdAt.toISOString(),
    }));
  },
};

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ type: string }> }
) {
  const session = await requireAuth();
  if (!session) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { type } = await params;
  const exporter = exporters[type];
  if (!exporter) {
    return new Response("Not found", { status: 404 });
  }

  const records = await exporter();
  const csv = exportToCsv(records, `${type}.csv`);
  return downloadCsvResponse(csv, `${type}-${Date.now()}.csv`);
}
