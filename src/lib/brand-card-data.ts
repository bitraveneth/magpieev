import type { HomeBrandCardData } from "@/components/home/home-brand-cards";
import { getBrandLogoClassName, getBrandLogoSrc } from "@/lib/brand-logos";
import { getLocalized } from "@/lib/content";
import { getVehicleCountByBrand } from "@/lib/vehicles";
import type { Brand } from "@/types/vehicle";

export function buildBrandCardData(
  brands: Brand[],
  locale: string,
  variant: "home" | "page" = "home"
): HomeBrandCardData[] {
  return brands.map((brand) => ({
    slug: brand.slug,
    name: getLocalized(brand.name, locale),
    description: getLocalized(brand.description, locale),
    country: brand.country,
    modelCount: getVehicleCountByBrand(brand.slug),
    logoSrc: getBrandLogoSrc(brand.slug),
    logoClassName: getBrandLogoClassName(brand.slug, variant),
    href: `/brands/${brand.slug}`,
  }));
}
