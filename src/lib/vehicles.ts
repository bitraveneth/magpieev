import { brands } from "@/data/brands";
import { vehicles } from "@/data/vehicles";
import { HOME_BRAND_SLUGS, isActiveBrand } from "@/lib/brand-logos";
import { BUDGET_FILTERS, RANGE_FILTERS } from "@/lib/filter-config";
import type {
  BodyType,
  Availability,
  Drivetrain,
  Vehicle,
} from "@/types/vehicle";

export function getAllVehicles(): Vehicle[] {
  return vehicles;
}

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return vehicles.find((v) => v.slug === slug);
}

export function getFeaturedVehicles(): Vehicle[] {
  return vehicles.filter((v) => v.featured);
}

export function getVehiclesByBrand(brandSlug: string): Vehicle[] {
  return vehicles.filter((v) => v.brandSlug === brandSlug);
}

export function getBrandBySlug(slug: string) {
  return brands.find((b) => b.slug === slug);
}

export function getAllBrands() {
  return brands.filter(
    (b) => isActiveBrand(b.slug) && vehicles.some((v) => v.brandSlug === b.slug)
  );
}

export function getHomeBrands() {
  return HOME_BRAND_SLUGS.map((slug) => brands.find((b) => b.slug === slug)).filter(
    (b): b is (typeof brands)[number] => b != null
  );
}

export function getAllVehicleSlugs(): string[] {
  return vehicles.map((v) => v.slug);
}

export function getAllBrandSlugs(): string[] {
  return brands.map((b) => b.slug);
}

export type VehicleFilters = {
  search?: string;
  brandSlug?: string;
  modelSlug?: string;
  bodyType?: BodyType;
  availability?: Availability;
  budget?: string;
  range?: string;
  seats?: number;
  drivetrain?: Drivetrain;
  inStockOnly?: boolean;
  featuredOnly?: boolean;
};

export function filterVehicles(
  list: Vehicle[],
  filters: VehicleFilters
): Vehicle[] {
  return list.filter((v) => {
    if (filters.brandSlug && v.brandSlug !== filters.brandSlug) return false;
    if (filters.modelSlug && v.slug !== filters.modelSlug) return false;
    if (filters.bodyType && v.specs.bodyType !== filters.bodyType) return false;
    if (filters.availability && v.availability !== filters.availability)
      return false;
    if (filters.inStockOnly && v.availability !== "in_stock") return false;
    if (filters.featuredOnly && !v.featured) return false;
    if (filters.drivetrain && v.specs.drivetrain !== filters.drivetrain)
      return false;
    if (filters.seats && v.specs.seats !== filters.seats) return false;

    if (filters.budget) {
      const band = BUDGET_FILTERS.find((b) => b.id === filters.budget);
      if (band) {
        const amount =
          v.price.currency === "USD"
            ? v.price.amount
            : v.price.currency === "CNY"
              ? v.price.amount / 7.25
              : v.price.amount;
        if (amount < band.min || amount >= band.max) return false;
      }
    }

    if (filters.range) {
      const band = RANGE_FILTERS.find((r) => r.id === filters.range);
      if (band) {
        const km = v.specs.rangeKm;
        if (km < band.min || km >= band.max) return false;
      }
    }

    if (filters.search) {
      const q = filters.search.toLowerCase();
      const name = v.name.en?.toLowerCase() ?? "";
      const brand = v.brandSlug.toLowerCase();
      if (!name.includes(q) && !brand.includes(q)) return false;
    }
    return true;
  });
}

export function parseVehicleSearchParams(
  sp: Record<string, string | string[] | undefined>
): VehicleFilters {
  const str = (key: string) => {
    const v = sp[key];
    return typeof v === "string" ? v : undefined;
  };

  const seatsRaw = str("seats");
  const seats = seatsRaw ? Number(seatsRaw) : undefined;

  return {
    search: str("search"),
    brandSlug: str("brand"),
    modelSlug: str("model"),
    bodyType: str("body") as BodyType | undefined,
    availability: str("availability") as Availability | undefined,
    budget: str("budget"),
    range: str("range"),
    seats: seats && !Number.isNaN(seats) ? seats : undefined,
    drivetrain: str("drivetrain") as Drivetrain | undefined,
    inStockOnly: str("inStock") === "1",
    featuredOnly: str("featured") === "1",
  };
}

export function getVehicleCountByBrand(brandSlug: string): number {
  return vehicles.filter((v) => v.brandSlug === brandSlug).length;
}
