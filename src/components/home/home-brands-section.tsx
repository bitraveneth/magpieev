import { HomeBrandCards } from "@/components/home/home-brand-cards";
import { buildBrandCardData } from "@/lib/brand-card-data";
import { Link } from "@/i18n/navigation";
import type { Brand } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";

export async function HomeBrandsSection({
  brands,
  locale,
}: {
  brands: Brand[];
  locale: string;
}) {
  const t = await getTranslations("home");
  const cards = buildBrandCardData(brands, locale, "home");

  return (
    <section className="home-section scroll-mt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-3">
          <h2 className="min-w-0 text-brand-navy">
            {t("brandsTitle")}
          </h2>
          <Link
            href="/brands"
            className="inline-flex shrink-0 items-center gap-1 pb-1 text-[0.8125rem] font-semibold text-brand-navy transition-colors hover:text-accent sm:gap-1.5 sm:text-sm"
          >
            {t("brandsShowAll")}
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} aria-hidden />
          </Link>
        </div>

        <HomeBrandCards brands={cards} />
      </div>
    </section>
  );
}
