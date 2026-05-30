import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  compact?: boolean;
}

export function PageHero({ title, subtitle, children, compact }: PageHeroProps) {
  return (
    <section
      className={cn(
        "bg-forest-900 text-white",
        compact ? "py-12 md:py-16" : "py-16 md:py-24"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold md:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mt-4 max-w-3xl text-lg text-sand-200 md:text-xl">{subtitle}</p>
        )}
        {children}
      </div>
    </section>
  );
}
