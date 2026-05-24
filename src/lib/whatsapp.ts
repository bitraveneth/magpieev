/** Strip non-digits except leading + for E.164 wa.me links */
export function normalizeWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits;
}

export function buildWhatsAppUrl(
  phone: string,
  message?: string
): string {
  const number = normalizeWhatsAppNumber(phone);
  const base = `https://wa.me/${number}`;
  if (!message?.trim()) return base;
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export function buildVehicleWhatsAppMessage(
  brandName: string,
  vehicleName: string,
  year: number,
  template?: string,
  listingRef?: string
): string {
  const body = template
    ? template
        .replace("{brand}", brandName)
        .replace("{model}", vehicleName)
        .replace("{year}", String(year))
    : `Hi Magpie EV, I'm interested in the ${brandName} ${vehicleName} (${year}).`;

  if (!listingRef?.trim()) return body;
  return `${body}\n\nListing: ${listingRef.trim()}`;
}
