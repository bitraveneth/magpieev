import { HomeSectionHeading } from "@/components/home/home-section-heading";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { getBrandLogoSrc } from "@/lib/brand-logos";
import { getLocalized } from "@/lib/content";
import { getVehicleCountByBrand } from "@/lib/vehicles";
import type { Brand } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";

export async function HomeBrandsSection({
  brands,
  locale,
}: {
  brands: Brand[];
  locale: string;
}) {
  const t = await getTranslations("home");

  return (
    <section className="home-section scroll-mt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <HomeSectionHeading icon={Sparkles} title={t("brandsTitle")} />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {brands.map((brand) => {
            const name = getLocalized(brand.name, locale);
            const count = getVehicleCountByBrand(brand.slug);
            const logoSrc = getBrandLogoSrc(brand.slug);

            return (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="brand-rail hero-glass-card hero-glass-card-glow group relative flex items-center gap-4 rounded-2xl py-5 pl-5 pr-4 sm:py-6 sm:pl-6"
              >
                <span
                  className="absolute bottom-3 left-0 top-3 w-[3px] rounded-full bg-accent sm:bottom-3.5 sm:top-3.5"
                  aria-hidden
                />

                <div className="flex min-w-0 flex-1 flex-col gap-3 pl-1">
                  <div className="flex h-10 items-center sm:h-11">
                    {logoSrc ? (
                      <Image
                        src={logoSrc}
                        alt=""
                        width={160}
                        height={64}
                        className="h-9 w-auto max-w-[6rem] object-contain object-left opacity-90 transition-opacity group-hover:opacity-100 sm:h-10 sm:max-w-[6.5rem]"
                      />
                    ) : (
                      <span className="font-display text-xl font-extrabold tracking-tight text-brand-navy">
                        {name}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    {logoSrc ? (
                      <p className="truncate font-display text-base font-bold leading-tight text-brand-navy">
                        {name}
                      </p>
                    ) : null}
                    <p className="mt-1 text-sm font-medium text-muted">
                      {t("brandsModelCount", { count })}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  className={cn(
                    "h-5 w-5 shrink-0 text-brand-navy transition-all duration-200",
                    "opacity-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-70"
                  )}
                  aria-hidden
                />
                <span className="sr-only">{t("brandsExplore")}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
