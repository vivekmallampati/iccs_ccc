import { PageHero } from "@/components/ui/PageHero";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import type { Metadata } from "next";
import {
  RESEARCH_PILLARS,
  CROSS_CUTTING_THEMES,
  SIGNATURE_INITIATIVES,
} from "@/content/global-rise";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Five research pillars and cross-cutting themes guiding Global RISE scholarship on Indigenous stewardship, living knowledge, community wellbeing, heritage, and futures.",
};

export default function ResearchPage() {
  return (
    <>
      <PageHero
        title="Research Framework"
        subtitle="Five pillars and cross-cutting themes connecting Indigenous knowledge holders, scholars, and communities worldwide."
      />
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeIn>
          {RESEARCH_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="mb-16 border-b border-sand-200 pb-16 last:border-0 last:pb-0"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-clay-600">
                Pillar {pillar.number}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-forest-900">
                {pillar.title}
              </h2>
              <p className="mt-1 text-lg text-charcoal-700">{pillar.subtitle}</p>
              <h3 className="mt-6 text-lg font-semibold text-forest-800">
                Core Themes
              </h3>
              <ul className="mt-2 list-disc pl-6 text-charcoal-700">
                {pillar.themes.map((theme) => (
                  <li key={theme}>{theme}</li>
                ))}
              </ul>
              <p className="mt-6 rounded-lg bg-sand-200/60 px-4 py-3 text-sm text-charcoal-700">
                <strong className="text-forest-900">Strategic importance: </strong>
                {pillar.importance}
              </p>
            </article>
          ))}

          <section className="mt-20">
            <h2 className="text-2xl font-bold text-forest-900">
              Cross-Cutting Research Themes
            </h2>
            <p className="mt-2 text-charcoal-700">
              These themes intersect all five pillars of our research framework.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {CROSS_CUTTING_THEMES.map((theme) => (
                <div
                  key={theme.title}
                  className="rounded-lg border border-sand-200 p-5"
                >
                  <h3 className="font-semibold text-forest-900">{theme.title}</h3>
                  <p className="mt-1 text-sm text-charcoal-700">{theme.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-20">
            <h2 className="text-2xl font-bold text-forest-900">
              Signature Global RISE Initiatives
            </h2>
            <ul className="mt-6 space-y-6">
              {SIGNATURE_INITIATIVES.map((initiative) => (
                <li key={initiative.title}>
                  <h3 className="font-semibold text-forest-800">
                    {initiative.title}
                  </h3>
                  <p className="mt-1 text-charcoal-700">{initiative.desc}</p>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-12 flex flex-wrap gap-4">
            <Button href="/articles">Research & Articles</Button>
            <Button href="/internships" variant="outline">
              Internship Program
            </Button>
          </div>
        </FadeIn>
      </div>
    </>
  );
}
