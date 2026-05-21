import type { LocalizedString } from "@/types/vehicle";

export function getLocalized(
  field: LocalizedString,
  locale: string
): string {
  return field[locale] ?? field.en ?? Object.values(field)[0] ?? "";
}

/** Catalog prices are stored in USD; multi-currency can be added later via rates or API. */
export function formatPrice(amount: number, currency = "USD"): string {
  const code = currency === "CNY" ? "CNY" : "USD";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: code,
    maximumFractionDigits: 0,
  }).format(amount);
}
