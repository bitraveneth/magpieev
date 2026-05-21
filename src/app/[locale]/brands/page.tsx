import { PageHeader } from "@/components/page-header";
import { Link } from "@/i18n/navigation";
import { getLocalized } from "@/lib/content";
import { getAllBrands, getVehicleCountByBrand } from "@/lib/vehicles";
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

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand) => {
            const count = getVehicleCountByBrand(brand.slug);
            return (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="group rounded-xl border border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground font-display text-sm font-bold text-background">
                  {brand.logoInitials}
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold text-foreground group-hover:text-accent">
                  {getLocalized(brand.name, locale)}
                </h2>
                <p className="mt-1 text-sm text-muted">{brand.country}</p>
                <p className="mt-3 line-clamp-2 text-sm text-muted">
                  {getLocalized(brand.description, locale)}
                </p>
                <p className="mt-5 text-sm font-semibold text-foreground">
                  {t("vehicleCount", { count })} →
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
