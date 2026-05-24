import {
  getCatalogVehicles,
  parseVehicleSort,
  sortVehiclesByEngagement,
  type VehicleCatalogSort,
} from "@/lib/catalog-highlight";
import { getFeaturedVehicles, getAllVehicles } from "@/lib/vehicles";
import type { Vehicle } from "@/types/vehicle";

export const HOME_VEHICLE_PREVIEW = 6;

export type HomeVehicleListKind = "featured" | "views" | "inquiries";

export { getCatalogVehicles, parseVehicleSort, sortVehiclesByEngagement };
export type { VehicleCatalogSort };

export function getHomeVehicleListHref(kind: HomeVehicleListKind): string {
  switch (kind) {
    case "featured":
      return "/vehicles?featured=1";
    case "views":
      return "/vehicles?sort=views";
    case "inquiries":
      return "/vehicles?sort=inquiries";
  }
}

export function getHomeVehicleListTotal(kind: HomeVehicleListKind): number {
  switch (kind) {
    case "featured":
      return getFeaturedVehicles().length;
    case "views":
    case "inquiries":
      return getAllVehicles().length;
  }
}

export function getHomeVehicleListPreview(kind: HomeVehicleListKind): Vehicle[] {
  switch (kind) {
    case "featured":
      return getFeaturedVehicles().slice(0, HOME_VEHICLE_PREVIEW);
    case "views":
      return sortVehiclesByEngagement(getAllVehicles(), "views").slice(
        0,
        HOME_VEHICLE_PREVIEW
      );
    case "inquiries":
      return sortVehiclesByEngagement(getAllVehicles(), "inquiries").slice(
        0,
        HOME_VEHICLE_PREVIEW
      );
  }
}
