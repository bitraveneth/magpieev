"use client";

import { cn } from "@/lib/cn";
import {
  CATALOG_HIGHLIGHT_OPTIONS,
  getCatalogHighlight,
  highlightToParams,
  type CatalogHighlightId,
} from "@/lib/catalog-highlight";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

const HIGHLIGHT_LABEL_KEYS: Record<
  CatalogHighlightId,
  | "highlightAll"
  | "highlightPicks"
  | "highlightViews"
  | "highlightInquiries"
  | "highlightBestseller"
> = {
  all: "highlightAll",
  picks: "highlightPicks",
  views: "highlightViews",
  inquiries: "highlightInquiries",
  bestseller: "highlightBestseller",
};

export function CatalogHighlightChips({ className }: { className?: string }) {
  const t = useTranslations("vehicles");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const active = getCatalogHighlight(
    Object.fromEntries(searchParams.entries())
  );

  const setHighlight = useCallback(
    (id: CatalogHighlightId) => {
      const params = new URLSearchParams(searchParams.toString());
      const next = highlightToParams(id);
      params.delete("featured");
      params.delete("sort");
      for (const [key, value] of Object.entries(next)) {
        if (value) params.set(key, value);
      }
      startTransition(() => {
        const q = params.toString();
        router.replace(q ? `${pathname}?${q}` : pathname);
      });
    },
    [pathname, router, searchParams]
  );

  return (
    <div
      className={cn(
        "-mx-1 flex gap-2.5 overflow-x-auto pb-1 scrollbar-none sm:flex-wrap sm:gap-3 sm:overflow-visible",
        isPending && "pointer-events-none opacity-70",
        className
      )}
      role="group"
      aria-label={t("filterHighlight")}
    >
      {CATALOG_HIGHLIGHT_OPTIONS.map((id) => {
        const selected = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setHighlight(id)}
            className={cn(
              "shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors sm:shrink",
              selected
                ? "bg-accent text-white"
                : "bg-background text-brand-navy ring-1 ring-border hover:ring-accent/40"
            )}
          >
            {t(HIGHLIGHT_LABEL_KEYS[id])}
          </button>
        );
      })}
    </div>
  );
}
