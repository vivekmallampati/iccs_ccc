"use server";

import { prisma } from "@/lib/db";
import { uploadResume } from "@/lib/upload";
import {
  contactSchema,
  eventRegistrationSchema,
  internshipSchema,
  memberSchema,
  newsletterSchema,
} from "@/lib/validators";

export type ActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

function fieldErrors(error: { flatten: () => { fieldErrors: Record<string, string[]> } }) {
  return error.flatten().fieldErrors;
}

export async function subscribeNewsletter(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = newsletterSchema.safeParse({
    email: formData.get("email"),
    source: formData.get("source") ?? "footer",
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors: fieldErrors(parsed.error),
    };
  }

  try {
    await prisma.newsletterSignup.upsert({
      where: { email: parsed.data.email.toLowerCase() },
      create: {
        email: parsed.data.email.toLowerCase(),
        source: parsed.data.source,
      },
      update: { source: parsed.data.source },
    });
    return { success: true, message: "Thank you for subscribing!" };
  } catch {
    return { success: false, message: "Something went wrong. Please try again." };
  }
}

export async function submitMember(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = memberSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    tribe: formData.get("tribe") || undefined,
    message: formData.get("message") || undefined,
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors: fieldErrors(parsed.error),
    };
  }

  await prisma.memberSignup.create({ data: parsed.data });
  return {
    success: true,
    message: "Welcome! Thank you for becoming a member of our community.",
  };
}

export async function submitContact(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject") || undefined,
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors: fieldErrors(parsed.error),
    };
  }

  await prisma.contactMessage.create({ data: parsed.data });
  return { success: true, message: "Your message has been sent. We will be in touch soon." };
}

export async function registerForEvent(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = eventRegistrationSchema.safeParse({
    eventId: formData.get("eventId"),
    name: formData.get("name"),
    email: formData.get("email"),
    tribe: formData.get("tribe") || undefined,
    notes: formData.get("notes") || undefined,
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors: fieldErrors(parsed.error),
    };
  }

  const event = await prisma.event.findUnique({
    where: { id: parsed.data.eventId },
  });

  if (!event || !event.registrationOpen) {
    return { success: false, message: "Registration is closed for this event." };
  }

  if (event.capacity) {
    const count = await prisma.eventRegistration.count({
      where: { eventId: event.id },
    });
    if (count >= event.capacity) {
      return { success: false, message: "This event is at full capacity." };
    }
  }

  await prisma.eventRegistration.create({ data: parsed.data });
  return {
    success: true,
    message: "You are registered! We look forward to seeing you at the event.",
  };
}

export async function submitInternship(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const resume = formData.get("resume");
  if (!(resume instanceof File) || resume.size === 0) {
    return {
      success: false,
      message: "Please upload your resume (PDF).",
      errors: { resume: ["Resume is required"] },
    };
  }

  if (resume.type !== "application/pdf") {
    return {
      success: false,
      message: "Resume must be a PDF file.",
      errors: { resume: ["Only PDF files are accepted"] },
    };
  }

  if (resume.size > 5 * 1024 * 1024) {
    return {
      success: false,
      message: "Resume must be under 5MB.",
      errors: { resume: ["File too large"] },
    };
  }

  const parsed = internshipSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    tribe: formData.get("tribe") || undefined,
    age: formData.get("age"),
    education: formData.get("education"),
    interestAreas: formData.get("interestAreas"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors: fieldErrors(parsed.error),
    };
  }

  const resumeUrl = await uploadResume(resume);

  await prisma.internshipApplication.create({
    data: { ...parsed.data, resumeUrl },
  });

  return {
    success: true,
    message:
      "Your application has been submitted. Our team will review it and contact you by email.",
  };
}
