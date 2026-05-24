import { VehicleListingCard } from "@/components/vehicle-listing-card";
import type { Vehicle } from "@/types/vehicle";

export async function HomeExploreVehicleCard({
  vehicle,
  locale,
}: {
  vehicle: Vehicle;
  locale: string;
}) {
  return <VehicleListingCard vehicle={vehicle} locale={locale} variant="home" />;
}
