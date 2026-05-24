import { HomeProductCard } from "@/components/home/home-product-card";
import { HomeSectionHeading } from "@/components/home/home-section-heading";
import { HomeSectionViewAll } from "@/components/home/home-section-view-all";
import { getHomeVehicleListPreview } from "@/lib/home-vehicle-lists";
import { getTranslations } from "next-intl/server";
import { Flame, TrendingUp } from "lucide-react";

export async function HomePopularVehicles({
  locale,
  variant,
}: {
  locale: string;
  variant: "views" | "inquiries";
}) {
  const t = await getTranslations("home");

  const vehicles = getHomeVehicleListPreview(variant);

  if (!vehicles.length) return null;

  const title =
    variant === "views" ? t("popularViewsTitle") : t("popularInquiriesTitle");
  const subtitle =
    variant === "views"
      ? t("popularViewsSubtitle")
      : t("popularInquiriesSubtitle");

  return (
    <section className="home-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <HomeSectionHeading
            align="left"
            icon={variant === "views" ? TrendingUp : Flame}
            title={title}
            subtitle={subtitle}
            className="max-w-xl"
          />
          <HomeSectionViewAll kind={variant} />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-6">
          {vehicles.map((vehicle) => (
            <HomeProductCard key={vehicle.slug} vehicle={vehicle} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
