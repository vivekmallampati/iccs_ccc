import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getStoryBySlug,
  parseStoryLinks,
  parseStorySections,
} from "@/features/stories/queries";
import { Button } from "@/components/ui/Button";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);
  if (!story) return { title: "Story" };
  return { title: story.title, description: story.intro.slice(0, 160) };
}

export default async function StoryDetailPage({ params }: Props) {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);
  if (!story) notFound();

  const sections = parseStorySections(story.sections);
  const links = parseStoryLinks(story.externalLinks);

  return (
    <>
      <section className="bg-forest-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Link href="/stories" className="text-sm text-clay-500 hover:text-clay-600">
            ← All Stories
          </Link>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">{story.title}</h1>
          {story.subtitle && (
            <p className="mt-3 text-xl text-sand-200">{story.subtitle}</p>
          )}
        </div>
      </section>

      {story.heroImageUrl && (
        <div className="relative mx-auto max-w-4xl -mt-8 px-4 sm:px-6">
          <div className="relative aspect-video overflow-hidden rounded-lg shadow-lg">
            <Image
              src={story.heroImageUrl}
              alt={story.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
          {story.imageCredit && (
            <p className="mt-2 text-center text-xs text-charcoal-700">{story.imageCredit}</p>
          )}
        </div>
      )}

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-lg leading-relaxed text-charcoal-700">{story.intro}</p>

        <nav className="my-10 rounded-lg border border-sand-200 bg-sand-100 p-6" aria-label="On this page">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-forest-800">
            On this page
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-forest-800">
            {sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${s.heading.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-clay-600">
                  {s.heading}
                </a>
              </li>
            ))}
            <li>
              <a href="#learn-more" className="hover:text-clay-600">
                Learn more (external resources)
              </a>
            </li>
          </ol>
        </nav>

        {sections.map((section) => (
          <section
            key={section.heading}
            id={section.heading.toLowerCase().replace(/\s+/g, "-")}
            className="mb-10 scroll-mt-24"
          >
            <h2 className="text-2xl font-bold text-forest-900">{section.heading}</h2>
            <p className="mt-4 leading-relaxed text-charcoal-700">{section.body}</p>
          </section>
        ))}

        <section id="learn-more" className="scroll-mt-24 border-t border-sand-200 pt-10">
          <h2 className="text-2xl font-bold text-forest-900">Learn More</h2>
          <p className="mt-2 text-charcoal-700">
            Explore these external resources from museums, parks, and tribal nations.
          </p>
          <ul className="mt-6 space-y-4">
            {links.map((link) => (
              <li key={link.url} className="rounded-lg border border-sand-200 p-4">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-clay-600 hover:text-clay-500"
                >
                  {link.title} ↗
                </a>
                {link.description && (
                  <p className="mt-1 text-sm text-charcoal-700">{link.description}</p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex flex-wrap gap-4">
          <Button href="/stories" variant="outline">
            More Stories
          </Button>
          <Button href="/internships/apply">Apply for Internship</Button>
        </div>
      </article>
    </>
  );
}
