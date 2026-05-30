import { PageHero } from "@/components/ui/PageHero";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Charles Curtis, the Kaw Nation, and our center for world ancient traditions and cultural heritage.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About the Center"
        subtitle="Honoring Charles Curtis and the living traditions of Native nations and cultures worldwide."
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 prose-content">
        <FadeIn>
          <h2>Who is Charles Curtis?</h2>
          <p>
            Charles Curtis is the only Vice President of the United States who was
            Native American. He served as the 31st Vice President under President Herbert
            Hoover from 1929 to 1933.
          </p>
          <ul>
            <li>
              <strong>Tribal affiliation:</strong> Enrolled citizen of the Kaw Nation
              (Kansa), with Kaw heritage through his maternal line.
            </li>
            <li>
              <strong>Early life:</strong> Born in the Kansas Territory in 1860, Curtis
              lived with his maternal grandmother on the Kaw reservation and learned to
              speak the Kaw language.
            </li>
            <li>
              <strong>Political career:</strong> Before the vice presidency, he served in
              the U.S. House of Representatives and as Senate Majority Leader.
            </li>
          </ul>

          <h2>Our Purpose</h2>
          <p>
            The Charles Curtis Center for World Ancient Traditions and Cultural Heritage
            is a Washington, DC-based initiative committed to fostering deeper
            understanding of living and ancient traditions—especially the heritage of
            Native American nations, language preservation, and sustainable relationships
            with Mother Earth.
          </p>
          <p>
            We provide seminars, workshops, podcasts, and an annual conference; offer
            perspectives on contemporary issues; and host research internships for Native
            American youth.
          </p>

          <h2>Organizational Structure</h2>
          <p>
            The Center operates under the 501(c)(3) of ICCS USA and is affiliated with{" "}
            <a href="https://www.iccsglobal.org/" target="_blank" rel="noopener noreferrer">
              ICCS Global
            </a>
            . We are based at 2012 R St NW, Washington, DC 20009, USA.
          </p>
          <p>
            An advisory committee includes elders and representatives of ancient traditions
            and local DC-area organizations working to revive cultural heritage. An
            executive committee of 5–7 volunteers supports programs under the guidance of
            an Executive Director.
          </p>

          <h2>World Ancient Traditions</h2>
          <p>
            Ancient traditions encompass the foundational beliefs, social structures, and
            customs of early human societies—including Native American nations, African
            civilizations, Australian Aboriginal cultures (among the oldest continuous
            living cultures on Earth), European pre-Christian traditions, and Dharmic
            paths across Asia and beyond.
          </p>
          <p>
            Across these traditions, Mother Earth is understood as a nurturing,
            life-giving force. Our work invites respectful learning—not appropriation—and
            centers tribal nations as authoritative sources for their own histories.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/internships">Internship Program</Button>
            <Button href="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </FadeIn>
      </div>
    </>
  );
}
