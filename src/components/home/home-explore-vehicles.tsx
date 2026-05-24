import { HomeExploreVehiclesTabs } from "@/components/home/home-explore-vehicles-tabs";
import { HomeExploreVehicleCard } from "@/components/home/home-explore-vehicle-card";
import {
  getHomeVehicleListHref,
  getHomeVehicleListPreview,
  type HomeVehicleListKind,
} from "@/lib/home-vehicle-lists";
import { getTranslations } from "next-intl/server";

const TAB_ORDER: HomeVehicleListKind[] = ["featured", "views", "inquiries"];

export async function HomeExploreVehicles({ locale }: { locale: string }) {
  const t = await getTranslations("home");

  const tabLabels: Record<HomeVehicleListKind, string> = {
    featured: t("exploreTabFeatured"),
    views: t("exploreTabViews"),
    inquiries: t("exploreTabInquiries"),
  };

  const viewAllLabels: Record<HomeVehicleListKind, string> = {
    featured: t("exploreViewAllFeatured"),
    views: t("exploreViewAllBestSellers"),
    inquiries: t("exploreViewAllInquired"),
  };

  const tabs = TAB_ORDER.flatMap((kind) => {
    const vehicles = getHomeVehicleListPreview(kind);
    if (!vehicles.length) return [];

    return [
      {
        id: kind,
        label: tabLabels[kind],
        viewAllLabel: viewAllLabels[kind],
        href: getHomeVehicleListHref(kind),
        content: vehicles.map((vehicle) => (
          <HomeExploreVehicleCard key={vehicle.slug} vehicle={vehicle} locale={locale} />
        )),
      },
    ];
  });

  if (!tabs.length) return null;

  return (
    <section className="home-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <HomeExploreVehiclesTabs title={t("exploreVehiclesTitle")} tabs={tabs} />
      </div>
    </section>
  );
}
