import { BUDGET_CARD_LINKS } from "@/lib/home-nav";
import { cn } from "@/lib/cn";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

/** Front half — nose inset left, rear flush to card edge. */
const CAR_FRONT =
  "budget-card-car absolute top-0 bottom-0 -left-[45%] h-full w-[325%] max-w-none object-cover object-[50%_72%]";

export async function BrowseByBudget() {
  const t = await getTranslations("home");

  return (
    <section
      id="browse-budget"
      className="home-section home-section--compact-top scroll-mt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-center font-display text-[1.75rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-neutral-900 sm:mb-8 sm:text-4xl lg:text-[2.25rem]">
          {t("browseByBudget")}
        </h1>

        <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
          {BUDGET_CARD_LINKS.map(({ labelKey, budget, image }) => (
            <li key={labelKey}>
              <Link
                href={`/vehicles?budget=${budget}`}
                className={cn(
                  "budget-card hero-glass-card hero-glass-card-glow relative flex aspect-[4/5] flex-col overflow-hidden rounded-2xl",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy/35"
                )}
              >
                <div className="relative z-[1] min-h-0 flex-1 overflow-hidden">
                  <div className="absolute bottom-0 left-3.5 right-0 top-2.5 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt={t(labelKey)}
                      decoding="async"
                      loading="lazy"
                      className={CAR_FRONT}
                    />
                  </div>
                </div>

                <div className="relative z-[1] flex h-9 shrink-0 items-center justify-center px-2 pb-2 pt-1">
                  <p className="text-center text-[13px] font-bold leading-none tracking-tight text-neutral-900 sm:text-sm">
                    {t(labelKey)}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
