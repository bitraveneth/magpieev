import { VehicleListingCard } from "@/components/vehicle-listing-card";
import { getVehicleCatalogPricing } from "@/lib/vehicle-catalog-pricing";
import type { Vehicle } from "@/types/vehicle";

export async function CatalogVehicleCard({
  vehicle,
  locale,
}: {
  vehicle: Vehicle;
  locale: string;
}) {
  const catalogPricing = getVehicleCatalogPricing(vehicle);

  return (
    <VehicleListingCard
      vehicle={vehicle}
      locale={locale}
      compareAt={catalogPricing.compareAt}
      showActions
      imageSizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
    />
  );
}
