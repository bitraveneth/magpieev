import { CatalogLayout } from "@/components/catalog/catalog-layout";
import { CatalogPageHeader } from "@/components/catalog/catalog-page-header";
import { VehicleGrid } from "@/components/vehicle-grid";
import {
  getCatalogHighlight,
  getCatalogVehicles,
  getHighlightSubtitleKey,
  parseVehicleSort,
} from "@/lib/catalog-highlight";
import { getLocalized } from "@/lib/content";
import {
  getAllBrands,
  getAllVehicles,
  parseVehicleSearchParams,
} from "@/lib/vehicles";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params, searchParams }: Props) {
  const { locale } = await params;
  const sp = await searchParams;
  const t = await getTranslations({ locale, namespace: "vehicles" });
  const highlight = getCatalogHighlight(sp);
  const subtitleKey = getHighlightSubtitleKey(highlight);
  return { title: t("title"), description: t(subtitleKey) };
}

export default async function VehiclesPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("vehicles");
  const sp = await searchParams;
  const filters = parseVehicleSearchParams(sp);
  const sort = parseVehicleSort(sp);
  const highlight = getCatalogHighlight(sp);
  const filtered = getCatalogVehicles(filters, sort);
  const subtitleKey = getHighlightSubtitleKey(highlight);

  const allBrands = getAllBrands();
  const brands = allBrands.map((b) => ({
    slug: b.slug,
    name: getLocalized(b.name, locale),
  }));

  const models = getAllVehicles().map((v) => ({
    slug: v.slug,
    brandSlug: v.brandSlug,
    name: getLocalized(v.name, locale),
  }));

  return (
    <div className="catalog-page w-full">
      <CatalogPageHeader
        title={t("title")}
        subtitle={t(subtitleKey)}
        vehicleCount={getAllVehicles().length}
        brandCount={allBrands.length}
      />
      <Suspense
        fallback={
          <div className="px-5 py-20 sm:px-8 lg:px-12">
            <div className="h-96 animate-pulse rounded-lg bg-surface-elevated" />
          </div>
        }
      >
        <CatalogLayout
          brands={brands}
          models={models}
          count={filtered.length}
        >
          <VehicleGrid vehicles={filtered} locale={locale} />
        </CatalogLayout>
      </Suspense>
    </div>
  );
}
