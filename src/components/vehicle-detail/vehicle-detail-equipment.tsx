import { VehicleDetailSpecGroup } from "@/components/vehicle-detail/vehicle-detail-spec-group";
import { getTranslations } from "next-intl/server";

export async function VehicleDetailEquipment({ options }: { options: string[] }) {
  const t = await getTranslations("vehicles");

  if (!options.length) return null;

  return (
    <VehicleDetailSpecGroup
      title={t("detailEquipmentPackages")}
      rows={options.map((opt) => ({ label: opt, value: t("detailIncludedOnRequest") }))}
      footnote={t("detailEquipmentNote")}
    />
  );
}
