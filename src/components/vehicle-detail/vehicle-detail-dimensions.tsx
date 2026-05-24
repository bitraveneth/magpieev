import { VehicleDetailDimensionDiagram } from "@/components/vehicle-detail/vehicle-detail-dimension-diagram";
import { VehicleDetailSpecGroup } from "@/components/vehicle-detail/vehicle-detail-spec-group";
import {
  formatMm,
  formatMeters,
  formatTurningCircle,
  resolveVehicleDimensions,
} from "@/lib/vehicle-detail-extras";
import type { Vehicle } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";

export async function VehicleDetailDimensions({
  vehicle,
  vehicleName,
  estimatedNote,
  compact = false,
}: {
  vehicle: Vehicle;
  vehicleName: string;
  estimatedNote: string;
  /** Narrow product column — stack specs, hide diagram */
  compact?: boolean;
}) {
  const t = await getTranslations("vehicles");
  const { data: d, estimated } = resolveVehicleDimensions(vehicle);

  const externalRows = [
    { label: t("detailLength"), value: formatMm(d.lengthMm) },
    { label: t("detailWidth"), value: formatMm(d.widthMm) },
    { label: t("detailHeight"), value: formatMm(d.heightMm) },
    { label: t("detailWheelbase"), value: formatMeters(d.wheelbaseM) },
    ...(d.turningCircleM
      ? [
          {
            label: t("detailTurningCircle"),
            value: formatTurningCircle(d.turningCircleM),
          },
        ]
      : []),
    { label: t("detailDoors"), value: String(d.doors) },
  ];

  const internalRows = d.internal
    ? [
        ...(d.internal.headroomMm
          ? [{ label: t("detailHeadroom"), value: formatMm(d.internal.headroomMm) }]
          : []),
        ...(d.internal.legroomMm
          ? [{ label: t("detailLegroom"), value: formatMm(d.internal.legroomMm) }]
          : []),
        ...(d.internal.bootVolumeL
          ? [
              {
                label: t("detailBootVolume"),
                value: `${d.internal.bootVolumeL.toLocaleString("en-US")} L`,
              },
            ]
          : []),
      ]
    : [];

  const footnote = estimated
    ? `${estimatedNote} ${t("detailDimensionsEstimated")}`
    : t("detailDimensionsMaxValues");

  if (compact) {
    return (
      <div className="space-y-4 px-1">
        <VehicleDetailSpecGroup
          title={t("detailExternalDimensions")}
          rows={externalRows}
          footnote={footnote}
        />
        {internalRows.length > 0 ? (
          <VehicleDetailSpecGroup
            title={t("detailInternalDimensions")}
            rows={internalRows}
          />
        ) : null}
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
      <VehicleDetailDimensionDiagram dimensions={d} vehicleName={vehicleName} />
      <div className="space-y-6">
        <VehicleDetailSpecGroup
          title={t("detailExternalDimensions")}
          rows={externalRows}
          footnote={footnote}
        />
        {internalRows.length > 0 ? (
          <VehicleDetailSpecGroup
            title={t("detailInternalDimensions")}
            rows={internalRows}
          />
        ) : null}
      </div>
    </div>
  );
}
