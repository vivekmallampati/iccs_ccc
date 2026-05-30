import { prisma } from "@/lib/db";

export type StorySection = {
  heading: string;
  body: string;
  imageUrl?: string;
  imageCredit?: string;
};
export type StoryLink = { title: string; url: string; description?: string };

export async function getPublishedStories() {
  return prisma.story.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getStoryBySlug(slug: string) {
  return prisma.story.findFirst({
    where: { slug, published: true },
  });
}

export function parseStorySections(sections: unknown): StorySection[] {
  if (!Array.isArray(sections)) return [];
  return sections as StorySection[];
}

export function parseStoryLinks(links: unknown): StoryLink[] {
  if (!Array.isArray(links)) return [];
  return links as StoryLink[];
}
