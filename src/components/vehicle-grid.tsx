import { VehicleCard } from "@/components/vehicle-card";
import type { Vehicle } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";

export async function VehicleGrid({
  vehicles,
  locale,
}: {
  vehicles: Vehicle[];
  locale: string;
}) {
  const t = await getTranslations("vehicles");

  if (vehicles.length === 0) {
    return (
      <p className="rounded-2xl bg-surface-elevated px-6 py-16 text-center font-medium text-muted">
        {t("noResults")}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7 xl:grid-cols-4 xl:gap-8">
      {vehicles.map((v) => (
        <VehicleCard key={v.slug} vehicle={v} locale={locale} />
      ))}
    </div>
  );
}
