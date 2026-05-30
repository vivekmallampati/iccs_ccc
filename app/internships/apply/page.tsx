import { PageHero } from "@/components/ui/PageHero";
import { InternshipForm } from "@/components/forms/InternshipForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apply for Internship",
};

export default function ApplyInternshipPage() {
  return (
    <>
      <PageHero
        title="Internship Application"
        subtitle="Complete the form below. Our team will review your application and contact you by email."
        compact
      />
      <section className="py-12 md:py-16">
        <InternshipForm />
      </section>
    </>
  );
}
