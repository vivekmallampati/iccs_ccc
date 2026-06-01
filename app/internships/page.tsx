import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Internships",
  description:
    "Research internships connecting youth with mentors in Indigenous stewardship, cultural heritage, and community-centered scholarship.",
};

export default function InternshipsPage() {
  return (
    <>
      <PageHero
        title="Research Internships"
        subtitle="For youth and emerging leaders passionate about Indigenous knowledge, cultural heritage, language preservation, and community-centered research."
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="prose-content">
            <h2>Program Overview</h2>
            <p>
              Global RISE connects youth with mentors, elders, and scholars working
              across our five research pillars—from ecological stewardship and living
              knowledge systems to community wellbeing, spiritual heritage, and
              Indigenous futures. Interns develop skills in ethical research,
              documentation, and public engagement—always guided by respect for
              Indigenous sovereignty and community protocols.
            </p>
            <h2>Who Can Apply</h2>
            <ul>
              <li>Indigenous and allied youth ages 14–35</li>
              <li>
                Interest in Indigenous stewardship, cultural heritage, language
                preservation, or community empowerment
              </li>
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
