import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { ArrowRight } from "lucide-react";

export function HomeSectionHead({
  title,
  subtitle,
  eyebrow,
  ctaHref,
  ctaLabel,
  ctaVariant = "primary",
  className,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  ctaHref?: string;
  ctaLabel?: string;
  ctaVariant?: "primary" | "outline";
  className?: string;
}) {
  return (
    <header
      className={cn(
        "home-section-head flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="home-section-head__copy min-w-0">
        {eyebrow ? <p className="home-section-head__eyebrow">{eyebrow}</p> : null}
        <h2 className="home-section-head__title">{title}</h2>
        {subtitle ? <p className="home-section-head__subtitle">{subtitle}</p> : null}
      </div>
      {ctaHref && ctaLabel ? (
        <ButtonLink
          href={ctaHref}
          variant={ctaVariant}
          size="sm"
          className="home-section-head__cta shrink-0 gap-2"
        >
          {ctaLabel}
          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
        </ButtonLink>
      ) : null}
    </header>
  );
}
