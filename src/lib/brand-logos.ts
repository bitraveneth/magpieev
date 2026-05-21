/** Transparent brand logos — replace files under public/images/brands/ */
export const BRAND_LOGO_SRC: Record<string, string> = {
  byd: "/images/brands/byd.svg",
  zeekr: "/images/brands/zeekr.svg",
  "lynk-co": "/images/brands/lynk-co.svg",
  voyah: "/images/brands/voyah.svg",
};

export function getBrandLogoSrc(slug: string): string | undefined {
  return BRAND_LOGO_SRC[slug];
}
