import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleBySlug } from "@/features/articles/queries";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 md:py-16">
      <Link href="/articles" className="text-sm font-medium text-forest-800 hover:text-clay-600">
        ← All Articles
      </Link>
      <h1 className="mt-4 text-4xl font-bold text-forest-900">{article.title}</h1>
      {article.publishedAt && (
        <p className="mt-2 text-sm text-charcoal-700">{formatDate(article.publishedAt)}</p>
      )}
      {article.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-sand-200 px-3 py-1 text-xs font-medium text-forest-800"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      <div
        className="prose-content mt-8"
        dangerouslySetInnerHTML={{ __html: article.body }}
      />
    </article>
  );
}
