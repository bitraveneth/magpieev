"use client";

import { HeroSearchTypewriter } from "@/components/hero-search-typewriter";
import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { SearchSuggestion } from "@/lib/search-index";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useRef, useState } from "react";

function HeroSearchField({
  query,
  onQueryChange,
  onFocus,
  onBlur,
  inputClassName,
  typewriterClassName,
  typewriterPhrases,
  ariaLabel,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  inputClassName: string;
  typewriterClassName?: string;
  typewriterPhrases: string[];
  ariaLabel: string;
}) {
  const [focused, setFocused] = useState(false);
  const showTypewriter = !query && !focused;

  return (
    <div className="relative flex min-w-0 flex-1 items-center overflow-hidden">
      <HeroSearchTypewriter
        phrases={typewriterPhrases}
        active={showTypewriter}
        className={typewriterClassName}
      />
      <input
        type="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        onFocus={() => {
          setFocused(true);
          onFocus();
        }}
        onBlur={() => {
          setFocused(false);
          onBlur();
        }}
        placeholder=""
        aria-label={ariaLabel}
        className={cn("relative z-10 w-full bg-transparent focus:outline-none", inputClassName)}
      />
    </div>
  );
}

export type HeroSearchItem = {
  label: string;
  href: string;
};

function filterSuggestions(index: SearchSuggestion[], query: string, limit = 6): SearchSuggestion[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const results: SearchSuggestion[] = [];
  const brandMatches: SearchSuggestion[] = [];
  const vehicleMatches: SearchSuggestion[] = [];

  for (const item of index) {
    const labelLower = item.label.toLowerCase();
    const subLower = item.sub.toLowerCase();
    if (labelLower.includes(q) || subLower.includes(q)) {
      if (item.type === "brand") brandMatches.push(item);
      else vehicleMatches.push(item);
    }
  }

  results.push(...brandMatches.slice(0, 2));
  results.push(...vehicleMatches.slice(0, limit - results.length));
  return results.slice(0, limit);
}

export function HeroSearch({
  popularSearches,
  searchIndex = [],
  variant = "dark",
  compact = false,
  minimal = false,
}: {
  popularSearches: HeroSearchItem[];
  searchIndex?: SearchSuggestion[];
  popularMakes?: never;
  variant?: "light" | "dark" | "hero";
  compact?: boolean;
  minimal?: boolean;
}) {
  const t = useTranslations("home");
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const hero = variant === "hero";
  const light = variant === "light";
  const onWhite = hero || light;

  const typewriterPhrases = useMemo(
    () => [
      t("heroSearchTypewriter1"),
      t("heroSearchTypewriter2"),
      t("heroSearchTypewriter3"),
      t("heroSearchTypewriter4"),
    ],
    [t]
  );

  const suggestions = useMemo(
    () => filterSuggestions(searchIndex, query),
    [searchIndex, query]
  );

  const showSuggestions = query.trim().length > 0 && suggestions.length > 0;
  const showPopular = !query.trim() && open && popularSearches.length > 0;

  const submit = () => {
    const q = query.trim();
    if (suggestions.length === 1) {
      router.push(suggestions[0].href);
    } else {
      router.push(q ? `/vehicles?search=${encodeURIComponent(q)}` : "/vehicles");
    }
    setOpen(false);
  };

  const dropdownContent = showSuggestions ? (
    <>
      <p className="relative z-10 px-4 pt-3 text-[0.65rem] font-semibold uppercase tracking-wider text-brand-navy/60">
        {t("heroPopularSearches")}
      </p>
      <ul className="relative z-10 p-1.5">
        {suggestions.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors duration-200 hover:bg-accent/8"
              onMouseDown={(e) => e.preventDefault()}
            >
              <span className="font-medium text-brand-navy">{item.label}</span>
              <span className="ml-2 shrink-0 text-xs text-muted">
                {item.type === "brand" ? item.sub : item.sub}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  ) : showPopular ? (
    <>
      <p className="relative z-10 px-4 pt-3 text-[0.65rem] font-semibold uppercase tracking-wider text-brand-navy/60">
        {t("heroPopularSearches")}
      </p>
      <ul className="relative z-10 p-1.5">
        {popularSearches.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block rounded-lg px-3 py-2.5 text-sm text-brand-navy transition-colors duration-200 hover:text-accent"
              onMouseDown={(e) => e.preventDefault()}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  ) : null;

  if (minimal && hero) {
    return (
      <div ref={wrapRef} className="relative w-full">
        <div className="hero-glass-search relative overflow-hidden rounded-2xl p-5 sm:rounded-[1.125rem] sm:p-6">
          <span className="hero-glass-search-shine" aria-hidden />
          <h2 className="relative z-10 text-center text-base font-bold tracking-tight text-white sm:text-lg">
            {t("heroSearchTitle")}
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="relative z-10 mt-4 flex items-center gap-3"
          >
            <div className="flex min-w-0 flex-1 items-center overflow-hidden rounded-full border border-white/35 bg-white/95 shadow-[0_2px_12px_rgba(0,0,0,0.08)] backdrop-blur-sm">
              <HeroSearchField
                query={query}
                onQueryChange={(v) => { setQuery(v); setOpen(true); }}
                onFocus={() => setOpen(true)}
                onBlur={() => setTimeout(() => setOpen(false), 200)}
                typewriterPhrases={typewriterPhrases}
                ariaLabel={t("heroSearchPlaceholder")}
                typewriterClassName="text-[0.9375rem] sm:text-base"
                inputClassName="h-14 px-5 text-[0.9375rem] text-brand-navy sm:h-[3.75rem] sm:px-6 sm:text-base"
              />
            </div>
            <button
              type="submit"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-white shadow-[0_4px_16px_rgba(99,91,255,0.35)] transition-transform hover:scale-[1.04] active:scale-[0.98] sm:h-[3.75rem] sm:w-[3.75rem]"
              aria-label={t("heroSearchButton")}
            >
              <Search className="h-5 w-5 sm:h-[1.35rem] sm:w-[1.35rem]" strokeWidth={2.25} />
            </button>
          </form>
        </div>

        {(showSuggestions || showPopular) && (
          <div className="hero-glass-search absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
            <span className="hero-glass-search-shine" aria-hidden />
            {dropdownContent}
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={wrapRef} className="relative w-full">
      <div
        className={cn(
          "overflow-hidden rounded-2xl border shadow-[var(--shadow-hero-card)] sm:rounded-[1.25rem]",
          hero
            ? "border-white/20 bg-white text-brand-navy"
            : light
              ? "border-border bg-white text-brand-navy"
              : "border-white/10 bg-[var(--hero-search-bg)] text-white backdrop-blur-xl"
        )}
      >
        <div
          className={cn(
            compact ? "px-4 pt-3.5" : "px-5 pt-4",
            onWhite ? "border-b border-border/80" : "border-b border-white/10"
          )}
        >
          <p
            className={cn(
              "font-semibold",
              compact ? "text-xs" : "text-sm",
              onWhite
                ? "border-b-2 border-accent pb-2 text-brand-navy"
                : "border-b-2 border-white pb-2 text-white"
            )}
          >
            {t("heroSearchTitle")}
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className={cn("flex items-center gap-2.5", compact ? "p-3.5" : "p-4")}
        >
          <div
            className={cn(
              "relative flex min-w-0 flex-1 items-center overflow-hidden rounded-full",
              onWhite
                ? "border border-border bg-[var(--hero-input-bg)]"
                : "bg-white"
            )}
          >
            <HeroSearchField
              query={query}
              onQueryChange={(v) => { setQuery(v); setOpen(true); }}
              onFocus={() => setOpen(true)}
              onBlur={() => setTimeout(() => setOpen(false), 200)}
              typewriterPhrases={typewriterPhrases}
              ariaLabel={t("heroSearchPlaceholder")}
              typewriterClassName={compact ? "text-sm" : "text-sm sm:text-[0.9375rem]"}
              inputClassName={cn(
                "text-brand-navy",
                compact ? "h-11 px-4 text-sm" : "h-12 px-5 text-sm sm:h-[3.15rem]"
              )}
            />
          </div>
          <button
            type="submit"
            className={cn(
              "btn-brand-hover flex shrink-0 items-center justify-center rounded-full border border-transparent bg-accent text-white shadow-[0_4px_14px_rgba(99,91,255,0.45)] transition-all hover:scale-[1.03] active:scale-[0.98]",
              compact ? "h-11 w-11" : "h-12 w-12 sm:h-[3.15rem] sm:w-[3.15rem]"
            )}
            aria-label={t("heroSearchButton")}
          >
            <Search className="h-5 w-5" strokeWidth={2.5} />
          </button>
        </form>

        <p
          className={cn(
            "text-center",
            compact ? "px-4 pb-3.5 text-xs" : "px-5 pb-4 text-sm",
            onWhite ? "text-muted" : "text-white/75"
          )}
        >
          {t("heroSearchHint")}{" "}
          <button
            type="button"
            onClick={() => router.push("/vehicles")}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
              onWhite
                ? "border-accent/30 text-accent hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)] hover:text-white"
                : "border-white/40 text-white hover:bg-white/10"
            )}
          >
            {t("heroTabBrowse")}
          </button>
        </p>
      </div>

      {(showSuggestions || showPopular) && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-border bg-surface text-foreground shadow-[var(--shadow-md)]">
          {dropdownContent}
        </div>
      )}
    </div>
  );
}
