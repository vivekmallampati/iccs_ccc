"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type LogoVariant = "light" | "dark";

const CCCS_SOURCES: Record<LogoVariant, string[]> = {
  light: ["/images/cccs-logo.png", "/images/cccs-logo.svg"],
  dark: ["/images/cccs-logo-dark.png", "/images/cccs-logo-dark.svg"],
};

interface CccsLogoProps {
  variant?: LogoVariant;
  className?: string;
  priority?: boolean;
}

export function CccsLogo({ variant = "light", className, priority }: CccsLogoProps) {
  const sources = CCCS_SOURCES[variant];
  const [index, setIndex] = useState(0);
  const [showTextFallback, setShowTextFallback] = useState(false);

  if (showTextFallback) {
    return (
      <div className={cn("flex flex-col", className)}>
        <span
          className={cn(
            "text-lg font-bold leading-tight font-serif md:text-xl",
            variant === "dark" ? "text-white" : "text-forest-900"
          )}
        >
          Charles Curtis Center
        </span>
        <span
          className={cn(
            "hidden text-xs sm:block",
            variant === "dark" ? "text-sand-200" : "text-charcoal-700"
          )}
        >
          World Ancient Traditions & Cultural Heritage
        </span>
      </div>
    );
  }

  return (
    <Image
      src={sources[index]}
      alt="Charles Curtis Center"
      width={280}
      height={56}
      priority={priority}
      className={cn("h-10 w-auto md:h-12", className)}
      onError={() => {
        if (index < sources.length - 1) {
          setIndex(index + 1);
        } else {
          setShowTextFallback(true);
        }
      }}
    />
  );
}
