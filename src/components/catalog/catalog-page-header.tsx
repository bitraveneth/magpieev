import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { CarFront, ChevronRight } from "lucide-react";

export async function CatalogPageHeader({
  title,
  subtitle,
  vehicleCount,
  brandCount,
}: {
  title: string;
  subtitle?: string;
  vehicleCount: number;
  brandCount: number;
}) {
  const tNav = await getTranslations("nav");
  const t = await getTranslations("vehicles");

  return (
    <section className="border-b border-border bg-gradient-to-b from-surface to-background">
      <div className="px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-sm font-medium text-muted sm:mb-8"
        >
          <Link href="/" className="transition-colors hover:text-accent">
            {tNav("home")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50" aria-hidden />
          <span className="text-brand-navy">{title}</span>
        </nav>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="flex items-start gap-5 sm:items-center sm:gap-6">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-[0_8px_28px_rgba(99,91,255,0.32)] sm:h-16 sm:w-16"
              aria-hidden
            >
              <CarFront className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.75} />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl lg:text-[2rem]">
                {title}
              </h1>
              {subtitle ? (
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
                  {subtitle}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-4">
            <div className="rounded-xl border border-border bg-background px-5 py-4 text-center sm:min-w-[7.5rem]">
              <p className="font-display text-2xl font-extrabold leading-none text-brand-navy">
                {vehicleCount}
              </p>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                {t("catalogStatModels")}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background px-5 py-4 text-center sm:min-w-[7.5rem]">
              <p className="font-display text-2xl font-extrabold leading-none text-brand-navy">
                {brandCount}
              </p>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                {t("catalogStatBrands")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
