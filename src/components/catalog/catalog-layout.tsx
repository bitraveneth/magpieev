"use client";

import {
  CatalogSidebar,
  type CatalogBrandOption,
  type CatalogModelOption,
} from "@/components/catalog/catalog-sidebar";
import { CatalogToolbar } from "@/components/catalog/catalog-toolbar";
import { useState } from "react";

export function CatalogLayout({
  brands,
  models,
  count,
  children,
}: {
  brands: CatalogBrandOption[];
  models: CatalogModelOption[];
  count: number;
  children: React.ReactNode;
}) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  return (
    <div className="catalog-layout flex w-full flex-col gap-0 lg:flex-row lg:items-start">
      <div
        className={
          mobileFiltersOpen
            ? "block border-b border-border bg-surface px-2 py-2 lg:hidden"
            : "hidden"
        }
      >
        <CatalogSidebar brands={brands} models={models} mobile />
      </div>

      <aside className="catalog-layout__sidebar hidden w-[16.5rem] shrink-0 border-r border-border bg-surface lg:sticky lg:top-[var(--catalog-sticky-top)] lg:block lg:max-h-[calc(100vh-var(--catalog-sticky-top))] xl:w-[17.5rem]">
        <CatalogSidebar brands={brands} models={models} />
      </aside>

      <div className="catalog-layout__main min-w-0 flex-1">
        <div className="catalog-layout__toolbar sticky top-[var(--catalog-sticky-top)] z-20 border-b border-border/60 bg-background/95 px-5 py-5 backdrop-blur-md sm:px-8 sm:py-6 lg:px-10 xl:px-12">
          <CatalogToolbar
            count={count}
            onToggleFilters={() => setMobileFiltersOpen((o) => !o)}
            filtersOpen={mobileFiltersOpen}
          />
        </div>
        <div className="px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 xl:px-12">
          {children}
        </div>
      </div>
    </div>
  );
}
