import { PageHero } from "@/components/ui/PageHero";
import { MemberForm } from "@/components/forms/MemberForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become a Member",
  description: "Join the Charles Curtis Center community.",
};

export default function MemberPage() {
  return (
    <>
      <PageHero
        title="Become a Member"
        subtitle="Join our growing circle of supporters, learners, and advocates for cultural heritage and language preservation."
        compact
      />
      <section className="py-12 md:py-16">
        <p className="mx-auto mb-10 max-w-xl px-4 text-center text-charcoal-700">
          Membership is free. You will receive updates on events, internships, and programs.
        </p>
        <MemberForm />
      </section>
    </>
  );
}
