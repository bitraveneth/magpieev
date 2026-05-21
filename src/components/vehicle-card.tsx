import { HomeProductCard } from "@/components/home/home-product-card";
import type { Vehicle } from "@/types/vehicle";

/** Catalog grid card — 6 spec chips + views / enquiries */
export async function VehicleCard({
  vehicle,
  locale,
}: {
  vehicle: Vehicle;
  locale: string;
}) {
  return (
    <HomeProductCard vehicle={vehicle} locale={locale} maxSpecs={6} />
  );
}
