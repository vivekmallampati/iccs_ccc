import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  source: z.string().optional().default("footer"),
});

export const memberSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  tribe: z.string().optional(),
  message: z.string().max(1000).optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().max(200).optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const eventRegistrationSchema = z.object({
  eventId: z.string().min(1),
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  tribe: z.string().optional(),
  notes: z.string().max(500).optional(),
});

export const internshipSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  tribe: z.string().optional(),
  age: z.coerce.number().int().min(14, "Must be at least 14").max(35),
  education: z.string().min(2, "Education field is required"),
  interestAreas: z.string().min(10, "Please describe your interest areas"),
});

export const articleSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2).optional(),
  excerpt: z.string().min(10),
  body: z.string().min(20),
  tags: z.string().optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
});

export const eventSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2).optional(),
  description: z.string().min(20),
  location: z.string().optional(),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  capacity: z.coerce.number().int().positive().optional().or(z.literal("")),
  registrationOpen: z.boolean().optional(),
  featured: z.boolean().optional(),
});

export const storySchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2).optional(),
  subtitle: z.string().optional(),
  heroImageUrl: z.string().url().optional().or(z.literal("")),
  imageCredit: z.string().optional(),
  intro: z.string().min(20),
  sections: z.string().min(2),
  externalLinks: z.string().min(2),
  sortOrder: z.coerce.number().int().optional(),
  published: z.boolean().optional(),
});

export const userSchema = z.object({
  email: z.string().email(),
  name: z.string().optional(),
  password: z.string().min(8).optional(),
  role: z.enum(["EDITOR", "SUPER_ADMIN"]),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type MemberInput = z.infer<typeof memberSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type EventRegistrationInput = z.infer<typeof eventRegistrationSchema>;
export type InternshipInput = z.infer<typeof internshipSchema>;
