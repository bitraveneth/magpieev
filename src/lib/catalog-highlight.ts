import { getVehicleEngagement } from "@/lib/home-vehicle-stats";
import {
  filterVehicles,
  getAllVehicles,
  type VehicleFilters,
} from "@/lib/vehicles";
import type { Vehicle } from "@/types/vehicle";

/** Catalog sidebar + home “view all” highlight modes */
export type CatalogHighlightId =
  | "all"
  | "picks"
  | "views"
  | "inquiries"
  | "bestseller";

export type VehicleCatalogSort = "views" | "inquiries" | "bestseller";

export const CATALOG_HIGHLIGHT_OPTIONS: CatalogHighlightId[] = [
  "all",
  "picks",
  "views",
  "inquiries",
  "bestseller",
];

function readParam(
  sp: Record<string, string | string[] | undefined>,
  key: string
): string | undefined {
  const v = sp[key];
  return typeof v === "string" ? v : undefined;
}

export function getCatalogHighlight(
  sp: Record<string, string | string[] | undefined>
): CatalogHighlightId {
  if (readParam(sp, "featured") === "1") return "picks";
  const sort = readParam(sp, "sort");
  if (sort === "views" || sort === "inquiries" || sort === "bestseller") {
    return sort;
  }
  return "all";
}

export function parseVehicleSort(
  sp: Record<string, string | string[] | undefined>
): VehicleCatalogSort | null {
  const sort = readParam(sp, "sort");
  if (sort === "views" || sort === "inquiries" || sort === "bestseller") {
    return sort;
  }
  return null;
}

export function highlightToParams(
  id: CatalogHighlightId
): Record<string, string | null> {
  return {
    featured: id === "picks" ? "1" : null,
    sort:
      id === "views" || id === "inquiries" || id === "bestseller" ? id : null,
  };
}

export function sortVehiclesByEngagement(
  list: Vehicle[],
  sort: VehicleCatalogSort
): Vehicle[] {
  return [...list].sort((a, b) => {
    const ea = getVehicleEngagement(a.slug);
    const eb = getVehicleEngagement(b.slug);
    if (sort === "views") return eb.views - ea.views;
    if (sort === "inquiries") return eb.inquiries - ea.inquiries;
    const scoreA = ea.inquiries * 3 + ea.views;
    const scoreB = eb.inquiries * 3 + eb.views;
    return scoreB - scoreA;
  });
}

export function getCatalogVehicles(
  filters: VehicleFilters,
  sort?: VehicleCatalogSort | null
): Vehicle[] {
  let list = filterVehicles(getAllVehicles(), filters);
  if (filters.featuredOnly) {
    return list;
  }
  if (sort) {
    list = sortVehiclesByEngagement(list, sort);
  }
  return list;
}

export function getHighlightSubtitleKey(
  highlight: CatalogHighlightId
): "subtitle" | "highlightPicksSubtitle" | "highlightViewsSubtitle" | "highlightInquiriesSubtitle" | "highlightBestsellerSubtitle" {
  switch (highlight) {
    case "picks":
      return "highlightPicksSubtitle";
    case "views":
      return "highlightViewsSubtitle";
    case "inquiries":
      return "highlightInquiriesSubtitle";
    case "bestseller":
      return "highlightBestsellerSubtitle";
    default:
      return "subtitle";
  }
}
