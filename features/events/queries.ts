import { prisma } from "@/lib/db";

export async function getUpcomingEvents() {
  return prisma.event.findMany({
    orderBy: { startDate: "asc" },
  });
}

export async function getFeaturedEvents(limit = 2) {
  return prisma.event.findMany({
    where: { featured: true },
    orderBy: { startDate: "asc" },
    take: limit,
  });
}

export async function getEventBySlug(slug: string) {
  return prisma.event.findUnique({
    where: { slug },
    include: { _count: { select: { registrations: true } } },
  });
}
