import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { getPublishedArticles } from "@/features/articles/queries";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research & Articles",
  description: "Articles on Indigenous values, cultural heritage, sustainability, and language.",
};

export default async function ArticlesPage() {
  const articles = await getPublishedArticles();

  return (
    <>
      <PageHero
        title="Research & Articles"
        subtitle="Perspectives on Indigenous values, cultural heritage, sustainability, and ethical research."
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Card
              key={article.id}
              title={article.title}
              description={article.excerpt}
              meta={
                article.publishedAt
                  ? formatDate(article.publishedAt)
                  : undefined
              }
              href={`/articles/${article.slug}`}
            />
          ))}
        </div>
        {articles.length === 0 && (
          <p className="text-center text-charcoal-700">No articles published yet.</p>
        )}
      </section>
    </>
  );
}
