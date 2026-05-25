import { cn } from "@/lib/cn";
import type { LucideIcon } from "lucide-react";

export function HomeSectionHeading({
  icon: Icon,
  title,
  subtitle,
  align = "center",
  iconTone = "accent",
  className,
}: {
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  /** soft = white box + purple icon; accent = purple box + white icon */
  iconTone?: "soft" | "accent";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <header
      className={cn(
        "flex flex-col",
        centered ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {Icon ? (
        <div className="inline-flex items-center gap-3.5 sm:gap-4">
          <span
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12",
              iconTone === "accent"
                ? "bg-accent text-accent-foreground shadow-[0_6px_20px_rgba(99,91,255,0.32)]"
                : "border border-border bg-surface text-accent shadow-[0_2px_12px_rgba(10,37,64,0.06)]"
            )}
            aria-hidden
          >
            <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />
          </span>
          <h2 className="text-brand-navy">
            {title}
          </h2>
        </div>
      ) : (
        <h2 className="text-brand-navy">
          {title}
        </h2>
      )}
      {subtitle ? (
        <p
          className={cn(
            "mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-muted sm:mt-4 sm:text-base",
            centered && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
