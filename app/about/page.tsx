import { PageHero } from "@/components/ui/PageHero";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import type { Metadata } from "next";
import {
  SITE_ACRONYM,
  SITE_FULL_NAME,
  SITE_SHORT_NAME,
  TAGLINE,
  MOTTO,
  LAUNCH_DATE,
  FOUNDATIONAL_PRINCIPLES,
  EXPECTED_IMPACT,
  GLOBAL_COMMUNITIES,
} from "@/content/global-rise";

export const metadata: Metadata = {
  title: "About",
  description:
    "Global RISE advances Indigenous knowledge, cultural resilience, and community empowerment through research, education, and global partnerships.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${SITE_ACRONYM}`}
        subtitle={TAGLINE}
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 prose-content">
        <FadeIn>
          <h2>Our Belief</h2>
          <p>
            {SITE_FULL_NAME} ({SITE_ACRONYM}) is founded upon a simple but
            profound belief: that the wisdom of Indigenous peoples is not merely a
            part of our past, but an essential guide for our present and future.
            Despite geographic separation, Indigenous cultures often share common
            values of community, respect for nature, stewardship, ceremony,
            reciprocity, and connection to the sacred.
          </p>

          <h2>Why Global RISE?</h2>
          <ul>
            <li>
              <strong>Global</strong> conveys international reach across every
              inhabited continent.
            </li>
            <li>
              <strong>Research Institute</strong> signals scholarly credibility
              and rigorous inquiry.
            </li>
            <li>
              <strong>Indigenous Stewardship</strong> reveals the power of
              Indigenous knowledge systems for land, water, and biodiversity.
            </li>
            <li>
              <strong>Empowerment</strong> emphasizes action and impact—not
              research and documentation alone.
            </li>
          </ul>
          <p>
            The acronym RISE is symbolic: Indigenous peoples, cultures, and
            knowledge systems—rising into visibility and recognition. We advance
            Indigenous knowledge, cultural resilience, and community empowerment
            through research, education, and global partnerships.
          </p>

          <h2>Why the Rising Sun?</h2>
          <p>
            The sun is a powerful symbol found across Indigenous cultures and
            continents. It represents knowledge, life, growth, resilience, and
            hope. Just as one sun shines upon all peoples, Indigenous communities
            around the world share enduring values—despite global spread, the sun
            connects us through wisdom.
          </p>
          <p>
            Our logo concept—a rising sun with a globe and communities gathered
            around it—reflects illumination of Indigenous knowledge and
            empowerment of future generations. {MOTTO}
          </p>
          <p className="text-sm">{GLOBAL_COMMUNITIES}</p>

          <h2>Summer Solstice Launch — {LAUNCH_DATE}</h2>
          <p>
            For millennia, Indigenous communities and ancient civilizations have
            recognized the solstice as a time of reflection, gratitude, renewal,
            and connection to the natural world. Launching {SITE_SHORT_NAME} on
            the Summer Solstice reflects our commitment to bringing light to
            histories that have too often been overlooked, elevating voices that
            have too often been marginalized, and illuminating pathways toward a
            more sustainable and inclusive future.
          </p>
          <p>
            As the sun reaches its zenith, we launch with humility, respect, and
            hope—honoring the wisdom of ancestors, supporting the leaders of
            today, and inspiring future generations to learn from the world&apos;s
            oldest living knowledge traditions.
          </p>

          <h2>Foundational Philosophy</h2>
          <p>
            One Sun. Many Ancient Communities. Across continents and centuries,
            Indigenous peoples have developed diverse yet interconnected ways of
            understanding humanity&apos;s relationship with nature, community,
            spirituality, and knowledge. While languages, customs, and histories
            differ, many Indigenous traditions share common principles:
          </p>
          <ul>
            {FOUNDATIONAL_PRINCIPLES.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p>
            {SITE_ACRONYM} seeks to illuminate these shared principles while
            honoring the uniqueness of each community.
          </p>

          <h2>Vision</h2>
          <p>
            To advance, preserve, and elevate Indigenous knowledge systems
            worldwide through research, education, collaboration, and innovation—
            creating pathways for cultural resilience, environmental stewardship,
            and community empowerment.
          </p>

          <h2>Mission</h2>
          <p>
            To serve as a global platform connecting Indigenous communities,
            scholars, practitioners, policymakers, and future leaders in the study
            and advancement of traditional knowledge, cultural heritage, and
            sustainable futures.
          </p>

          <h2>Vision by 2035</h2>
          <p>
            To become the leading global research hub connecting Indigenous
            knowledge holders, researchers, educators, artists, and youth from every
            inhabited continent in a collaborative effort to preserve heritage,
            strengthen cultural resilience, and apply ancestral wisdom to
            contemporary global challenges.
          </p>

          <h2>Expected Impact</h2>
          <p>{SITE_ACRONYM} aims to become a leading international center for:</p>
          <ul>
            {EXPECTED_IMPACT.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            By bringing together ancient wisdom and modern research, we seek to
            demonstrate that solutions to many of humanity&apos;s future challenges
            may be found within the knowledge systems that have sustained
            communities for generations.
          </p>

          <h2>Organizational Structure</h2>
          <p>
            {SITE_SHORT_NAME} operates under the 501(c)(3) of ICCS USA and is
            affiliated with{" "}
            <a
              href="https://www.iccsglobal.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ICCS Global
            </a>
            . We are based at 2012 R St NW, Washington, DC 20009, USA.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/research">Research Framework</Button>
            <Button href="/internships" variant="outline">
              Internship Program
            </Button>
            <Button href="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </FadeIn>
      </div>
    </>
  );
}
