"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { SITE_SHORT_NAME, TAGLINE } from "@/content/global-rise";

type LogoVariant = "light" | "dark";
type LogoSize = "header" | "footer" | "hero";

const LOGO_WIDTH = 564;
const LOGO_HEIGHT = 603;

const RISE_SOURCES: Record<LogoVariant, string[]> = {
  light: ["/images/rise-logo.png", "/images/rise-logo.svg"],
  dark: ["/images/rise-logo-dark.png", "/images/rise-logo.png", "/images/rise-logo-dark.svg"],
};

const SIZE_CLASSES: Record<LogoSize, string> = {
  header: "h-14 w-auto sm:h-16 md:h-[4.5rem]",
  footer: "h-28 w-auto sm:h-32 md:h-36",
  hero: "h-44 w-auto sm:h-52 md:h-60",
};

interface RiseLogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  className?: string;
  priority?: boolean;
}

export function RiseLogo({
  variant = "light",
  size = "header",
  className,
  priority,
}: RiseLogoProps) {
  const sources = RISE_SOURCES[variant];
  const [index, setIndex] = useState(0);
  const [showTextFallback, setShowTextFallback] = useState(false);

  if (showTextFallback) {
    return (
      <div className={cn("flex flex-col", className)}>
        <span
          className={cn(
            "text-lg font-bold leading-tight font-serif md:text-xl",
            variant === "dark" ? "text-white" : "text-navy-900"
          )}
        >
          {SITE_SHORT_NAME}
        </span>
        <span
          className={cn(
            "hidden text-xs sm:block",
            variant === "dark" ? "text-sand-200" : "text-charcoal-700"
          )}
        >
          {TAGLINE}
        </span>
      </div>
    );
  }

  const image = (
    <Image
      src={sources[index]}
      alt={`${SITE_SHORT_NAME} — Global Research Institute for Indigenous Stewardship and Empowerment`}
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority={priority}
      className={cn(SIZE_CLASSES[size], className)}
      onError={() => {
        if (index < sources.length - 1) {
          setIndex(index + 1);
        } else {
          setShowTextFallback(true);
        }
      }}
    />
  );

  if (variant === "dark") {
    return (
      <span className="inline-block rounded-lg bg-white px-2 py-1.5 shadow-sm">
        {image}
      </span>
    );
  }

  return image;
}
