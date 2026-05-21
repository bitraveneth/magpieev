import { VehicleDetailSpecGroup } from "@/components/vehicle-detail/vehicle-detail-spec-group";
import {
  resolveVehicleTechnical,
  type SpecGroup,
} from "@/lib/vehicle-detail-extras";
import type { Vehicle } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";

export async function VehicleDetailTechnical({
  vehicle,
  estimatedNote,
}: {
  vehicle: Vehicle;
  estimatedNote: string;
}) {
  const t = await getTranslations("vehicles");
  const { specs } = vehicle;
  const tech = resolveVehicleTechnical(vehicle);

  const groups: SpecGroup[] = [
    {
      title: t("detailTechGeneral"),
      rows: [
        { label: t("year"), value: String(specs.year) },
        { label: t("bodyType"), value: t(`body_${specs.bodyType}`) },
        { label: t("seats"), value: String(specs.seats) },
        ...(vehicle.modelCode
          ? [{ label: t("modelCode"), value: vehicle.modelCode }]
          : []),
        ...(vehicle.series ? [{ label: t("series"), value: vehicle.series }] : []),
      ],
    },
    {
      title: t("detailTechPowertrain"),
      rows: [
        { label: t("detailMotorType"), value: tech.motorType! },
        { label: t("power"), value: `${specs.powerKw} kW` },
        {
          label: t("detailMaxTorque"),
          value: `${tech.maxTorqueNm} Nm`,
        },
        { label: t("drivetrain"), value: t(`drivetrain_${specs.drivetrain}`) },
        {
          label: t("detailAcceleration"),
          value: `${tech.acceleration0to100Sec} s`,
        },
        {
          label: t("detailTopSpeed"),
          value: `${tech.topSpeedKmh} km/h`,
        },
      ],
    },
    {
      title: t("detailTechBattery"),
      rows: [
        { label: t("battery"), value: `${specs.batteryKwh} kWh` },
        { label: t("range"), value: `${specs.rangeKm} km` },
        {
          label: t("detailDcCharging"),
          value: `${tech.dcChargingKw} kW`,
        },
        {
          label: t("detailAcCharging"),
          value: `${tech.acChargingKw} kW`,
        },
        { label: t("detailFuelType"), value: t("detailElectricOnly") },
      ],
      footnote: estimatedNote,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {groups.map((group) => (
        <VehicleDetailSpecGroup
          key={group.title}
          title={group.title}
          rows={group.rows}
          footnote={group.footnote}
        />
      ))}
    </div>
  );
}
