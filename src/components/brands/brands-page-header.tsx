import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight, ChevronRight, Sparkles } from "lucide-react";

export async function BrandsPageHeader({
  brandCount,
  vehicleCount,
}: {
  brandCount: number;
  vehicleCount: number;
}) {
  const tNav = await getTranslations("nav");
  const t = await getTranslations("brands");

  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-surface to-background">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/[0.07] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-16 h-64 w-64 rounded-full bg-brand-navy/[0.04] blur-3xl"
        aria-hidden
      />

      <div className="relative px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-sm font-medium text-muted sm:mb-8"
        >
          <Link href="/" className="transition-colors hover:text-accent">
            {tNav("home")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50" aria-hidden />
          <span className="text-brand-navy">{t("title")}</span>
        </nav>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="flex items-start gap-5 sm:items-center sm:gap-6">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-[0_8px_28px_rgba(99,91,255,0.32)] sm:h-16 sm:w-16"
              aria-hidden
            >
              <Sparkles className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.75} />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl lg:text-[2rem]">
                {t("title")}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
                {t("subtitle")}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-4">
            <p className="rounded-xl border border-border bg-background px-5 py-4 text-center sm:min-w-[7.5rem]">
              <span className="block font-display text-2xl font-extrabold leading-none text-brand-navy">
                {brandCount}
              </span>
              <span className="mt-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                {t("statBrands")}
              </span>
            </p>
            <p className="rounded-xl border border-border bg-background px-5 py-4 text-center sm:min-w-[7.5rem]">
              <span className="block font-display text-2xl font-extrabold leading-none text-brand-navy">
                {vehicleCount}
              </span>
              <span className="mt-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                {t("statModels")}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function BrandsCatalogCta() {
  const t = await getTranslations("brands");

  return (
    <div className="mt-12 sm:mt-16">
      <Link
        href="/vehicles"
        className="group flex flex-col gap-4 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-[0_2px_16px_rgba(10,37,64,0.04)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_12px_32px_rgba(99,91,255,0.12)] sm:flex-row sm:items-center sm:justify-between sm:p-6"
      >
        <div>
          <p className="font-display text-lg font-extrabold text-brand-navy sm:text-xl">
            {t("browseAll")}
          </p>
          <p className="mt-1 text-sm text-muted">{t("browseAllDesc")}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition-[gap,background-color] duration-300 group-hover:gap-2.5 group-hover:bg-accent-hover">
          {t("browseAllAction")}
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </span>
      </Link>
    </div>
  );
}
