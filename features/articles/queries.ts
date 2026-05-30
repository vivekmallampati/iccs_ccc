import { prisma } from "@/lib/db";

export async function getPublishedArticles() {
  return prisma.article.findMany({
    where: { publishedAt: { not: null } },
    orderBy: { publishedAt: "desc" },
  });
}

export async function getFeaturedArticles(limit = 3) {
  return prisma.article.findMany({
    where: { publishedAt: { not: null }, featured: true },
    orderBy: { publishedAt: "desc" },
    take: limit,
  });
}

export async function getArticleBySlug(slug: string) {
  return prisma.article.findFirst({
    where: { slug, publishedAt: { not: null } },
  });
}
