import type { Vehicle } from "@/types/vehicle";

export type VehicleCatalogPricing = {
  amount: number;
  currency: string;
  /** Higher list / guide price shown struck-through when available */
  compareAt: number | null;
};

function parseNumber(raw: string): number {
  return parseFloat(raw.replace(/,/g, ""));
}

/** Derive list vs sale pricing for catalog cards from price list notes. */
export function getVehicleCatalogPricing(vehicle: Vehicle): VehicleCatalogPricing {
  const { amount, currency, displayNote } = vehicle.price;

  const listUsdMatch = displayNote?.match(/List USD \$([\d,]+(?:\.\d+)?)/i);
  if (listUsdMatch) {
    const list = parseNumber(listUsdMatch[1]);
    if (list > amount) {
      return { amount, currency, compareAt: Math.round(list) };
    }
  }

  const guideMatch = displayNote?.match(/Guide\s¥([\d,]+)/i);
  const fcaMatch = displayNote?.match(/FCA from\s¥([\d,]+)/i);
  if (guideMatch && fcaMatch) {
    const guide = parseNumber(guideMatch[1]);
    const fca = parseNumber(fcaMatch[1]);
    if (guide > fca && fca > 0) {
      const compareAt = Math.round(amount * (guide / fca));
      if (compareAt > amount) {
        return { amount, currency, compareAt };
      }
    }
  }

  return { amount, currency, compareAt: null };
}
