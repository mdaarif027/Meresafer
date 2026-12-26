import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "dark", className }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={cn("flex items-center gap-3 select-none", className)}>
      <div
        className={cn(
          "relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border bg-white transition-colors",
          isLight ? "border-gold/70" : "border-forest/20"
        )}
      >
        <Image
          src="/images/meresafar-logo.png"
          alt="MereSafar Logo"
          fill
          sizes="40px"
          className="object-contain p-0.5 transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-xl font-semibold tracking-wide",
            isLight ? "text-ivory" : "text-forest"
          )}
        >
          Mere<span className="text-gold italic font-normal">Safar</span>
        </span>
        <span
          className={cn(
            "mt-1 text-[9px] font-medium uppercase tracking-[0.26em]",
            isLight ? "text-ivory/65" : "text-muted"
          )}
        >
          Curated Journeys
        </span>
      </div>
    </div>
  );
}
