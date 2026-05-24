import { getVehicleCatalogId } from "@/lib/vehicle-listing-id";
import type { Vehicle, VehicleColorOption } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";
import {
  Battery,
  Calendar,
  Car,
  CarFront,
  CircleDot,
  Fuel,
  Gauge,
  Hash,
  Layers,
  Palette,
  Sofa,
  Tag,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

type SpecItem = {
  icon: LucideIcon;
  label: string;
  value: string;
};

function uniqueColorNames(
  colors: VehicleColorOption[] | undefined,
  field: "exterior" | "interior"
): string | null {
  if (!colors?.length) return null;
  const seen = new Set<string>();
  for (const color of colors) {
    const name = color[field].trim();
    if (name && name !== "—") seen.add(name);
  }
  if (!seen.size) return null;
  return [...seen].slice(0, 3).join(", ");
}

function SpecDetailRow({ icon: Icon, label, value }: SpecItem) {
  const Row = "div";
  return (
    <Row className="flex items-center justify-between gap-4 border-b border-zinc-100 py-4 last:border-b-0">
      <Row className="flex min-w-0 items-center gap-3">
        <Icon
          className="h-[1.125rem] w-[1.125rem] shrink-0 text-accent"
          strokeWidth={1.75}
          aria-hidden
        />
        <span className="text-sm text-zinc-500">{label}</span>
      </Row>
      <span className="max-w-[55%] shrink-0 text-right text-sm font-bold leading-snug text-brand-navy">
        {value}
      </span>
    </Row>
  );
}

function SpecColumn({ items }: { items: SpecItem[] }) {
  return (
    <div className="min-w-0">
      {items.map((item) => (
        <SpecDetailRow key={item.label} {...item} />
      ))}
    </div>
  );
}

export async function VehicleDetailSpecsGrid({
  vehicle,
  brandName,
  name,
}: {
  vehicle: Vehicle;
  brandName: string;
  name: string;
}) {
  const t = await getTranslations("vehicles");
  const { specs } = vehicle;
  const catalogId = getVehicleCatalogId(vehicle);
  const exteriorColors = uniqueColorNames(vehicle.colors, "exterior");
  const interiorColors = uniqueColorNames(vehicle.colors, "interior");
  const na = "—";

  const columns: SpecItem[][] = [
    [
      {
        icon: CircleDot,
        label: t("detailCondition"),
        value: t(`availability_${vehicle.availability}`),
      },
      {
        icon: Car,
        label: t("detailSpecModel"),
        value: name,
      },
      {
        icon: Zap,
        label: t("power"),
        value: `${specs.powerKw} kW`,
      },
      {
        icon: Layers,
        label: t("drivetrain"),
        value: t(`drivetrain_${specs.drivetrain}`),
      },
      {
        icon: Gauge,
        label: t("range"),
        value: `${specs.rangeKm} km`,
      },
    ],
    [
      {
        icon: CarFront,
        label: t("bodyType"),
        value: t(`body_${specs.bodyType}`),
      },
      {
        icon: Calendar,
        label: t("year"),
        value: String(specs.year),
      },
      {
        icon: Battery,
        label: t("battery"),
        value: `${specs.batteryKwh} kWh`,
      },
      {
        icon: Palette,
        label: t("exteriorColor"),
        value: exteriorColors ?? na,
      },
      {
        icon: Sofa,
        label: t("interiorColor"),
        value: interiorColors ?? na,
      },
    ],
    [
      {
        icon: Tag,
        label: t("detailSpecMake"),
        value: brandName,
      },
      {
        icon: Fuel,
        label: t("detailFuelType"),
        value: t("detailElectricOnly"),
      },
      {
        icon: Users,
        label: t("seats"),
        value: t("cardSeats", { count: specs.seats }),
      },
      ...(vehicle.series
        ? [
            {
              icon: Hash,
              label: t("series"),
              value: vehicle.series,
            } satisfies SpecItem,
          ]
        : vehicle.modelCode
          ? [
              {
                icon: Hash,
                label: t("modelCode"),
                value: vehicle.modelCode,
              } satisfies SpecItem,
            ]
          : []),
      {
        icon: Hash,
        label: t("detailStockId"),
        value: catalogId,
      },
    ],
  ];

  return (
    <section aria-labelledby="vehicle-car-details-heading">
      <h2
        id="vehicle-car-details-heading"
        className="font-display text-xl font-extrabold tracking-tight text-brand-navy sm:text-2xl"
      >
        {t("detailCarDetails")}
      </h2>
      <div className="mt-5 grid gap-x-10 gap-y-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
        {columns.map((items, index) => (
          <SpecColumn key={index} items={items} />
        ))}
      </div>
    </section>
  );
}
