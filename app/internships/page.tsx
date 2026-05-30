import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Internships",
  description:
    "Research internships for Native American youth in cultural heritage and language preservation.",
};

export default function InternshipsPage() {
  return (
    <>
      <PageHero
        title="Research Internships"
        subtitle="For Native American youth passionate about cultural heritage, language preservation, and community-centered research."
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="prose-content">
            <h2>Program Overview</h2>
            <p>
              Our internship program connects youth with mentors, elders, and scholars
              working in heritage research, language revitalization, and sustainability.
              Interns develop skills in ethical research, documentation, and public
              engagement—always guided by respect for tribal sovereignty and community
              protocols.
            </p>
            <h2>Who Can Apply</h2>
            <ul>
              <li>Native American youth ages 14–35</li>
              <li>Interest in cultural heritage, Indigenous values, or language preservation</li>
              <li>Commitment to community benefit and ethical research standards</li>
            </ul>
            <h2>What You Will Need</h2>
            <ul>
              <li>Completed application form</li>
              <li>Resume (PDF, max 5MB)</li>
              <li>Description of your education and interest areas</li>
            </ul>
          </div>
          <div className="mt-10">
            <Button href="/internships/apply" size="lg">
              Apply for Internship
            </Button>
          </div>
        </FadeIn>
      </div>
    </>
  );
}
