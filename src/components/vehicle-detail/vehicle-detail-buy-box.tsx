import { VehicleDetailColorPicker } from "@/components/vehicle-detail/vehicle-detail-color-picker";
import { VehicleEnquireButton } from "@/components/vehicle-enquire-button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/content";
import { getVehicleCatalogId } from "@/lib/vehicle-listing-id";
import type { Availability, Vehicle } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";

function availabilityClass(a: Availability) {
  if (a === "in_stock") return "bg-success text-white";
  if (a === "pre_order") return "bg-warning text-white";
  return "bg-brand-navy/10 text-brand-navy";
}

export async function VehicleDetailBuyBox({
  vehicle,
  locale,
  brandName,
  name,
  series,
}: {
  vehicle: Vehicle;
  locale: string;
  brandName: string;
  name: string;
  series?: string;
}) {
  const t = await getTranslations("vehicles");
  const catalogId = getVehicleCatalogId(vehicle);
  const hasColors = Boolean(vehicle.colors?.length);
  const { specs } = vehicle;
  const specChips = [
    String(specs.year),
    `${specs.rangeKm} km WLTP`,
    `${specs.batteryKwh} kWh`,
    t(`body_${specs.bodyType}`),
  ];

  return (
    <section
      aria-label={name}
      className="vehicle-detail-buy-panel flex flex-col px-5 py-6 sm:px-7 sm:py-8"
    >
      <header className="shrink-0 space-y-1">
        <Link
          href={`/brands/${vehicle.brandSlug}`}
          className="text-xs font-bold uppercase tracking-wider text-accent"
        >
          {brandName}
        </Link>
        <h1 className="font-display text-xl font-extrabold leading-[1.2] tracking-tight text-brand-navy sm:text-2xl lg:text-[1.65rem]">
          {name}
        </h1>
        {series ? (
          <p className="text-sm leading-snug text-muted">{series}</p>
        ) : null}
      </header>

      <dl className="mt-4 shrink-0 space-y-2 border-y border-border py-4 text-sm">
        <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
          <dt className="text-muted">{t("detailCatalogId")}</dt>
          <dd className="font-mono text-xs font-semibold text-brand-navy sm:text-sm">
            {catalogId}
          </dd>
        </div>
        {vehicle.modelCode ? (
          <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
            <dt className="text-muted">{t("modelCode")}</dt>
            <dd className="font-medium text-brand-navy">{vehicle.modelCode}</dd>
          </div>
        ) : null}
      </dl>

      <ul className="mt-4 flex flex-wrap gap-2 shrink-0">
        {specChips.map((label) => (
          <li
            key={label}
            className="rounded-lg bg-background px-2.5 py-1 text-xs font-semibold text-brand-navy ring-1 ring-border"
          >
            {label}
          </li>
        ))}
      </ul>

      <div className="mt-5 shrink-0 rounded-xl bg-background px-4 py-4 ring-1 ring-border sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:text-[1.85rem]">
            {formatPrice(vehicle.price.amount, vehicle.price.currency)}
          </p>
          <span
            className={cn(
              "rounded-md px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wide",
              availabilityClass(vehicle.availability)
            )}
          >
            {t(`availability_${vehicle.availability}`)}
          </span>
        </div>
      </div>

      {hasColors ? (
        <div className="mt-4 shrink-0 border-t border-border pt-4">
          <VehicleDetailColorPicker colors={vehicle.colors!} variant="sidebar" />
        </div>
      ) : null}

      <div
        className={cn(
          "shrink-0 space-y-3",
          hasColors ? "mt-4 border-t border-border pt-4" : "mt-6"
        )}
      >
        <VehicleEnquireButton vehicle={vehicle} locale={locale} fullWidth />
      </div>
    </section>
  );
}
