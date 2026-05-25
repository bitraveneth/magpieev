import { brands } from "@/data/brands";
import { vehicles } from "@/data/vehicles";
import { getLocalized } from "@/lib/content";

export type SearchSuggestion = {
  label: string;
  sub: string;
  href: string;
  type: "vehicle" | "brand";
};

export function buildSearchIndex(locale: string): SearchSuggestion[] {
  const items: SearchSuggestion[] = [];

  for (const b of brands) {
    if (!vehicles.some((v) => v.brandSlug === b.slug)) continue;
    items.push({
      label: getLocalized(b.name, locale),
      sub: `${vehicles.filter((v) => v.brandSlug === b.slug).length} models`,
      href: `/brands/${b.slug}`,
      type: "brand",
    });
  }

  for (const v of vehicles) {
    const brand = brands.find((b) => b.slug === v.brandSlug);
    const brandName = brand ? getLocalized(brand.name, locale) : v.brandSlug;
    items.push({
      label: getLocalized(v.name, locale),
      sub: brandName,
      href: `/vehicles/${v.slug}`,
      type: "vehicle",
    });
  }

  return items;
}
