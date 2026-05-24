import { VehicleGrid } from "@/components/vehicle-grid";
import { Link } from "@/i18n/navigation";
import { getLocalized } from "@/lib/content";
import { getBrandBySlug, getVehiclesByBrand } from "@/lib/vehicles";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) return {};
  return {
    title: getLocalized(brand.name, locale),
    description: getLocalized(brand.description, locale),
  };
}

export default async function BrandDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  const t = await getTranslations("brands");
  const nav = await getTranslations("nav");
  const vehicles = getVehiclesByBrand(slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/brands"
        className="text-sm font-medium text-accent hover:underline"
      >
        ← {nav("brands")}
      </Link>
      <div className="mt-6 flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 font-display font-bold text-accent">
          {brand.logoInitials}
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            {getLocalized(brand.name, locale)}
          </h1>
          <p className="text-muted">{brand.country}</p>
        </div>
      </div>
      <p className="mt-6 max-w-2xl text-muted">
        {getLocalized(brand.description, locale)}
      </p>
      <p className="mt-4 text-sm font-medium text-foreground">
        {t("vehicleCount", { count: vehicles.length })}
      </p>
      <div className="mt-10">
        <VehicleGrid vehicles={vehicles} locale={locale} />
      </div>
    </div>
  );
}
