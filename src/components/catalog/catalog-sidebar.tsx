"use client";

import { FilterAccordion } from "@/components/catalog/filter-accordion";
import { FilterRadio } from "@/components/catalog/filter-option";
import { Input } from "@/components/ui/input";
import { usePathname, useRouter } from "@/i18n/navigation";
import { BUDGET_FILTERS, RANGE_FILTERS } from "@/lib/filter-config";
import type { BodyType, Availability, Drivetrain } from "@/types/vehicle";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/cn";
import { useCallback, useMemo, useTransition } from "react";

export type CatalogBrandOption = { slug: string; name: string };
export type CatalogModelOption = {
  slug: string;
  brandSlug: string;
  name: string;
};

export function CatalogSidebar({
  brands,
  models,
  mobile = false,
}: {
  brands: CatalogBrandOption[];
  models: CatalogModelOption[];
  mobile?: boolean;
}) {
  const t = useTranslations("vehicles");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const brand = searchParams.get("brand") ?? "";
  const modelDisabled = !brand;

  const modelsForBrand = useMemo(
    () => (brand ? models.filter((m) => m.brandSlug === brand) : []),
    [brand, models]
  );

  const update = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === "") params.delete(key);
        else params.set(key, value);
      }
      if ("brand" in updates && updates.brand !== brand) {
        params.delete("model");
      }
      startTransition(() => {
        const q = params.toString();
        router.replace(q ? `${pathname}?${q}` : pathname);
      });
    },
    [brand, pathname, router, searchParams]
  );

  const setParam = (key: string, value: string) => {
    const current = searchParams.get(key) ?? "";
    update({ [key]: current === value ? null : value });
  };

  const clearAll = () => {
    startTransition(() => router.replace(pathname));
  };

  const activeCount = Array.from(searchParams.keys()).filter(
    (k) => searchParams.get(k)
  ).length;

  return (
    <div
      className={cn(
        "catalog-sidebar flex flex-col",
        mobile ? "max-h-[70vh] overflow-y-auto px-5 py-6" : "h-full min-h-0",
        isPending && "pointer-events-none opacity-70"
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center justify-between",
          mobile ? "mb-4" : "border-b border-border px-6 py-5"
        )}
      >
        <h2 className="font-display text-sm font-bold text-brand-navy">
          {t("filtersTitle")}
        </h2>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-semibold text-accent hover:underline"
          >
            {t("clearFilters")}
          </button>
        )}
      </div>

      <div
        className={cn(
          "catalog-sidebar__scroll min-h-0 flex-1 overflow-y-auto overscroll-contain",
          mobile ? "" : "px-6 pb-8"
        )}
      >
        <div className={cn("py-4", !mobile && "border-b border-border")}>
          <Input
            placeholder={t("searchPlaceholder")}
            defaultValue={searchParams.get("search") ?? ""}
            onChange={(e) => update({ search: e.target.value || null })}
            className="h-10 bg-background text-sm"
          />
        </div>

        <div
          className={cn(
            "flex items-center justify-between py-4",
            !mobile && "border-b border-border"
          )}
        >
          <span className="text-sm font-medium text-brand-navy">
            {t("filterInStockOnly")}
          </span>
          <input
            type="checkbox"
            checked={searchParams.get("inStock") === "1"}
            onChange={(e) =>
              update({ inStock: e.target.checked ? "1" : null })
            }
            className="h-4 w-4 rounded border-border text-accent focus:ring-accent/40"
          />
        </div>

        <FilterAccordion title={t("filterBrand")} defaultOpen>
          <FilterRadio
            name="brand"
            label={t("all")}
            checked={!brand}
            onChange={() => update({ brand: null, model: null })}
          />
          {brands.map((b) => (
            <FilterRadio
              key={b.slug}
              name="brand"
              label={b.name}
              checked={brand === b.slug}
              onChange={() => update({ brand: b.slug, model: null })}
            />
          ))}
        </FilterAccordion>

        <FilterAccordion title={t("filterModel")} disabled={modelDisabled}>
          {modelsForBrand.map((m) => (
            <FilterRadio
              key={m.slug}
              name="model"
              label={m.name}
              checked={searchParams.get("model") === m.slug}
              onChange={() => setParam("model", m.slug)}
            />
          ))}
        </FilterAccordion>

        <FilterAccordion title={t("filterBudget")}>
          <FilterRadio
            name="budget"
            label={t("all")}
            checked={!searchParams.get("budget")}
            onChange={() => update({ budget: null })}
          />
          {BUDGET_FILTERS.map((b) => (
            <FilterRadio
              key={b.id}
              name="budget"
              label={t(`budget_${b.id}`)}
              checked={searchParams.get("budget") === b.id}
              onChange={() => setParam("budget", b.id)}
            />
          ))}
        </FilterAccordion>

        <FilterAccordion title={t("filterBody")}>
          <FilterRadio
            name="body"
            label={t("all")}
            checked={!searchParams.get("body")}
            onChange={() => update({ body: null })}
          />
          {(["sedan", "suv", "hatchback", "coupe", "pickup"] as BodyType[]).map(
            (body) => (
              <FilterRadio
                key={body}
                name="body"
                label={t(`body_${body}`)}
                checked={searchParams.get("body") === body}
                onChange={() => setParam("body", body)}
              />
            )
          )}
        </FilterAccordion>

        <FilterAccordion title={t("filterAvailability")}>
          <FilterRadio
            name="availability"
            label={t("all")}
            checked={!searchParams.get("availability")}
            onChange={() => update({ availability: null })}
          />
          {(["in_stock", "pre_order", "sold_out"] as Availability[]).map(
            (a) => (
              <FilterRadio
                key={a}
                name="availability"
                label={t(`availability_${a}`)}
                checked={searchParams.get("availability") === a}
                onChange={() => setParam("availability", a)}
              />
            )
          )}
        </FilterAccordion>

        <FilterAccordion title={t("filterRange")}>
          <FilterRadio
            name="range"
            label={t("all")}
            checked={!searchParams.get("range")}
            onChange={() => update({ range: null })}
          />
          {RANGE_FILTERS.map((r) => (
            <FilterRadio
              key={r.id}
              name="range"
              label={t(`range_${r.id}`)}
              checked={searchParams.get("range") === r.id}
              onChange={() => setParam("range", r.id)}
            />
          ))}
        </FilterAccordion>

        <FilterAccordion title={t("filterDrivetrain")}>
          <FilterRadio
            name="drivetrain"
            label={t("all")}
            checked={!searchParams.get("drivetrain")}
            onChange={() => update({ drivetrain: null })}
          />
          {(["awd", "rwd", "fwd"] as Drivetrain[]).map((d) => (
            <FilterRadio
              key={d}
              name="drivetrain"
              label={t(`drivetrain_${d}`)}
              checked={searchParams.get("drivetrain") === d}
              onChange={() => setParam("drivetrain", d)}
            />
          ))}
        </FilterAccordion>

        <FilterAccordion title={t("filterSeats")} defaultOpen={false}>
          <FilterRadio
            name="seats"
            label={t("all")}
            checked={!searchParams.get("seats")}
            onChange={() => update({ seats: null })}
          />
          {[5].map((n) => (
            <FilterRadio
              key={n}
              name="seats"
              label={String(n)}
              checked={searchParams.get("seats") === String(n)}
              onChange={() => setParam("seats", String(n))}
            />
          ))}
        </FilterAccordion>

        <p className="py-5 text-xs leading-relaxed text-muted">
          {t("filterFuelNote")}
        </p>
      </div>
    </div>
  );
}
