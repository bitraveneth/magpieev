import { getVehicleEngagement } from "@/lib/home-vehicle-stats";
import { getAllVehicles } from "@/lib/vehicles";
import type { Vehicle } from "@/types/vehicle";

export type VehicleHighlightTagId =
  | "sold_out"
  | "pre_order"
  | "magpie_pick"
  | "hot_selling"
  | "high_efficiency"
  | "long_range"
  | "available_now";

export type VehicleHighlightTag = {
  id: VehicleHighlightTagId;
  className: string;
};

function topTierThreshold(values: number[], ratio = 0.88): number {
  if (values.length === 0) return Infinity;
  return Math.max(...values) * ratio;
}

/** One eye-catching badge per card — derived from specs and engagement. */
export function getVehicleHighlightTag(vehicle: Vehicle): VehicleHighlightTag {
  if (vehicle.availability === "sold_out") {
    return { id: "sold_out", className: "bg-zinc-700/90 text-white" };
  }

  if (vehicle.availability === "pre_order") {
    return { id: "pre_order", className: "bg-accent/95 text-white" };
  }

  const catalog = getAllVehicles();
  const inquiries = getVehicleEngagement(vehicle.slug).inquiries;
  const hotThreshold = topTierThreshold(
    catalog.map((v) => getVehicleEngagement(v.slug).inquiries),
    0.85
  );

  const efficiency = vehicle.specs.rangeKm / vehicle.specs.batteryKwh;
  const efficiencyThreshold = topTierThreshold(
    catalog.map((v) => v.specs.rangeKm / v.specs.batteryKwh),
    0.92
  );

  const rangeThreshold = topTierThreshold(
    catalog.map((v) => v.specs.rangeKm),
    0.9
  );

  if (vehicle.featured) {
    return {
      id: "magpie_pick",
      className:
        "bg-gradient-to-r from-accent to-violet-700 text-white shadow-[0_4px_14px_rgba(99,91,255,0.35)]",
    };
  }

  if (inquiries >= hotThreshold) {
    return {
      id: "hot_selling",
      className:
        "bg-gradient-to-r from-accent to-rose-600 text-white shadow-[0_4px_14px_rgba(225,29,72,0.28)]",
    };
  }

  if (efficiency >= efficiencyThreshold) {
    return {
      id: "high_efficiency",
      className:
        "bg-brand-navy/90 text-white shadow-[0_4px_14px_rgba(10,37,64,0.25)]",
    };
  }

  if (vehicle.specs.rangeKm >= rangeThreshold) {
    return {
      id: "long_range",
      className:
        "bg-gradient-to-r from-brand-navy to-accent text-white shadow-[0_4px_14px_rgba(99,91,255,0.28)]",
    };
  }

  return {
    id: "available_now",
    className: "bg-accent/95 text-white shadow-[0_4px_14px_rgba(99,91,255,0.25)]",
  };
}
