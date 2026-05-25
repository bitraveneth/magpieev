/** Brand logos under public/images/brands/ */
export const BRAND_LOGO_SRC: Record<string, string> = {
  byd: "/images/brands/byd.png",
  zeekr: "/images/brands/zeekr.png",
  "lynk-co": "/images/brands/lynk-and-co.webp",
  toyota: "/images/brands/toyota.png",
  xiaomi: "/images/brands/xiaomi.png",
  changan: "/images/brands/changan.webp",
};

/** Brands Magpie currently sells (order on home page) */
export const ACTIVE_BRAND_SLUGS = ["byd", "zeekr", "lynk-co", "toyota", "xiaomi", "changan"] as const;

/** Alias — brands to show on the home page in this order */
export const HOME_BRAND_SLUGS = ACTIVE_BRAND_SLUGS;

export function getBrandLogoSrc(slug: string): string | undefined {
  return BRAND_LOGO_SRC[slug];
}

export function isActiveBrand(slug: string): boolean {
  return (ACTIVE_BRAND_SLUGS as readonly string[]).includes(slug);
}

/** All logos render at the same visual weight inside cards. */
export function getBrandLogoClassName(
  slug: string,
  _variant: "home" | "page" = "home"
): string {
  switch (slug) {
    case "lynk-co":
    case "changan":
    case "zeekr":
      return "h-auto w-[8rem] max-w-full object-contain sm:w-[9.5rem]";
    case "xiaomi":
    case "toyota":
      return "h-8 w-auto max-w-full object-contain sm:h-10";
    default:
      return "h-8 w-auto max-w-[8rem] object-contain sm:h-10 sm:max-w-[9.5rem]";
  }
}
