import { Card } from "@/components/ui/card";
import type { Vehicle } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";

export async function SpecTable({ vehicle }: { vehicle: Vehicle }) {
  const t = await getTranslations("vehicles");
  const { specs } = vehicle;

  const rows = [
    ...(vehicle.modelCode
      ? [[t("modelCode"), vehicle.modelCode] as [string, string]]
      : []),
    ...(vehicle.series
      ? [[t("series"), vehicle.series] as [string, string]]
      : []),
    ...(vehicle.vin ? [[t("vin"), vehicle.vin] as [string, string]] : []),
    [t("year"), String(specs.year)],
    [t("bodyType"), t(`body_${specs.bodyType}`)],
    [t("range"), `${specs.rangeKm} km`],
    [t("battery"), `${specs.batteryKwh} kWh`],
    [t("power"), `${specs.powerKw} kW`],
    [t("drivetrain"), t(`drivetrain_${specs.drivetrain}`)],
    [t("seats"), String(specs.seats)],
  ];

  return (
    <Card padding={false} className="overflow-hidden rounded-2xl">
      <dl>
        {rows.map(([label, value], i) => (
          <div
            key={label}
            className={`grid grid-cols-[minmax(0,1fr)_auto] gap-4 px-5 py-4 text-sm sm:grid-cols-2 sm:px-6 sm:py-5 ${
              i > 0 ? "border-t border-border" : ""
            } ${i % 2 === 0 ? "bg-surface" : "bg-background/50"}`}
          >
            <dt className="font-medium text-muted">{label}</dt>
            <dd className="text-right font-semibold text-brand-navy sm:text-left">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
