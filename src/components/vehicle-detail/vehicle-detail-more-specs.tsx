import { VehicleDetailDimensions } from "@/components/vehicle-detail/vehicle-detail-dimensions";
import { VehicleDetailEquipment } from "@/components/vehicle-detail/vehicle-detail-equipment";
import { VehicleDetailTechnical } from "@/components/vehicle-detail/vehicle-detail-technical";
import type { Vehicle } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";
import { ChevronDown } from "lucide-react";

export async function VehicleDetailMoreSpecs({
  vehicle,
  vehicleName,
  estimatedNote,
}: {
  vehicle: Vehicle;
  vehicleName: string;
  estimatedNote: string;
}) {
  const t = await getTranslations("vehicles");
  const hasEquipment = Boolean(vehicle.options?.length);

  return (
    <details className="group rounded-xl bg-white shadow-[0_1px_12px_rgba(0,0,0,0.05)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-5 font-semibold text-brand-navy sm:px-7 [&::-webkit-details-marker]:hidden">
        {t("detailMoreSpecs")}
        <ChevronDown
          className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="space-y-8 border-t border-zinc-100 px-5 py-6 sm:px-7 sm:py-8">
        <VehicleDetailTechnical vehicle={vehicle} estimatedNote={estimatedNote} />
        <VehicleDetailDimensions
          vehicle={vehicle}
          vehicleName={vehicleName}
          estimatedNote={estimatedNote}
          compact
        />
        {hasEquipment ? (
          <VehicleDetailEquipment options={vehicle.options!} />
        ) : null}
      </div>
    </details>
  );
}
