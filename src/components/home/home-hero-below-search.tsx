"use client";

import { Link } from "@/i18n/navigation";
import { CarFront, MessageCircle, Sparkles, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";

const ICON_WRAP =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-white shadow-[0_8px_24px_rgba(99,91,255,0.3)] sm:h-14 sm:w-14 sm:rounded-xl";

const actions = [
  {
    href: "/vehicles",
    titleKey: "heroBelowBrowseTitle" as const,
    descKey: "heroBelowBrowseDesc" as const,
    icon: CarFront,
  },
  {
    href: "/brands",
    titleKey: "heroBelowBrandsTitle" as const,
    descKey: "heroBelowBrandsDesc" as const,
    icon: Sparkles,
  },
  {
    href: "/vehicles?featured=1",
    titleKey: "heroBelowBestSellersTitle" as const,
    descKey: "heroBelowBestSellersDesc" as const,
    icon: TrendingUp,
  },
  {
    href: "/contact",
    titleKey: "heroBelowEnquireTitle" as const,
    descKey: "heroBelowEnquireDesc" as const,
    icon: MessageCircle,
  },
] as const;

export function HomeHeroBelowSearch() {
  const t = useTranslations("home");

  return (
    <section className="home-section home-section--first">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid grid-cols-2 items-stretch gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {actions.map(({ href, titleKey, descKey, icon: Icon }) => (
            <Link
              key={titleKey}
              href={href}
              className="hero-glass-card hero-glass-card-glow group relative flex h-full min-h-[8.5rem] flex-col rounded-2xl p-4 sm:min-h-[11rem] sm:p-6"
            >
              <div className={ICON_WRAP}>
                <Icon className="h-4 w-4 sm:h-6 sm:w-6" strokeWidth={2} />
              </div>

              <h3 className="relative z-10 mt-3 line-clamp-2 font-display text-[0.9375rem] font-bold leading-snug text-brand-navy sm:mt-5 sm:text-lg">
                {t(titleKey)}
              </h3>
              <p className="relative z-10 mt-1 line-clamp-2 text-[0.8125rem] leading-snug text-muted sm:mt-1.5 sm:text-sm">
                {t(descKey)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
