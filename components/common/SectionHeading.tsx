import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em]",
            isDark ? "text-gold-light" : "text-gold-dark"
          )}
        >
          <span className="h-px w-8 bg-gold" />
          <span>{eyebrow}</span>
          {align === "center" && <span className="h-px w-8 bg-gold" />}
        </div>
      )}
      <h2
        className={cn(
          "font-serif text-3xl font-medium leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl text-balance",
          isDark ? "text-ivory" : "text-forest",
          titleClassName
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-sm leading-relaxed sm:text-base",
            isDark ? "text-ivory/75" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
