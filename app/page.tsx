import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";
import { getFeaturedArticles } from "@/features/articles/queries";
import { getFeaturedEvents } from "@/features/events/queries";
import { getPublishedStories } from "@/features/stories/queries";
import { IccsAffiliation } from "@/components/layout/IccsAffiliation";
import { StoryImageTitle } from "@/components/stories/StoryImageTitle";
import { formatDate } from "@/lib/utils";
import {
  SITE_ACRONYM,
  SITE_FULL_NAME,
  TAGLINE,
  MOTTO,
  LAUNCH_DATE,
  FOUNDATIONAL_PRINCIPLES,
  RESEARCH_PILLARS,
  SIGNATURE_INITIATIVES,
  GLOBAL_COMMUNITIES,
} from "@/content/global-rise";

export default async function HomePage() {
  const [articles, events, stories] = await Promise.all([
    getFeaturedArticles(3),
    getFeaturedEvents(2),
    getPublishedStories(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-forest-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-widest text-clay-500">
              {SITE_ACRONYM}
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              {TAGLINE}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-sand-200 md:text-xl">
              {SITE_FULL_NAME} advances Indigenous knowledge, cultural resilience,
              and community empowerment through research, education, and global
              partnerships—honoring wisdom that is essential for our present and
              future.
            </p>
            <p className="mt-4 text-sm font-medium text-clay-500">
              Center opening · Summer Solstice · {LAUNCH_DATE}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="/about" size="lg">
                Our Mission & Vision
              </Button>
              <Button
                href="/research"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-forest-900"
              >
                Research Framework
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-b border-sand-200 bg-sand-200 py-5">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <IccsAffiliation centered />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader title={MOTTO} centered />
            <p className="mx-auto max-w-3xl text-center text-charcoal-700 leading-relaxed">
              The sun is a powerful symbol found across Indigenous cultures and
              continents—it represents knowledge, life, growth, resilience, and
              hope. Just as one sun shines upon all peoples, communities around the
              world share enduring values of respect for nature, stewardship of
              the earth, community responsibility, cultural continuity, and
              reverence for future generations.
            </p>
            <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-charcoal-700">
              {GLOBAL_COMMUNITIES}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Foundational Philosophy"
            subtitle="One Sun. Many Ancient Communities. Across continents and centuries, Indigenous peoples have developed diverse yet interconnected ways of understanding humanity's relationship with nature, community, spirituality, and knowledge."
            centered
          />
          <ul className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
            {FOUNDATIONAL_PRINCIPLES.map((principle) => (
              <li
                key={principle}
                className="flex items-start gap-2 rounded-lg border border-sand-200 px-4 py-3 text-charcoal-700"
              >
                <span className="mt-1 text-clay-600" aria-hidden>
                  ✦
                </span>
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Research Framework"
            subtitle="Five pillars guiding scholarship, preservation, and community empowerment worldwide."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_PILLARS.map((pillar, i) => (
              <FadeIn key={pillar.number} delay={i * 0.05}>
                <div className="rounded-lg border border-sand-200 bg-white p-6 h-full">
                  <p className="text-xs font-semibold uppercase tracking-wider text-clay-600">
                    Pillar {pillar.number}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-forest-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm text-charcoal-700">{pillar.subtitle}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button href="/research" variant="outline">
              Explore All Pillars
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-forest-900 py-16 text-white md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Signature Initiatives
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-sand-200">
              Global programs connecting Indigenous knowledge holders, researchers,
              and communities.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {SIGNATURE_INITIATIVES.map((initiative, i) => (
              <FadeIn key={initiative.title} delay={i * 0.05}>
                <div className="rounded-lg border border-forest-700 bg-forest-800/50 p-6 h-full">
                  <h3 className="text-lg font-semibold">{initiative.title}</h3>
                  <p className="mt-2 text-sm text-sand-200">{initiative.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="How We Work"
            subtitle="Research, mentorship, and ethical partnership—grounded in respect for Indigenous sovereignty and community-led scholarship."
          />
          <div className="grid gap-8 md:grid-cols-2">
            <FadeIn>
              <div className="rounded-lg bg-forest-900 p-8 text-white h-full">
                <h3 className="text-2xl font-bold">Research Internships</h3>
                <p className="mt-4 text-sand-200">
                  Youth and emerging leaders explore cultural heritage, language
                  preservation, and community-centered research through guided
                  projects with ethical protocols and Elder mentorship.
                </p>
                <Link
                  href="/internships"
                  className="mt-6 inline-block font-semibold text-clay-500 hover:text-clay-600"
                >
                  Explore internships →
                </Link>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="rounded-lg border border-sand-200 bg-white p-8 h-full">
                <h3 className="text-2xl font-bold text-forest-900">
                  Stories & Scholarship
                </h3>
                <p className="mt-4 text-charcoal-700">
                  Learn from Indigenous leaders and read research reflecting
                  stewardship, cultural resilience, and sustainable futures
                  across continents.
                </p>
                <Link
                  href="/stories"
                  className="mt-6 inline-block font-semibold text-forest-800 hover:text-clay-600"
                >
                  Read stories →
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {stories.length > 0 && (
        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Indigenous Stories"
              subtitle="Voices of leaders who defended their nations, languages, homelands, and living traditions."
            />
            <div className="grid gap-8 md:grid-cols-3">
              {stories.map((story) =>
                story.heroImageUrl ? (
                  <StoryImageTitle
                    key={story.id}
                    title={story.title}
                    subtitle={story.subtitle}
                    imageUrl={story.heroImageUrl}
                    href={`/stories/${story.slug}`}
                    size="card"
                  />
                ) : null
              )}
            </div>
            <div className="mt-8 text-center">
              <Button href="/stories" variant="outline">
                View All Stories
              </Button>
            </div>
          </div>
        </section>
      )}

      {events.length > 0 && (
        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader title="Upcoming Events" />
            <div className="grid gap-6 md:grid-cols-2">
              {events.map((event) => (
                <Card
                  key={event.id}
                  title={event.title}
                  description={event.description.slice(0, 160) + "…"}
                  meta={formatDate(event.startDate)}
                  href={`/events/${event.slug}`}
                />
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button href="/events" variant="secondary">
                View All Events
              </Button>
            </div>
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader title="Research & Articles" />
            <div className="grid gap-6 md:grid-cols-3">
              {articles.map((article) => (
                <Card
                  key={article.id}
                  title={article.title}
                  description={article.excerpt}
                  href={`/articles/${article.slug}`}
                />
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button href="/articles" variant="outline">
                View All Articles
              </Button>
            </div>
          </div>
        </section>
      )}

      <section className="bg-forest-800 py-16 text-white md:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Join the rising movement</h2>
          <p className="mx-auto mt-4 max-w-xl text-sand-200">
            Become a member, apply for a research internship, or connect with us
            as we prepare for our Summer Solstice launch on {LAUNCH_DATE}.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href="/internships/apply" size="lg">
              Apply Now
            </Button>
            <Button
              href="/member"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-forest-900"
            >
              Become a Member
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
