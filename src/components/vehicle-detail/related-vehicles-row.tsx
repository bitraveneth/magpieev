import { RelatedVehicleCard } from "@/components/vehicle-detail/related-vehicle-card";
import type { Vehicle } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";

export async function RelatedVehiclesRow({
  vehicles,
  locale,
  brandName,
}: {
  vehicles: Vehicle[];
  locale: string;
  brandName: string;
}) {
  const t = await getTranslations("vehicles");
  if (!vehicles.length) return null;

  return (
    <section>
      <h2 className="font-display text-lg font-extrabold text-brand-navy">
        {t("detailRelatedTitle", { brand: brandName })}
      </h2>
      <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
        {vehicles.map((v) => (
          <RelatedVehicleCard key={v.slug} vehicle={v} locale={locale} />
        ))}
      </div>
    </section>
  );
}
