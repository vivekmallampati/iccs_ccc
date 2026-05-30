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
              Charles Curtis Center
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Preserving ancient traditions for a sustainable future
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-sand-200 md:text-xl">
              We work with Native American youth, elders, and leaders to advance
              cultural heritage, language preservation, and research that honors
              Indigenous values and living traditions.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="/internships/apply" size="lg">
                Apply for Internship
              </Button>
              <Button href="/about" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-forest-900">
                Learn About Us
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
            <SectionHeader
              title="Our Mission"
              subtitle="A Washington, DC-based research and cultural initiative fostering deeper understanding of world ancient traditions—beginning with the heritage of Native American nations and the legacy of Charles Curtis of the Kaw Nation."
              centered
            />
            <p className="mx-auto max-w-3xl text-center text-charcoal-700 leading-relaxed">
              We believe that ancestral knowledge systems carry profound insights for
              addressing ecological, social, and spiritual challenges. Our internships
              connect youth with mentors in heritage research, language revitalization,
              and community-centered scholarship.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="What We Do" centered />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Seminars", desc: "Expert-led discussions on tradition and policy" },
              { title: "Workshops", desc: "Hands-on learning in heritage and language" },
              { title: "Podcasts", desc: "Voices of elders, youth, and scholars" },
              { title: "Annual Conference", desc: "Gathering in partnership with ICCS USA" },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="rounded-lg border border-sand-200 p-6 h-full">
                  <h3 className="text-lg font-semibold text-forest-900">{item.title}</h3>
                  <p className="mt-2 text-charcoal-700">{item.desc}</p>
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
            subtitle="Research, mentorship, and community partnership—grounded in respect for tribal sovereignty."
          />
          <div className="grid gap-8 md:grid-cols-2">
            <FadeIn>
              <div className="rounded-lg bg-forest-900 p-8 text-white h-full">
                <h3 className="text-2xl font-bold">Research Internships</h3>
                <p className="mt-4 text-sand-200">
                  Native American youth explore cultural heritage and language
                  preservation through guided research projects with ethical protocols.
                </p>
                <Link href="/internships" className="mt-6 inline-block font-semibold text-clay-500 hover:text-clay-600">
                  Explore internships →
                </Link>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="rounded-lg border border-sand-200 bg-white p-8 h-full">
                <h3 className="text-2xl font-bold text-forest-900">Stories & Scholarship</h3>
                <p className="mt-4 text-charcoal-700">
                  Learn from leaders like Sitting Bull, Crazy Horse, and John Ross—and
                  read research reflecting Indigenous values and sustainability.
                </p>
                <Link href="/stories" className="mt-6 inline-block font-semibold text-forest-800 hover:text-clay-600">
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
              title="Native American Stories"
              subtitle="Explore the lives of leaders who defended their nations, languages, and homelands."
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
          <h2 className="text-3xl font-bold">Ready to begin your journey?</h2>
          <p className="mx-auto mt-4 max-w-xl text-sand-200">
            Join our community as a member, apply for a research internship, or attend
            an upcoming event.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href="/internships/apply" size="lg">
              Apply Now
            </Button>
            <Button href="/member" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-forest-900">
              Become a Member
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
