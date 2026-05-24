import { CatalogVehicleCard } from "@/components/catalog/catalog-vehicle-card";
import type { Vehicle } from "@/types/vehicle";

export async function VehicleCard({
  vehicle,
  locale,
}: {
  vehicle: Vehicle;
  locale: string;
}) {
  return <CatalogVehicleCard vehicle={vehicle} locale={locale} />;
}
