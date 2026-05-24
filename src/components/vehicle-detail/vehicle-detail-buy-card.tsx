import { VehicleDetailColorPicker } from "@/components/vehicle-detail/vehicle-detail-color-picker";
import { VehicleEnquireButton } from "@/components/vehicle-enquire-button";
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

export async function VehicleDetailBuyCard({
  vehicle,
  brandName,
  name,
  series,
  locale,
  className,
}: {
  vehicle: Vehicle;
  brandName: string;
  name: string;
  series?: string;
  locale: string;
  className?: string;
}) {
  const t = await getTranslations("vehicles");
  const hasColors = Boolean(vehicle.colors?.length);

  return (
    <div className={cn("flex flex-col", className)}>
      <Link
        href={`/brands/${vehicle.brandSlug}`}
        className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-accent"
      >
        {brandName}
      </Link>

      <h1 className="mt-2 font-display text-2xl font-extrabold leading-[1.15] tracking-tight text-brand-navy sm:text-[1.75rem]">
        {name}
      </h1>

      {series ? <p className="mt-1.5 text-sm text-zinc-500">{series}</p> : null}

      <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-b border-zinc-100 pb-5">
        <p className="font-display text-3xl font-extrabold tracking-tight text-brand-navy">
          {formatPrice(vehicle.price.amount, vehicle.price.currency)}
        </p>
        <span
          className={cn(
            "inline-flex rounded-md px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wide",
            availabilityClass(vehicle.availability)
          )}
        >
          {t(`availability_${vehicle.availability}`)}
        </span>
      </div>

      {hasColors ? (
        <div className="mt-5 border-b border-zinc-100 pb-5">
          <VehicleDetailColorPicker colors={vehicle.colors!} variant="sidebar" />
        </div>
      ) : null}

      <div className={hasColors ? "mt-5" : "mt-6"}>
        <VehicleEnquireButton
          vehicle={vehicle}
          locale={locale}
          fullWidth
          className="vehicle-detail-whatsapp-btn !rounded-xl !bg-[#25D366] !py-3.5 !text-base !font-semibold !text-white hover:!bg-[#20bd5a]"
        />
        <p className="mt-3 text-center text-xs leading-relaxed text-zinc-500">
          {t("detailTrustWhatsapp")}
        </p>
      </div>
    </div>
  );
}
