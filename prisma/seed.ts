import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import stories from "../content/seed/stories.json";
import articles from "../content/seed/articles.json";
import events from "../content/seed/events.json";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.SUPER_ADMIN_EMAIL ?? "admin@charlescurtiscenter.org";
  const password = process.env.SUPER_ADMIN_PASSWORD ?? "ChangeMe123!";
  const hash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { passwordHash: hash, role: Role.SUPER_ADMIN, name: "Super Admin" },
    create: {
      email,
      passwordHash: hash,
      role: Role.SUPER_ADMIN,
      name: "Super Admin",
    },
  });

  const settings = [
    { key: "donateUrl", value: "https://www.iccsglobal.org/" },
    { key: "iccsParentUrl", value: "https://www.iccsglobal.org/" },
    { key: "siteName", value: "Charles Curtis Center" },
    { key: "address", value: "2012 R St NW, Washington, DC 20009, USA" },
    { key: "charityLine", value: "Operates under ICCS USA 501(c)(3)" },
  ];

  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }

  for (const story of stories) {
    await prisma.story.upsert({
      where: { slug: story.slug },
      update: {
        title: story.title,
        subtitle: story.subtitle,
        heroImageUrl: story.heroImageUrl,
        imageCredit: story.imageCredit,
        intro: story.intro,
        sections: story.sections,
        externalLinks: story.externalLinks,
        sortOrder: story.sortOrder,
        published: true,
      },
      create: {
        slug: story.slug,
        title: story.title,
        subtitle: story.subtitle,
        heroImageUrl: story.heroImageUrl,
        imageCredit: story.imageCredit,
        intro: story.intro,
        sections: story.sections,
        externalLinks: story.externalLinks,
        sortOrder: story.sortOrder,
        published: true,
      },
    });
  }

  for (const article of articles) {
    await prisma.article.upsert({
      where: { slug: article.slug },
      update: {
        title: article.title,
        excerpt: article.excerpt,
        body: article.body,
        tags: article.tags,
        featured: article.featured,
        publishedAt: new Date(),
      },
      create: {
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        body: article.body,
        tags: article.tags,
        featured: article.featured,
        publishedAt: new Date(),
      },
    });
  }

  for (const event of events) {
    await prisma.event.upsert({
      where: { slug: event.slug },
      update: {
        title: event.title,
        description: event.description,
        location: event.location,
        startDate: new Date(event.startDate),
        registrationOpen: event.registrationOpen,
        featured: event.featured,
        capacity: event.capacity ?? undefined,
      },
      create: {
        slug: event.slug,
        title: event.title,
        description: event.description,
        location: event.location,
        startDate: new Date(event.startDate),
        registrationOpen: event.registrationOpen,
        featured: event.featured,
        capacity: event.capacity ?? undefined,
      },
    });
  }

  console.log("Seed completed.");
  console.log(`Admin login: ${email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
