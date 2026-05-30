import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { FadeIn } from "@/components/ui/FadeIn";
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
              <Link
                href={`/stories/${story.slug}`}
                className="group block overflow-hidden rounded-lg border border-sand-200 bg-white shadow-sm transition hover:shadow-md"
              >
                {story.heroImageUrl && (
                  <div className="relative aspect-[4/3] bg-sand-200">
                    <Image
                      src={story.heroImageUrl}
                      alt=""
                      fill
                      className="object-cover transition group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h2 className="text-xl font-bold text-forest-900 group-hover:text-clay-600">
                    {story.title}
                  </h2>
                  {story.subtitle && (
                    <p className="mt-2 text-sm text-charcoal-700">{story.subtitle}</p>
                  )}
                  <p className="mt-4 text-sm font-semibold text-forest-800">
                    Read story →
                  </p>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
