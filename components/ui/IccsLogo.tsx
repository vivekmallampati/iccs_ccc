"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const ICCS_SOURCES = ["/images/iccs-logo.png", "/images/iccs-logo.svg"];

interface IccsLogoProps {
  className?: string;
  height?: number;
}

export function IccsLogo({ className, height = 40 }: IccsLogoProps) {
  const [index, setIndex] = useState(0);
  const [showTextFallback, setShowTextFallback] = useState(false);

  if (showTextFallback) {
    return (
      <span
        className={cn(
          "inline-flex items-center rounded bg-black px-3 py-1 text-sm font-bold text-[#6b7c3f]",
          className
        )}
      >
        ICCS
      </span>
    );
  }

  const width = Math.round(height * 5);

  return (
    <Image
      src={ICCS_SOURCES[index]}
      alt="International Center for Cultural Studies (ICCS Global)"
      width={width}
      height={height}
      className={cn("w-auto", className)}
      style={{ height }}
      onError={() => {
        if (index < ICCS_SOURCES.length - 1) {
          setIndex(index + 1);
        } else {
          setShowTextFallback(true);
        }
      }}
    />
  );
}
