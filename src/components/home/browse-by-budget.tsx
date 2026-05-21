import { HomeSectionHeading } from "@/components/home/home-section-heading";
import { BUDGET_CARD_LINKS } from "@/lib/home-nav";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { ImageIcon, Wallet } from "lucide-react";

export async function BrowseByBudget() {
  const t = await getTranslations("home");

  return (
    <section
      id="browse-budget"
      className="home-section home-section--compact-top scroll-mt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <HomeSectionHeading
          icon={Wallet}
          title={t("browseByBudget")}
          subtitle={t("browseByBudgetSubtitle")}
        />

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6 lg:gap-5">
          {BUDGET_CARD_LINKS.map(({ labelKey, budget }) => {
            const href = budget ? `/vehicles?budget=${budget}` : "/vehicles";
            return (
              <Link
                key={labelKey}
                href={href}
                className="hero-glass-card hero-glass-card-glow group relative overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[5/4] overflow-hidden bg-gradient-to-br from-[#f0ebe3] via-background to-surface-elevated sm:aspect-[4/3]">
                  <div
                    className="absolute inset-0 opacity-[0.35]"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(-45deg, transparent, transparent 8px, rgba(10,37,64,0.04) 8px, rgba(10,37,64,0.04) 9px)",
                    }}
                    aria-hidden
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground shadow-[0_6px_20px_rgba(99,91,255,0.35)] transition-all group-hover:brightness-110 sm:h-12 sm:w-12">
                      <ImageIcon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.75} aria-hidden />
                    </span>
                  </div>
                  <div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/40 to-transparent pt-10"
                    aria-hidden
                  />
                  <p className="absolute inset-x-0 bottom-0 z-10 px-3 pb-4 text-center text-sm font-bold leading-tight text-white sm:px-4 sm:pb-5 sm:text-base">
                    {t(labelKey)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
