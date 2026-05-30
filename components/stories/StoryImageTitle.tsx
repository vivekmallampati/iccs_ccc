import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface StoryImageTitleProps {
  title: string;
  subtitle?: string | null;
  imageUrl: string;
  imageCredit?: string | null;
  href?: string;
  size?: "card" | "hero";
  className?: string;
}

export function StoryImageTitle({
  title,
  subtitle,
  imageUrl,
  imageCredit,
  href,
  size = "card",
  className,
}: StoryImageTitleProps) {
  const isHero = size === "hero";

  const content = (
    <div
      className={cn(
        "group relative overflow-hidden bg-sand-200",
        isHero ? "aspect-[21/9] min-h-[280px] md:min-h-[360px]" : "aspect-[3/4] min-h-[320px]",
        href && "cursor-pointer",
        className
      )}
    >
      <Image
        src={imageUrl}
        alt={title}
        fill
        className="object-cover transition duration-500 group-hover:scale-105"
        sizes={
          isHero
            ? "100vw"
            : "(max-width: 768px) 100vw, 33vw"
        }
        priority={isHero}
      />
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10",
          isHero && "from-forest-900/95 via-forest-900/50"
        )}
      />
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 p-5 text-white md:p-8",
          isHero && "md:p-10"
        )}
      >
        <h2
          className={cn(
            "font-serif font-bold leading-tight",
            isHero ? "text-3xl md:text-5xl lg:text-6xl" : "text-2xl md:text-3xl"
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              "mt-2 text-sand-200",
              isHero ? "text-lg md:text-xl max-w-3xl" : "text-sm md:text-base line-clamp-2"
            )}
          >
            {subtitle}
          </p>
        )}
        {!isHero && (
          <p className="mt-4 text-sm font-semibold text-clay-500 group-hover:text-clay-600">
            Read story →
          </p>
        )}
      </div>
      {imageCredit && isHero && (
        <p className="absolute right-4 top-4 max-w-[200px] rounded bg-black/50 px-2 py-1 text-right text-[10px] text-sand-200 md:max-w-xs md:text-xs">
          {imageCredit}
        </p>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
        {content}
      </Link>
    );
  }

  return <div className={cn("rounded-lg overflow-hidden shadow-lg", className)}>{content}</div>;
}

interface StorySectionImageProps {
  src: string;
  alt: string;
  credit?: string;
}

export function StorySectionImage({ src, alt, credit }: StorySectionImageProps) {
  return (
    <figure className="my-6 overflow-hidden rounded-lg border border-sand-200">
      <div className="relative aspect-video bg-sand-200">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 672px"
        />
      </div>
      {credit && (
        <figcaption className="bg-sand-100 px-4 py-2 text-xs text-charcoal-700">
          {credit}
        </figcaption>
      )}
    </figure>
  );
}
