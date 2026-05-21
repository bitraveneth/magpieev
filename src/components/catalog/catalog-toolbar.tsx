"use client";

import { CatalogHighlightChips } from "@/components/catalog/catalog-highlight-chips";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import { SlidersHorizontal } from "lucide-react";

export function CatalogToolbar({
  count,
  onToggleFilters,
  filtersOpen,
}: {
  count: number;
  onToggleFilters?: () => void;
  filtersOpen?: boolean;
}) {
  const t = useTranslations("vehicles");

  return (
    <div className="catalog-toolbar space-y-4 sm:space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted">
          {t("resultsCount", { count })}
        </p>
        {onToggleFilters ? (
          <button
            type="button"
            onClick={onToggleFilters}
            className={cn(
              "inline-flex items-center gap-2 text-sm font-semibold text-brand-navy lg:hidden",
              filtersOpen && "text-accent"
            )}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {filtersOpen ? t("hideFilters") : t("showFilters")}
          </button>
        ) : null}
      </div>
      <CatalogHighlightChips />
    </div>
  );
}
