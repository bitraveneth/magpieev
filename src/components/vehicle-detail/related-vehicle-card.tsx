import { Link } from "@/i18n/navigation";
import { formatPrice, getLocalized } from "@/lib/content";
import { getBrandBySlug } from "@/lib/vehicles";
import type { Vehicle } from "@/types/vehicle";
import Image from "next/image";

export async function RelatedVehicleCard({
  vehicle,
  locale,
}: {
  vehicle: Vehicle;
  locale: string;
}) {
  const brand = getBrandBySlug(vehicle.brandSlug);
  const name = getLocalized(vehicle.name, locale);
  const brandName = brand ? getLocalized(brand.name, locale) : vehicle.brandSlug;

  return (
    <Link
      href={`/vehicles/${vehicle.slug}`}
      className="flex w-[11rem] shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-surface ring-1 ring-border transition hover:ring-accent/40 sm:w-[12.5rem]"
    >
      <div className="relative aspect-[4/3] bg-surface-elevated">
        <Image
          src={vehicle.images[0]}
          alt={name}
          fill
          className="object-cover"
          sizes="200px"
        />
      </div>
      <div className="p-3">
        <p className="text-[0.625rem] font-bold uppercase text-muted">{brandName}</p>
        <p className="mt-1 line-clamp-2 text-xs font-bold text-brand-navy">{name}</p>
        <p className="mt-2 font-display text-sm font-extrabold text-brand-navy">
          {formatPrice(vehicle.price.amount, vehicle.price.currency)}
        </p>
      </div>
    </Link>
  );
}
