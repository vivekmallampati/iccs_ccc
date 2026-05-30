"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { slugify } from "@/lib/utils";
import { articleSchema, eventSchema, storySchema, userSchema } from "@/lib/validators";

async function assertEditor() {
  const session = await requireAuth();
  if (!session) throw new Error("Unauthorized");
  return session;
}

async function assertSuperAdmin() {
  const session = await requireAuth("SUPER_ADMIN");
  if (!session) throw new Error("Unauthorized");
  return session;
}

export async function deleteArticle(id: string) {
  await assertEditor();
  await prisma.article.delete({ where: { id } });
  revalidatePath("/articles");
  revalidatePath("/admin/articles");
}

export async function saveArticle(formData: FormData) {
  await assertEditor();
  const id = (formData.get("id") as string) || undefined;
  const tagsRaw = String(formData.get("tags") ?? "");
  const tags = tagsRaw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const parsed = articleSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") || undefined,
    excerpt: formData.get("excerpt"),
    body: formData.get("body"),
    tags: tagsRaw,
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    throw new Error("Invalid article data");
  }

  const slug = parsed.data.slug || slugify(parsed.data.title);
  const data = {
    title: parsed.data.title,
    slug,
    excerpt: parsed.data.excerpt,
    body: parsed.data.body,
    tags,
    featured: parsed.data.featured ?? false,
    publishedAt: parsed.data.published ? new Date() : null,
  };

  if (id) {
    await prisma.article.update({ where: { id }, data });
  } else {
    await prisma.article.create({ data });
  }

  revalidatePath("/articles");
  redirect("/admin/articles");
}

export async function deleteEvent(id: string) {
  await assertEditor();
  await prisma.event.delete({ where: { id } });
  revalidatePath("/events");
  revalidatePath("/admin/events");
}

export async function saveEvent(formData: FormData) {
  await assertEditor();
  const id = (formData.get("id") as string) || undefined;
  const capacityVal = formData.get("capacity");
  const parsed = eventSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") || undefined,
    description: formData.get("description"),
    location: formData.get("location") || undefined,
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate") || undefined,
    capacity: capacityVal === "" || capacityVal === null ? "" : capacityVal,
    registrationOpen: formData.get("registrationOpen") === "on",
    featured: formData.get("featured") === "on",
  });

  if (!parsed.success) {
    throw new Error("Invalid event data");
  }

  const slug = parsed.data.slug || slugify(parsed.data.title);
  const capacity =
    typeof parsed.data.capacity === "number" ? parsed.data.capacity : undefined;

  const data = {
    title: parsed.data.title,
    slug,
    description: parsed.data.description,
    location: parsed.data.location,
    startDate: new Date(parsed.data.startDate),
    endDate: parsed.data.endDate ? new Date(parsed.data.endDate) : null,
    capacity,
    registrationOpen: parsed.data.registrationOpen ?? true,
    featured: parsed.data.featured ?? false,
  };

  if (id) {
    await prisma.event.update({ where: { id }, data });
  } else {
    await prisma.event.create({ data });
  }

  revalidatePath("/events");
  redirect("/admin/events");
}

export async function deleteStory(id: string) {
  await assertEditor();
  await prisma.story.delete({ where: { id } });
  revalidatePath("/stories");
  revalidatePath("/admin/stories");
}

export async function saveStory(formData: FormData) {
  await assertEditor();
  const id = (formData.get("id") as string) || undefined;
  const parsed = storySchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") || undefined,
    subtitle: formData.get("subtitle") || undefined,
    heroImageUrl: formData.get("heroImageUrl") || "",
    imageCredit: formData.get("imageCredit") || undefined,
    intro: formData.get("intro"),
    sections: formData.get("sections"),
    externalLinks: formData.get("externalLinks"),
    sortOrder: formData.get("sortOrder") || 0,
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    throw new Error("Invalid story data. Check JSON fields.");
  }

  let sections: unknown;
  let externalLinks: unknown;
  try {
    sections = JSON.parse(parsed.data.sections);
    externalLinks = JSON.parse(parsed.data.externalLinks);
  } catch {
    throw new Error("Sections and external links must be valid JSON.");
  }

  const slug = parsed.data.slug || slugify(parsed.data.title);
  const data = {
    title: parsed.data.title,
    slug,
    subtitle: parsed.data.subtitle,
    heroImageUrl: parsed.data.heroImageUrl || null,
    imageCredit: parsed.data.imageCredit,
    intro: parsed.data.intro,
    sections: sections as Prisma.InputJsonValue,
    externalLinks: externalLinks as Prisma.InputJsonValue,
    sortOrder: parsed.data.sortOrder ?? 0,
    published: parsed.data.published ?? true,
  };

  if (id) {
    await prisma.story.update({ where: { id }, data });
  } else {
    await prisma.story.create({ data });
  }

  revalidatePath("/stories");
  redirect("/admin/stories");
}

export async function saveUser(formData: FormData) {
  await assertSuperAdmin();
  const id = (formData.get("id") as string) || undefined;
  const parsed = userSchema.safeParse({
    email: formData.get("email"),
    name: formData.get("name") || undefined,
    password: formData.get("password") || undefined,
    role: formData.get("role"),
  });

  if (!parsed.success) {
    throw new Error("Invalid user data");
  }

  const email = parsed.data.email.toLowerCase();

  if (id) {
    const updateData: {
      email: string;
      name?: string;
      role: "EDITOR" | "SUPER_ADMIN";
      passwordHash?: string;
    } = {
      email,
      name: parsed.data.name,
      role: parsed.data.role,
    };
    if (parsed.data.password) {
      updateData.passwordHash = await bcrypt.hash(parsed.data.password, 12);
    }
    await prisma.user.update({ where: { id }, data: updateData });
  } else {
    if (!parsed.data.password) {
      throw new Error("Password required for new users");
    }
    await prisma.user.create({
      data: {
        email,
        name: parsed.data.name,
        role: parsed.data.role,
        passwordHash: await bcrypt.hash(parsed.data.password, 12),
      },
    });
  }

  redirect("/admin/users");
}

export async function deleteUser(id: string) {
  const session = await assertSuperAdmin();
  if (session.user.id === id) {
    throw new Error("Cannot delete your own account");
  }
  await prisma.user.delete({ where: { id } });
  revalidatePath("/admin/users");
}

export async function saveSettings(formData: FormData) {
  await assertSuperAdmin();
  const keys = ["donateUrl", "iccsParentUrl", "siteName", "address", "charityLine"];
  for (const key of keys) {
    const value = formData.get(key);
    if (typeof value === "string") {
      await prisma.siteSetting.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      });
    }
  }
  revalidatePath("/donate");
  redirect("/admin/settings");
}
