/** Normalize ISO 3166-1 alpha-2 country codes for flag-icons (lowercase). */
export function normalizeCountryCode(iso2: string): string | null {
  const code = iso2.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return null;
  return code.toLowerCase();
}

/** CSS classes for flag-icons — works on Windows (emoji flags often do not). */
export function countryFlagIconClass(iso2: string): string | null {
  const code = normalizeCountryCode(iso2);
  if (!code) return null;
  return `fi fi-${code} fis`;
}
