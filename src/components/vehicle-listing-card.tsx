import { CatalogVehicleCardActions } from "@/components/catalog/catalog-vehicle-card-actions";
import { VehicleEnquireButton } from "@/components/vehicle-enquire-button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { formatPrice, getLocalized } from "@/lib/content";
import {
  formatEngagementCount,
  getVehicleEngagement,
} from "@/lib/home-vehicle-stats";
import { getBrandBySlug } from "@/lib/vehicles";
import type { Vehicle } from "@/types/vehicle";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  Battery,
  CarFront,
  Eye,
  Gauge,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

function ListingSpec({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="vehicle-listing-spec inline-flex min-w-0 max-w-full items-center gap-1">
      <Icon className="h-3 w-3 shrink-0 text-accent" strokeWidth={2} aria-hidden />
      <span className="truncate text-[0.6875rem] font-semibold leading-none text-brand-navy">
        {label}
      </span>
    </span>
  );
}

function SpecDivider() {
  return (
    <span className="shrink-0 text-[0.5rem] font-bold leading-none text-brand-navy/20" aria-hidden>
      ·
    </span>
  );
}

export async function VehicleListingCard({
  vehicle,
  locale,
  compareAt,
  showActions = false,
  variant = "catalog",
  imageSizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: {
  vehicle: Vehicle;
  locale: string;
  compareAt?: number | null;
  showActions?: boolean;
  variant?: "home" | "catalog";
  imageSizes?: string;
}) {
  const t = await getTranslations("home");
  const tVehicles = await getTranslations("vehicles");
  const brand = getBrandBySlug(vehicle.brandSlug);
  const name = getLocalized(vehicle.name, locale);
  const brandName = brand ? getLocalized(brand.name, locale) : vehicle.brandSlug;
  const price = formatPrice(vehicle.price.amount, vehicle.price.currency);
  const compareAtPrice =
    compareAt != null ? formatPrice(compareAt, vehicle.price.currency) : null;
  const availabilityKey = `availability_${vehicle.availability}` as const;
  const engagement = getVehicleEngagement(vehicle.slug);
  const { specs } = vehicle;
  const isHome = variant === "home";
  const hasImageActions = showActions || isHome;

  const specItems = [
    { icon: Gauge, label: `${specs.rangeKm} km` },
    { icon: Battery, label: `${specs.batteryKwh} kWh` },
    { icon: CarFront, label: tVehicles(`body_${specs.bodyType}`) },
  ];

  const viewsLabel = formatEngagementCount(engagement.views);
  const inquiriesLabel = formatEngagementCount(engagement.inquiries);

  const priceBlock = (
    <div className="min-w-0 flex-1">
      {compareAtPrice ? (
        <p className="truncate text-xs font-semibold text-muted line-through decoration-zinc-400/90">
          {compareAtPrice}
        </p>
      ) : null}
      <p
        className={cn(
          "truncate font-display font-extrabold leading-none tracking-tight text-brand-navy",
          isHome ? "text-xl sm:text-[1.375rem]" : "text-lg sm:text-xl",
          compareAtPrice && "mt-0.5"
        )}
      >
        {price}
      </p>
    </div>
  );

  const specRow = (
    <div
      className={cn(
        "vehicle-listing-card__specs flex flex-wrap items-center",
        isHome ? "mt-2 gap-x-2.5 gap-y-1.5" : "mt-3 gap-x-2.5 gap-y-1.5"
      )}
    >
      {specItems.map((item, index) => (
        <span key={item.label} className="inline-flex min-w-0 items-center gap-2">
          {index > 0 ? <SpecDivider /> : null}
          <ListingSpec icon={item.icon} label={item.label} />
        </span>
      ))}
    </div>
  );

  const engagementRow = (
    <div className="vehicle-listing-card__engagement-stats flex items-center gap-3 text-[0.625rem] text-muted">
      <span
        className="inline-flex items-center gap-1 font-medium"
        title={`${viewsLabel} ${t("cardViewsLabel")}`}
      >
        <Eye className="h-3 w-3 shrink-0 text-brand-navy/30" strokeWidth={2} aria-hidden />
        <span className="tabular-nums font-semibold text-brand-navy/65">{viewsLabel}</span>
      </span>
      <span className="h-3 w-px shrink-0 bg-border/70" aria-hidden />
      <span
        className="inline-flex items-center gap-1 font-medium"
        title={`${inquiriesLabel} ${t("cardInquiriesLabel")}`}
      >
        <MessageCircle className="h-3 w-3 shrink-0 text-brand-navy/30" strokeWidth={2} aria-hidden />
        <span className="tabular-nums font-semibold text-brand-navy/65">{inquiriesLabel}</span>
      </span>
    </div>
  );

  const catalogEngagementRow = (
    <div className="flex items-center gap-3 text-[0.6875rem]">
      <span
        className="inline-flex items-center gap-1 font-medium"
        title={`${viewsLabel} ${t("cardViewsLabel")}`}
      >
        <Eye className="h-3 w-3 shrink-0 text-brand-navy/45" strokeWidth={2} aria-hidden />
        <span className="tabular-nums font-semibold text-brand-navy">{viewsLabel}</span>
      </span>
      <span className="h-3 w-px shrink-0 bg-border/70" aria-hidden />
      <span
        className="inline-flex items-center gap-1 font-medium"
        title={`${inquiriesLabel} ${t("cardInquiriesLabel")}`}
      >
        <MessageCircle className="h-3 w-3 shrink-0 text-brand-navy/45" strokeWidth={2} aria-hidden />
        <span className="tabular-nums font-semibold text-brand-navy">{inquiriesLabel}</span>
      </span>
    </div>
  );

  return (
    <article
      className={cn(
        "vehicle-listing-card hero-glass-card hero-glass-card-glow group relative flex h-full flex-col overflow-hidden rounded-2xl",
        isHome && "vehicle-listing-card--home"
      )}
    >
      <span
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 bg-gradient-to-r from-accent/30 to-transparent opacity-80"
        aria-hidden
      />

      <div className="relative mx-3 mt-3 sm:mx-3.5 sm:mt-3.5">
        <Link
          href={`/vehicles/${vehicle.slug}`}
          className="block overflow-hidden rounded-xl bg-surface-elevated"
        >
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={vehicle.images[0]}
              alt={name}
              fill
              className="vehicle-listing-card__image object-cover"
              sizes={imageSizes}
            />
            <span className="absolute left-2.5 top-2.5 z-[1] rounded-md bg-accent px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-wide text-white shadow-sm">
              {tVehicles(availabilityKey)}
            </span>
            <span className="absolute right-2.5 top-2.5 z-[1] rounded-md bg-brand-navy/85 px-1.5 py-0.5 text-[0.625rem] font-bold text-white shadow-sm backdrop-blur-sm">
              {specs.year}
            </span>
            <span
              className={cn(
                "vehicle-listing-card__brand-pill absolute bottom-2.5 left-2.5 z-[1] truncate rounded-full bg-white/95 px-2.5 py-1 text-[0.625rem] font-bold uppercase tracking-[0.08em] text-brand-navy shadow-sm ring-1 ring-black/5 backdrop-blur-sm",
                hasImageActions ? "max-w-[calc(100%-5.5rem)]" : "max-w-[calc(100%-1.25rem)]"
              )}
            >
              {brandName}
            </span>
          </div>
        </Link>
        {hasImageActions ? (
          <CatalogVehicleCardActions
            vehicleSlug={vehicle.slug}
            layout={isHome ? "inline" : "stack"}
          />
        ) : null}
      </div>

      <div
        className={cn(
          "vehicle-listing-card__body flex min-h-0 flex-1 flex-col",
          isHome ? "gap-0 p-3.5 pt-2.5 sm:p-4 sm:pt-3" : "p-3.5 pt-3 sm:p-4 sm:pt-3.5"
        )}
      >
        <h3
          className={cn(
            "vehicle-listing-card__title font-display font-bold leading-snug text-brand-navy",
            isHome ? "text-[0.9375rem] sm:text-base" : "text-sm sm:text-[0.9375rem]"
          )}
        >
          <Link href={`/vehicles/${vehicle.slug}`} title={name} className="hover:text-brand-navy/80">
            {name}
          </Link>
        </h3>

        {isHome ? (
          <>
            {specRow}
            {engagementRow}
            <div className="vehicle-listing-card__footer mt-auto flex items-center justify-between gap-3">
              {priceBlock}
              <VehicleEnquireButton
                vehicle={vehicle}
                locale={locale}
                compact
                fullWidth={false}
                className="vehicle-listing-card__enquire !px-3.5 !py-2 text-[0.6875rem] shrink-0"
              />
            </div>
          </>
        ) : (
          <>
            <div className="mt-2">{catalogEngagementRow}</div>
            {specRow}
            <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/60 pt-3">
              {priceBlock}
              <VehicleEnquireButton
                vehicle={vehicle}
                locale={locale}
                compact
                fullWidth={false}
                className="!px-3 !py-2 text-[0.6875rem]"
              />
            </div>
          </>
        )}
      </div>
    </article>
  );
}
