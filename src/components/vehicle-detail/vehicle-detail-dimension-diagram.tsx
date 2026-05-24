import { formatMm } from "@/lib/vehicle-detail-extras";
import type { VehicleDimensions } from "@/types/vehicle";

export function VehicleDetailDimensionDiagram({
  dimensions,
  vehicleName,
}: {
  dimensions: VehicleDimensions;
  vehicleName: string;
}) {
  const { lengthMm, widthMm, heightMm } = dimensions;

  return (
    <div
      className="relative mx-auto flex aspect-[16/10] max-w-md items-center justify-center rounded-2xl bg-gradient-to-b from-surface-elevated to-background p-8 ring-1 ring-border"
      aria-label={`${vehicleName} external dimensions`}
    >
      {/* Side profile silhouette */}
      <div className="relative h-[42%] w-[78%] rounded-[2rem_3rem_0.75rem_0.75rem] bg-brand-navy/8 ring-2 ring-brand-navy/15">
        <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold text-brand-navy">
          {formatMm(heightMm)}
        </span>
        <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold text-accent">
          {formatMm(lengthMm)}
        </span>
      </div>
      <span className="absolute bottom-6 right-6 text-xs font-bold text-muted">
        W {formatMm(widthMm)}
      </span>
    </div>
  );
}
