import type { Vehicle } from "@/types/vehicle";

function slugChecksum(slug: string): string {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 31 + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(h % 10000).toString().padStart(4, "0");
}

/** Customer-facing Magpie catalog reference (not internal Excel filenames) */
export function getVehicleCatalogId(vehicle: Vehicle): string {
  if (vehicle.vin?.trim()) {
    return vehicle.vin.trim().toUpperCase();
  }

  const brandCode = vehicle.brandSlug
    .split("-")
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase()
    .padEnd(3, "X")
    .slice(0, 4);

  const trimToken = (vehicle.modelCode ?? "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toUpperCase()
    .slice(0, 10);

  const slugToken = vehicle.slug
    .replace(`${vehicle.brandSlug}-`, "")
    .split("-")
    .filter((part) => part.length > 2 && !/^\d+$/.test(part))
    .slice(0, 2)
    .map((part) => part.slice(0, 6).toUpperCase())
    .join("");

  const modelToken = (trimToken || slugToken || "EV").slice(0, 12);
  return `MGV-${brandCode}-${modelToken}-${slugChecksum(vehicle.slug)}`;
}

export type ListingMetaItem = {
  label: string;
  value: string;
  mono?: boolean;
};

export function getVehicleListingMeta(
  vehicle: Vehicle,
  labels: {
    catalogId: string;
    modelCode: string;
    series: string;
    vin: string;
  }
): ListingMetaItem[] {
  const items: ListingMetaItem[] = [
    { label: labels.catalogId, value: getVehicleCatalogId(vehicle), mono: true },
  ];

  if (vehicle.modelCode) {
    items.push({ label: labels.modelCode, value: vehicle.modelCode });
  }
  if (vehicle.series) {
    items.push({ label: labels.series, value: vehicle.series });
  }
  if (vehicle.vin?.trim() && !vehicle.vin.startsWith("MGV-")) {
    items.push({ label: labels.vin, value: vehicle.vin, mono: true });
  }

  return items;
}
