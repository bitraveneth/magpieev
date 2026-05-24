import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/content";
import type { Availability, Vehicle } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";

function availabilityClass(a: Availability) {
  if (a === "in_stock") return "bg-emerald-600 text-white";
  if (a === "pre_order") return "bg-amber-500 text-white";
  return "bg-zinc-200 text-zinc-800";
}

export async function VehicleDetailListingHeader({
  vehicle,
  brandName,
  name,
  series,
}: {
  vehicle: Vehicle;
  brandName: string;
  name: string;
  series?: string;
}) {
  const t = await getTranslations("vehicles");
  const { specs } = vehicle;

  const facts = [
    String(specs.year),
    `${specs.rangeKm} km`,
    `${specs.batteryKwh} kWh`,
    t(`body_${specs.bodyType}`),
    t(`drivetrain_${specs.drivetrain}`),
  ].join(" · ");

  return (
    <header className="border-b border-zinc-100 px-5 py-6 sm:px-8 lg:flex lg:items-start lg:justify-between lg:gap-10 lg:py-7">
      <div className="min-w-0 flex-1">
        <Link
          href={`/brands/${vehicle.brandSlug}`}
          className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-accent"
        >
          {brandName}
        </Link>
        <h1 className="mt-2 font-display text-2xl font-extrabold leading-[1.15] tracking-tight text-brand-navy sm:text-[1.75rem] lg:text-3xl">
          {name}
        </h1>
        {series ? (
          <p className="mt-1.5 text-sm text-zinc-500 sm:text-base">{series}</p>
        ) : null}
        <p className="mt-3 text-sm font-medium text-zinc-600">{facts}</p>
      </div>

      <div className="mt-5 shrink-0 lg:mt-0 lg:text-right">
        <p className="font-display text-3xl font-extrabold tracking-tight text-brand-navy lg:text-[2rem]">
          {formatPrice(vehicle.price.amount, vehicle.price.currency)}
        </p>
        <span
          className={cn(
            "mt-2 inline-flex rounded-md px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wide",
            availabilityClass(vehicle.availability)
          )}
        >
          {t(`availability_${vehicle.availability}`)}
        </span>
      </div>
    </header>
  );
}
