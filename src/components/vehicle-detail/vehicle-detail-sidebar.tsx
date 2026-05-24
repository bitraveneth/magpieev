import { VehicleDetailColorPicker } from "@/components/vehicle-detail/vehicle-detail-color-picker";
import { VehicleEnquireButton } from "@/components/vehicle-enquire-button";
import type { Vehicle } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";

export async function VehicleDetailSidebar({
  vehicle,
  locale,
  className,
}: {
  vehicle: Vehicle;
  locale: string;
  className?: string;
}) {
  const t = await getTranslations("vehicles");
  const hasColors = Boolean(vehicle.colors?.length);

  return (
    <aside className={className} aria-label="Enquire">
      {hasColors ? (
        <VehicleDetailColorPicker colors={vehicle.colors!} variant="sidebar" />
      ) : null}

      <div className={hasColors ? "mt-6" : undefined}>
        <VehicleEnquireButton
          vehicle={vehicle}
          locale={locale}
          fullWidth
          className="vehicle-detail-whatsapp-btn !rounded-lg !bg-[#25D366] !py-3.5 !text-base !text-white hover:!bg-[#20bd5a]"
        />
        <p className="mt-3 text-center text-xs leading-relaxed text-zinc-500">
          {t("detailTrustWhatsapp")}
        </p>
      </div>
    </aside>
  );
}
