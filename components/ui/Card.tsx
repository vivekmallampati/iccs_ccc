import { cn } from "@/lib/utils";
import Link from "next/link";
import { ReactNode } from "react";

interface CardProps {
  title: string;
  description?: string;
  href?: string;
  meta?: string;
  className?: string;
  children?: ReactNode;
}

export function Card({ title, description, href, meta, className, children }: CardProps) {
  const content = (
    <article
      className={cn(
        "group flex h-full flex-col rounded-lg border border-sand-200 bg-white p-6 shadow-sm transition hover:border-forest-700/30 hover:shadow-md",
        href && "cursor-pointer",
        className
      )}
    >
      {meta && (
        <p className="mb-2 text-sm font-medium uppercase tracking-wide text-clay-600">
          {meta}
        </p>
      )}
      <h3 className="text-xl font-semibold text-forest-900 group-hover:text-clay-600">
        {title}
      </h3>
      {description && (
        <p className="mt-3 flex-1 text-charcoal-700 line-clamp-3">{description}</p>
      )}
      {children}
      {href && (
        <span className="mt-4 text-sm font-semibold text-forest-800 group-hover:text-clay-600">
          Read more →
        </span>
      )}
    </article>
  );

  if (href) return <Link href={href}>{content}</Link>;
  return content;
}
