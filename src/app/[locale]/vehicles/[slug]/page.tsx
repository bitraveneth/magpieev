import { VehicleDetailBuyBox } from "@/components/vehicle-detail/vehicle-detail-buy-box";
import { VehicleDetailColorsTable } from "@/components/vehicle-detail/vehicle-detail-colors-table";
import { VehicleDetailDimensions } from "@/components/vehicle-detail/vehicle-detail-dimensions";
import { VehicleDetailGallery } from "@/components/vehicle-detail/vehicle-detail-gallery";
import { VehicleDetailOverviewPanel } from "@/components/vehicle-detail/vehicle-detail-overview-panel";
import { VehicleDetailTabs } from "@/components/vehicle-detail/vehicle-detail-tabs";
import { VehicleDetailTechnical } from "@/components/vehicle-detail/vehicle-detail-technical";
import { RelatedVehiclesRow } from "@/components/vehicle-detail/related-vehicles-row";
import { Link } from "@/i18n/navigation";
import { getLocalized } from "@/lib/content";
import { getBrandBySlug, getVehicleBySlug, getVehiclesByBrand } from "@/lib/vehicles";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) return {};
  const name = getLocalized(vehicle.name, locale);
  return {
    title: name,
    description: getLocalized(vehicle.description, locale),
    openGraph: {
      images: vehicle.images[0] ? [{ url: vehicle.images[0] }] : [],
    },
  };
}

export default async function VehicleDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) notFound();

  const tNav = await getTranslations("nav");
  const t = await getTranslations("vehicles");
  const brand = getBrandBySlug(vehicle.brandSlug);
  const name = getLocalized(vehicle.name, locale);
  const description = getLocalized(vehicle.description, locale);
  const brandName = brand ? getLocalized(brand.name, locale) : vehicle.brandSlug;

  const related = getVehiclesByBrand(vehicle.brandSlug)
    .filter((v) => v.slug !== vehicle.slug)
    .slice(0, 10);

  const estimatedNote = t("specsDisclaimer");

  const tabItems = [
    {
      id: "overview",
      label: t("detailNavOverview"),
      content: (
        <VehicleDetailOverviewPanel vehicle={vehicle} description={description} />
      ),
    },
    {
      id: "technical",
      label: t("detailNavTechnical"),
      content: (
        <VehicleDetailTechnical vehicle={vehicle} estimatedNote={estimatedNote} />
      ),
    },
    {
      id: "dimensions",
      label: t("detailNavDimensions"),
      content: (
        <VehicleDetailDimensions
          vehicle={vehicle}
          vehicleName={name}
          estimatedNote={estimatedNote}
        />
      ),
    },
    ...(vehicle.colors?.length
      ? [
          {
            id: "colours",
            label: t("detailNavColours"),
            content: <VehicleDetailColorsTable colors={vehicle.colors} />,
          },
        ]
      : []),
  ];

  return (
    <div className="vehicle-detail-page min-h-screen bg-background py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted"
        >
          <Link href="/" className="font-medium hover:text-accent">
            {tNav("home")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-40" aria-hidden />
          <Link href="/vehicles" className="font-medium hover:text-accent">
            {tNav("vehicles")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-40" aria-hidden />
          <span className="font-medium text-brand-navy">{name}</span>
        </nav>

        <article className="overflow-hidden rounded-2xl bg-surface shadow-[var(--shadow-md)] ring-1 ring-border">
          <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.05fr)_minmax(18rem,36rem)] lg:items-start lg:divide-x lg:divide-border">
            <VehicleDetailGallery images={vehicle.images} alt={name} />
            <div className="flex flex-col bg-background/40">
              <VehicleDetailBuyBox
                vehicle={vehicle}
                locale={locale}
                brandName={brandName}
                name={name}
                series={vehicle.series}
              />
            </div>
          </div>
          <VehicleDetailTabs items={tabItems} />
        </article>

        <div className="mt-10 sm:mt-12">
          <RelatedVehiclesRow
            vehicles={related}
            locale={locale}
            brandName={brandName}
          />
        </div>
      </div>
    </div>
  );
}
