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
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-foreground sm:text-3xl">
              {t("trendingTitle")}
            </h2>
            <p className="mt-2 text-muted">{t("trendingSubtitle")}</p>
          </div>
          <ButtonLink href="/vehicles" variant="outline">
            {t("viewAll")}
          </ButtonLink>
        </div>
        <div className="mt-8 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
          {vehicles.map((v) => (
            <div key={v.slug} className="w-[min(100%,280px)] shrink-0 snap-start sm:w-[300px]">
              <HomeProductCard vehicle={v} locale={locale} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
