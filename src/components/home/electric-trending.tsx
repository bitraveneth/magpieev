import { HomeProductCard } from "@/components/home/home-product-card";
import { ButtonLink } from "@/components/ui/button";
import { getFeaturedVehicles } from "@/lib/vehicles";
import { getTranslations } from "next-intl/server";

export async function ElectricTrending({ locale }: { locale: string }) {
  const t = await getTranslations("home");
  const vehicles = getFeaturedVehicles().slice(0, 6);

  if (!vehicles.length) return null;

  return (
    <section className="home-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div>
            <h2 className="text-brand-navy">
              {t("trendingTitle")}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted sm:mt-2 sm:text-base">
              {t("trendingSubtitle")}
            </p>
          </div>
          <ButtonLink href="/vehicles" variant="outline" className="shrink-0 self-start sm:self-auto">
            {t("viewAll")}
          </ButtonLink>
        </div>
        <div className="-mx-4 mt-6 flex gap-3.5 overflow-x-auto px-4 pb-2 snap-x snap-mandatory scrollbar-none sm:-mx-0 sm:mt-8 sm:gap-4 sm:px-0">
          {vehicles.map((v) => (
            <div key={v.slug} className="w-[min(80vw,280px)] shrink-0 snap-start sm:w-[300px]">
              <HomeProductCard vehicle={v} locale={locale} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
