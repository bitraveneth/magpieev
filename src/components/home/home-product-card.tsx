import { VehicleEnquireButton } from "@/components/vehicle-enquire-button";
import { Link } from "@/i18n/navigation";
import {
  formatEngagementCount,
  getVehicleEngagement,
} from "@/lib/home-vehicle-stats";
import { formatPrice, getLocalized } from "@/lib/content";
import { getBrandBySlug } from "@/lib/vehicles";
import { cn } from "@/lib/cn";
import type { Vehicle } from "@/types/vehicle";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  Battery,
  CarFront,
  Cog,
  Eye,
  Gauge,
  MessageCircle,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

function VehicleEngagementInline({
  icon: Icon,
  value,
  title,
  compact,
}: {
  icon: LucideIcon;
  value: string;
  title: string;
  compact?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-medium text-muted",
        compact ? "text-[0.6875rem]" : "text-xs"
      )}
      title={title}
    >
      <Icon
        className={cn("shrink-0 text-brand-navy/45", compact ? "h-3 w-3" : "h-3.5 w-3.5")}
        strokeWidth={2}
        aria-hidden
      />
      <span className="tabular-nums font-semibold text-brand-navy">{value}</span>
    </span>
  );
}

function VehicleSpecChip({
  icon: Icon,
  label,
  compact,
}: {
  icon: LucideIcon;
  label: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "vehicle-card-spec-chip flex min-w-0 items-center rounded-lg bg-background ring-1 ring-border/60",
        compact ? "gap-1.5 px-2 py-1.5" : "gap-2 px-2.5 py-2"
      )}
    >
      <span
        className={cn(
          "flex shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent",
          compact ? "h-6 w-6" : "h-7 w-7"
        )}
        aria-hidden
      >
        <Icon className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} strokeWidth={2} />
      </span>
      <span
        className={cn(
          "truncate font-semibold leading-tight text-brand-navy",
          compact ? "text-[0.6875rem]" : "text-xs"
        )}
      >
        {label}
      </span>
    </div>
  );
}

function buildSpecChips(
  specs: Vehicle["specs"],
  tVehicles: (key: string, values?: { count: number }) => string
): { icon: LucideIcon; label: string }[] {
  return [
    { icon: Gauge, label: `${specs.rangeKm} km` },
    { icon: Battery, label: `${specs.batteryKwh} kWh` },
    { icon: Zap, label: `${specs.powerKw} kW` },
    { icon: Users, label: tVehicles("cardSeats", { count: specs.seats }) },
    { icon: CarFront, label: tVehicles(`body_${specs.bodyType}`) },
    { icon: Cog, label: tVehicles(`drivetrain_${specs.drivetrain}`) },
  ];
}

export async function HomeProductCard({
  vehicle,
  locale,
  showEngagement = true,
  maxSpecs,
}: {
  vehicle: Vehicle;
  locale: string;
  showEngagement?: boolean;
  /** Home sections: 2; vehicles catalog: 6 */
  maxSpecs?: number;
}) {
  const t = await getTranslations("home");
  const tVehicles = await getTranslations("vehicles");
  const brand = getBrandBySlug(vehicle.brandSlug);
  const name = getLocalized(vehicle.name, locale);
  const brandName = brand ? getLocalized(brand.name, locale) : vehicle.brandSlug;
  const price = formatPrice(vehicle.price.amount, vehicle.price.currency);
  const availabilityKey = `availability_${vehicle.availability}` as const;
  const engagement = getVehicleEngagement(vehicle.slug);
  const { specs } = vehicle;

  const specLimit = maxSpecs ?? 2;
  const isHomeCard = specLimit <= 2;
  const specChips = buildSpecChips(specs, tVehicles).slice(0, specLimit);
  const viewsCount = formatEngagementCount(engagement.views);
  const inquiriesCount = formatEngagementCount(engagement.inquiries);

  return (
    <article
      className={cn(
        "vehicle-card hero-glass-card hero-glass-card-glow group relative flex h-full flex-col overflow-hidden rounded-2xl",
        isHomeCard && "vehicle-card--home"
      )}
    >
      <Link
        href={`/vehicles/${vehicle.slug}`}
        className={cn(
          "relative block overflow-hidden bg-surface-elevated",
          isHomeCard ? "aspect-[5/4]" : "aspect-[4/3] sm:aspect-[5/4]"
        )}
      >
        <Image
          src={vehicle.images[0]}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes={
            isHomeCard
              ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          }
        />
        <span className="absolute left-2.5 top-2.5 rounded-md bg-accent px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-wide text-white sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[0.65rem]">
          {tVehicles(availabilityKey)}
        </span>
        <span className="absolute right-2.5 top-2.5 rounded-md bg-brand-navy/85 px-1.5 py-0.5 text-[0.625rem] font-bold text-white backdrop-blur-sm sm:right-3 sm:top-3 sm:px-2 sm:py-1 sm:text-[0.65rem]">
          {specs.year}
        </span>
      </Link>

      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col",
          isHomeCard ? "p-3.5 sm:p-4" : "p-4 sm:p-5"
        )}
      >
        <div className="min-w-0">
          <p
            className={cn(
              "truncate font-bold uppercase tracking-wider text-muted",
              isHomeCard ? "text-[0.625rem] tracking-[0.1em]" : "text-[0.6875rem]"
            )}
          >
            {brandName}
          </p>
          <h3
            className={cn(
              "vehicle-card-title font-display font-bold text-brand-navy",
              isHomeCard
                ? "vehicle-card-title--home mt-1 text-[0.8125rem] leading-snug sm:text-sm"
                : "mt-1.5 text-sm leading-[1.35]"
            )}
          >
            <Link
              href={`/vehicles/${vehicle.slug}`}
              title={name}
              className="hover:text-brand-navy/80"
            >
              {name}
            </Link>
          </h3>

          {showEngagement ? (
            <div
              className={cn(
                "flex items-center",
                isHomeCard ? "mt-1.5 gap-2" : "mt-2 gap-3"
              )}
            >
              <VehicleEngagementInline
                icon={Eye}
                value={viewsCount}
                title={`${viewsCount} ${t("cardViewsLabel")}`}
                compact={isHomeCard}
              />
              <span
                className="h-3 w-px shrink-0 bg-border/80"
                aria-hidden
              />
              <VehicleEngagementInline
                icon={MessageCircle}
                value={inquiriesCount}
                title={`${inquiriesCount} ${t("cardInquiriesLabel")}`}
                compact={isHomeCard}
              />
            </div>
          ) : null}
        </div>

        <div className={cn(isHomeCard ? "mt-2.5" : "mt-3")}>
          <div
            className={cn(
              "grid gap-1.5 sm:gap-2",
              specChips.length <= 2
                ? "grid-cols-2"
                : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3"
            )}
          >
            {specChips.map((chip) => (
              <VehicleSpecChip
                key={chip.label}
                icon={chip.icon}
                label={chip.label}
                compact={isHomeCard}
              />
            ))}
          </div>
        </div>

        <div
          className={cn(
            "mt-auto flex items-center justify-between gap-2",
            isHomeCard ? "pt-3" : "items-end gap-3 pt-5 sm:pt-6"
          )}
        >
          <p
            className={cn(
              "min-w-0 truncate font-display font-extrabold leading-none tracking-tight text-brand-navy",
              isHomeCard ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
            )}
          >
            {price}
          </p>
          <VehicleEnquireButton
            vehicle={vehicle}
            locale={locale}
            compact
            className={isHomeCard ? "!px-3 !py-2 text-[0.6875rem]" : undefined}
          />
        </div>
      </div>
    </article>
  );
}
