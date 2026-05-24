import { VehicleDetailEquipment } from "@/components/vehicle-detail/vehicle-detail-equipment";
import { SpecTable } from "@/components/spec-table";
import type { Vehicle } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";

export async function VehicleDetailOverviewPanel({
  vehicle,
  description,
}: {
  vehicle: Vehicle;
  description: string;
}) {
  const t = await getTranslations("vehicles");

  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        <div className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <p className="text-brand-navy/90">{description}</p>
          <p>{t("detailAboutExtra")}</p>
        </div>
        <SpecTable vehicle={vehicle} />
      </div>
      {vehicle.options?.length ? (
        <VehicleDetailEquipment options={vehicle.options} />
      ) : null}
    </div>
  );
}
