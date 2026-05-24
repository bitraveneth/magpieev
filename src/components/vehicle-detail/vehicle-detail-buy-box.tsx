import { VehicleDetailColorPicker } from "@/components/vehicle-detail/vehicle-detail-color-picker";
import { VehicleEnquireButton } from "@/components/vehicle-enquire-button";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/content";
import type { Availability, Vehicle } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";
import { ShieldCheck } from "lucide-react";

function availabilityClass(a: Availability) {
  if (a === "in_stock") return "bg-success/10 text-success ring-success/25";
  if (a === "pre_order") return "bg-warning/10 text-warning ring-warning/25";
  return "bg-brand-navy/5 text-brand-navy ring-border";
}

export async function VehicleDetailBuyBox({
  vehicle,
  locale,
}: {
  vehicle: Vehicle;
  locale: string;
  /** @deprecated Title shown in page header */
  brandName?: string;
  name?: string;
}) {
  const t = await getTranslations("vehicles");
  const hasColors = Boolean(vehicle.colors?.length);

  return (
    <aside
      aria-label="Purchase"
      className="vehicle-detail-buy-panel lg:sticky lg:top-[calc(var(--site-header-height,5rem)+1.25rem)]"
    >
      <div className="rounded-2xl bg-surface p-5 shadow-[var(--shadow-md)] ring-1 ring-border sm:p-6">
        <div>
          <p className="font-display text-3xl font-extrabold tracking-tight text-brand-navy">
            {formatPrice(vehicle.price.amount, vehicle.price.currency)}
          </p>
          <span
            className={cn(
              "mt-3 inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ring-1",
              availabilityClass(vehicle.availability)
            )}
          >
            {t(`availability_${vehicle.availability}`)}
          </span>
        </div>

        {hasColors ? (
          <div className="mt-5 border-t border-border pt-5">
            <VehicleDetailColorPicker colors={vehicle.colors!} variant="sidebar" />
          </div>
        ) : null}

        <div className="mt-5 space-y-3 border-t border-border pt-5">
          <VehicleEnquireButton
            vehicle={vehicle}
            locale={locale}
            fullWidth
            className="!rounded-xl !bg-[#25D366] !py-4 !text-base !shadow-[0_4px_18px_rgba(37,211,102,0.35)] hover:!bg-[#20bd5a]"
          />
          <p className="flex items-center gap-2 text-xs text-muted">
            <ShieldCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden />
            {t("detailTrustWhatsapp")}
          </p>
        </div>
      </div>
    </aside>
  );
}
