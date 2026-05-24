import { VehicleDetailBuyCard } from "@/components/vehicle-detail/vehicle-detail-buy-card";
import { VehicleDetailGallery } from "@/components/vehicle-detail/vehicle-detail-gallery";
import { VehicleDetailHighlights } from "@/components/vehicle-detail/vehicle-detail-highlights";
import { VehicleDetailMobileBar } from "@/components/vehicle-detail/vehicle-detail-mobile-bar";
import { VehicleDetailMoreSpecs } from "@/components/vehicle-detail/vehicle-detail-more-specs";
import { VehicleDetailSpecsGrid } from "@/components/vehicle-detail/vehicle-detail-specs-grid";
import { RelatedVehiclesRow } from "@/components/vehicle-detail/related-vehicles-row";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/content";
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
  const priceLabel = formatPrice(vehicle.price.amount, vehicle.price.currency);

  const related = getVehiclesByBrand(vehicle.brandSlug)
    .filter((v) => v.slug !== vehicle.slug)
    .slice(0, 10);

  return (
    <div className="vehicle-detail-page bg-zinc-100 pb-24 pt-5 sm:pb-12 sm:pt-7 lg:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-zinc-500"
        >
          <Link href="/" className="hover:text-accent">
            {tNav("home")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-40" aria-hidden />
          <Link href="/vehicles" className="hover:text-accent">
            {tNav("vehicles")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-40" aria-hidden />
          <span className="truncate font-medium text-brand-navy">{name}</span>
        </nav>

        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6 lg:items-start">
          <section
            aria-label="Gallery"
            className="overflow-hidden rounded-2xl bg-white shadow-[0_2px_24px_rgba(0,0,0,0.07)]"
          >
            <VehicleDetailGallery images={vehicle.images} alt={name} />
          </section>

          <section
            aria-label="Purchase"
            className="rounded-2xl bg-white p-5 shadow-[0_2px_24px_rgba(0,0,0,0.07)] sm:p-6 lg:sticky lg:top-6"
          >
            <VehicleDetailBuyCard
              vehicle={vehicle}
              brandName={brandName}
              name={name}
              series={vehicle.series}
              locale={locale}
            />
          </section>
        </div>

        <section className="mt-5 rounded-2xl bg-white px-5 py-6 shadow-[0_2px_24px_rgba(0,0,0,0.07)] sm:mt-6 sm:px-7 sm:py-7">
          <VehicleDetailHighlights vehicle={vehicle} brandName={brandName} />
        </section>

        <div className="mt-8 space-y-8 sm:mt-10">
          <section className="rounded-2xl bg-white px-5 py-6 shadow-[0_1px_12px_rgba(0,0,0,0.05)] sm:px-7 sm:py-7">
            <h2 className="text-lg font-bold text-brand-navy">{t("detailAbout")}</h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600">{description}</p>
          </section>

          <section className="rounded-2xl bg-white px-5 py-6 shadow-[0_1px_12px_rgba(0,0,0,0.05)] sm:px-7 sm:py-7">
            <VehicleDetailSpecsGrid
              vehicle={vehicle}
              brandName={brandName}
              name={name}
            />
          </section>

          <VehicleDetailMoreSpecs
            vehicle={vehicle}
            vehicleName={name}
            estimatedNote={t("specsDisclaimer")}
          />
        </div>

        <div className="mt-10 sm:mt-12">
          <RelatedVehiclesRow
            vehicles={related}
            locale={locale}
            brandName={brandName}
          />
        </div>
      </div>

      <VehicleDetailMobileBar
        vehicle={vehicle}
        locale={locale}
        priceLabel={priceLabel}
      />
    </div>
  );
}
