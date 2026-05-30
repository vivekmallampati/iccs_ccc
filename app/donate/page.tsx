import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { getSetting } from "@/lib/settings";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support the Charles Curtis Center through ICCS Global.",
};

export default async function DonatePage() {
  const donateUrl = await getSetting("donateUrl");

  return (
    <>
      <PageHero
        title="Support Our Mission"
        subtitle="Your generosity helps Native American youth access research internships and cultural heritage programs."
        compact
      />
      <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 text-center">
        <div className="prose-content text-left">
          <p>
            The Charles Curtis Center operates under the 501(c)(3) of ICCS USA. Donations
            are processed through our parent organization, ICCS Global, ensuring your
            contribution supports programs for cultural heritage, language preservation,
            and youth research.
          </p>
          <h2>What your gift supports</h2>
          <ul>
            <li>Research internships for Native American youth</li>
            <li>Seminars, workshops, and community gatherings</li>
            <li>Educational resources on Indigenous histories and values</li>
            <li>Partnerships with elders and knowledge keepers</li>
          </ul>
        </div>
        <div className="mt-10">
          <a href={donateUrl} target="_blank" rel="noopener noreferrer">
            <Button size="lg">Donate via ICCS Global</Button>
          </a>
          <p className="mt-4 text-sm text-charcoal-700">
            You will be redirected to the ICCS Global support page to complete your donation.
          </p>
        </div>
        <p className="mt-8 text-sm text-charcoal-700">
          Prefer to give by mail? Contact ICCS Global at 1146 Carolina Ave, West Chester, PA
          19380 USA · info@iccsglobal.org
        </p>
      </section>
    </>
  );
}
