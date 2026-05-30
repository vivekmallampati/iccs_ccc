import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { FadeIn } from "@/components/ui/FadeIn";
import { StoryImageTitle } from "@/components/stories/StoryImageTitle";
import { getPublishedStories } from "@/features/stories/queries";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Native American Stories",
  description: "Educational profiles of Indigenous leaders with links to authoritative resources.",
};

export default async function StoriesPage() {
  const stories = await getPublishedStories();

  return (
    <>
      <PageHero
        title="Native American Stories"
        subtitle="Learn about leaders who shaped history. These educational summaries honor Indigenous histories—tribal nations remain the authoritative sources for their own stories."
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 rounded-lg border border-sand-200 bg-sand-200 p-4 text-sm text-charcoal-700">
          <strong>Note:</strong> Content on this site is for educational purposes. For
          official histories and cultural teachings, please consult the respective tribal
          nations and linked resources below.
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {stories.map((story, i) => (
            <FadeIn key={story.id} delay={i * 0.1}>
              {story.heroImageUrl ? (
                <StoryImageTitle
                  title={story.title}
                  subtitle={story.subtitle}
                  imageUrl={story.heroImageUrl}
                  href={`/stories/${story.slug}`}
                  size="card"
                />
              ) : (
                <Link
                  href={`/stories/${story.slug}`}
                  className="block rounded-lg border border-sand-200 bg-white p-6 shadow-sm hover:shadow-md"
                >
                  <h2 className="text-xl font-bold text-forest-900">{story.title}</h2>
                  {story.subtitle && (
                    <p className="mt-2 text-sm text-charcoal-700">{story.subtitle}</p>
                  )}
                </Link>
              )}
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
