"use client";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type HomeBrandCardData = {
  slug: string;
  name: string;
  description: string;
  country: string;
  modelCount: number;
  logoSrc?: string;
  logoClassName: string;
  href: string;
};

export function HomeBrandCards({
  brands,
  variant = "home",
}: {
  brands: HomeBrandCardData[];
  variant?: "home" | "page";
}) {
  const t = useTranslations("home");
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const scroll = useCallback((dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-brand-card]");
    const step = card ? card.offsetWidth + 16 : 260;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  if (variant === "page") {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {brands.map((brand) => (
          <PageCard key={brand.slug} brand={brand} />
        ))}
      </div>
    );
  }

  return (
    <div className="relative mt-8">
      {canScrollLeft && (
        <button
          type="button"
          onClick={() => scroll(-1)}
          className="absolute -left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-brand-navy shadow-md transition-all hover:border-accent hover:text-accent sm:-left-4"
          aria-label="Scroll left"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      )}

      <div
        ref={trackRef}
        className="-mx-4 flex gap-3 overflow-x-auto scroll-smooth px-4 scrollbar-none sm:-mx-0 sm:gap-4 sm:px-0"
      >
        {brands.map((brand) => (
          <Link
            key={brand.slug}
            href={brand.href}
            data-brand-card
            className="brand-rail hero-glass-card hero-glass-card-glow group relative flex shrink-0 basis-[9rem] flex-col items-center gap-2.5 rounded-xl px-4 py-4 sm:basis-[12rem] sm:gap-3 sm:rounded-2xl sm:px-6 sm:py-6"
          >
            <span
              className="absolute bottom-3 left-0 top-3 w-[3px] rounded-full bg-accent sm:bottom-3.5 sm:top-3.5"
              aria-hidden
            />

            <div className="flex h-10 w-full items-center justify-center sm:h-12">
              {brand.logoSrc ? (
                <Image
                  src={brand.logoSrc}
                  alt={brand.name}
                  width={160}
                  height={64}
                  unoptimized
                  className={brand.logoClassName}
                />
              ) : (
                <span className="font-display text-lg font-extrabold tracking-tight text-brand-navy">
                  {brand.name}
                </span>
              )}
            </div>

            <p className="text-sm font-medium text-muted">
              {t("brandsModelCount", { count: brand.modelCount })}
            </p>

            <span
              className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-accent/10 text-accent opacity-0 transition-all duration-200 group-hover:opacity-100 sm:bottom-4 sm:right-4"
              aria-hidden
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>

      {canScrollRight && (
        <button
          type="button"
          onClick={() => scroll(1)}
          className="absolute -right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-brand-navy shadow-md transition-all hover:border-accent hover:text-accent sm:-right-4"
          aria-label="Scroll right"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

function PageCard({ brand }: { brand: HomeBrandCardData }) {
  const t = useTranslations("brands");
  return (
    <Link
      href={brand.href}
      className="brand-rail hero-glass-card hero-glass-card-glow group relative flex flex-col items-center gap-3 rounded-2xl px-6 py-6"
    >
      <div className="flex h-12 w-full items-center justify-center">
        {brand.logoSrc ? (
          <Image
            src={brand.logoSrc}
            alt={brand.name}
            width={200}
            height={80}
            unoptimized
            className={brand.logoClassName}
          />
        ) : (
          <span className="font-display text-xl font-extrabold tracking-tight text-brand-navy">
            {brand.name}
          </span>
        )}
      </div>
      <p className="text-sm font-medium text-muted">
        {t("vehicleCount", { count: brand.modelCount })}
      </p>
    </Link>
  );
}
