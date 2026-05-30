import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  centered = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn(centered && "text-center", "mb-10", className)}>
      <h2 className="text-3xl font-bold text-forest-900 md:text-4xl">{title}</h2>
      {subtitle && (
        <p className={cn("mt-4 max-w-2xl text-lg text-charcoal-700", centered && "mx-auto")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
