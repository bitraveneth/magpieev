import { routing } from "@/i18n/routing";

/** True for `/` and locale home routes such as `/en`. */
export function isHomePathname(pathname: string) {
  if (pathname === "/") return true;
  const segment = pathname.split("/").filter(Boolean);
  return (
    segment.length === 1 &&
    routing.locales.includes(segment[0] as (typeof routing.locales)[number])
  );
}
