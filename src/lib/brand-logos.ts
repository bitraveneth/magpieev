/** Brand logos under public/images/brands/ */
export const BRAND_LOGO_SRC: Record<string, string> = {
  byd: "/images/brands/byd.png",
  zeekr: "/images/brands/zeekr.png",
  "lynk-co": "/images/brands/lynk-and-co.webp",
  voyah: "/images/brands/voyah.svg",
  xpeng: "/images/brands/xpeng.svg",
};

/** Brands shown on the home page (order preserved) */
export const HOME_BRAND_SLUGS = [
  "byd",
  "zeekr",
  "lynk-co",
  "voyah",
  "xpeng",
] as const;

/** Brands Magpie currently sells */
export const ACTIVE_BRAND_SLUGS = [
  "byd",
  "zeekr",
  "lynk-co",
  "voyah",
  "xpeng",
] as const;

export function getBrandLogoSrc(slug: string): string | undefined {
  return BRAND_LOGO_SRC[slug];
}

export function isActiveBrand(slug: string): boolean {
  return (ACTIVE_BRAND_SLUGS as readonly string[]).includes(slug);
}

/** Per-brand sizing — wide wordmarks use width; taller marks use width so they read at similar visual weight. */
export function getBrandLogoClassName(
  slug: string,
  variant: "home" | "page" = "home"
): string {
  const page = variant === "page";

  switch (slug) {
    case "zeekr":
      return page
        ? "h-auto w-[10.5rem] max-w-full object-contain sm:w-[12rem]"
        : "h-auto w-[9.5rem] max-w-full object-contain sm:w-[10.5rem]";
    case "lynk-co":
      return page
        ? "h-auto w-[12rem] max-w-full object-contain sm:w-[13.5rem]"
        : "h-auto w-[10.5rem] max-w-full object-contain sm:w-[11.5rem]";
    case "voyah":
    case "xpeng":
      return page
        ? "h-auto w-[9.5rem] max-w-full object-contain sm:w-[10.5rem]"
        : "h-auto w-[8.5rem] max-w-full object-contain sm:w-[9.5rem]";
    default:
      return page
        ? "h-11 w-auto max-w-[10rem] object-contain sm:h-12 sm:max-w-[11rem]"
        : "h-9 w-auto max-w-[8.5rem] object-contain sm:h-10 sm:max-w-[9rem]";
  }
}
