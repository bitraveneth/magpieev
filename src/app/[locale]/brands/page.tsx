import {
  BrandsCatalogCta,
  BrandsPageHeader,
} from "@/components/brands/brands-page-header";
import { HomeBrandCards } from "@/components/home/home-brand-cards";
import { buildBrandCardData } from "@/lib/brand-card-data";
import { getAllBrands, getAllVehicles } from "@/lib/vehicles";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "brands" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function BrandsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("brands");
  const brands = getAllBrands();
  const cards = buildBrandCardData(brands, locale, "page");

  return (
    <div className="brands-page">
      <BrandsPageHeader
        brandCount={brands.length}
        vehicleCount={getAllVehicles().length}
      />

      <section className="relative overflow-hidden py-10 sm:py-14 lg:py-16">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-96 w-[min(100%,48rem)] -translate-x-1/2 rounded-full bg-accent/[0.04] blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-relaxed text-muted sm:mb-10 sm:text-base">
            {t("pageIntro")}
          </p>

          <HomeBrandCards brands={cards} variant="page" />
          <BrandsCatalogCta />
        </div>
      </section>
    </div>
  );
}
