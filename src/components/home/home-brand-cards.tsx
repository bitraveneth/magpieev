"use client";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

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

const ACCENT = ["from-accent/20", "from-brand-navy/15", "from-emerald-500/15"] as const;

export function HomeBrandCards({
  brands,
  variant = "home",
}: {
  brands: HomeBrandCardData[];
  variant?: "home" | "page";
}) {
  const tHome = useTranslations("home");
  const tBrands = useTranslations("brands");
  const gridRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = gridRef.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isPage = variant === "page";

  return (
    <div
      ref={gridRef}
      className={cn(
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        isPage ? "gap-4 sm:gap-5 lg:gap-6" : "mt-6 gap-3.5 sm:gap-4"
      )}
    >
      {brands.map((brand, index) => (
        <Link
          key={brand.slug}
          href={brand.href}
          className={cn(
            "brand-card group relative flex flex-col overflow-hidden border border-zinc-200/90 bg-white transition-[transform,box-shadow,border-color] duration-300 ease-out",
            isPage
              ? "rounded-2xl p-5 shadow-[0_4px_20px_rgba(10,37,64,0.06)] sm:p-6 hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(99,91,255,0.14)]"
              : "rounded-xl p-4 shadow-[0_2px_12px_rgba(10,37,64,0.04)] sm:p-5 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(99,91,255,0.12)]",
            "hover:border-accent/35",
            visible ? "brand-card--visible" : "brand-card--hidden"
          )}
          style={{ transitionDelay: visible ? `${index * 90}ms` : "0ms" }}
        >
          <span
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100",
              ACCENT[index % ACCENT.length]
            )}
            aria-hidden
          />

          <div className="flex items-center justify-between gap-1.5">
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-full bg-zinc-100 font-semibold uppercase tracking-wide text-zinc-600",
                isPage ? "px-2 py-0.5 text-[0.625rem]" : "px-1.5 py-px text-[0.5625rem]"
              )}
            >
              <MapPin
                className={cn("shrink-0 text-accent", isPage ? "h-2.5 w-2.5" : "h-2 w-2")}
                aria-hidden
              />
              {brand.country}
            </span>
            <span className="font-display text-lg font-extrabold leading-none text-zinc-200 transition-colors duration-300 group-hover:text-accent/25">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div
            className={cn(
              "flex items-center justify-center px-1",
              isPage
                ? "mt-4 min-h-[5rem] sm:min-h-[5.5rem]"
                : "mt-3 min-h-[4.25rem] sm:min-h-[4.5rem]"
            )}
          >
            {brand.logoSrc ? (
              <Image
                src={brand.logoSrc}
                alt={brand.name}
                width={320}
                height={120}
                unoptimized
                className={brand.logoClassName}
              />
            ) : (
              <span className="font-display text-lg font-extrabold tracking-tight text-brand-navy">
                {brand.name}
              </span>
            )}
          </div>

          <p
            className={cn(
              "line-clamp-2 text-zinc-500",
              isPage ? "mt-3 text-sm leading-relaxed" : "mt-2.5 text-[0.8125rem] leading-snug"
            )}
          >
            {brand.description}
          </p>

          <div
            className={cn(
              "flex items-center justify-between gap-2 border-t border-zinc-100",
              isPage ? "mt-4 pt-4" : "mt-3 pt-3"
            )}
          >
            <span
              className={cn(
                "rounded-full bg-accent/10 font-bold text-accent",
                isPage ? "px-3 py-1 text-xs" : "px-2.5 py-0.5 text-[0.6875rem]"
              )}
            >
              {isPage
                ? tBrands("vehicleCount", { count: brand.modelCount })
                : tHome("brandsModelCount", { count: brand.modelCount })}
            </span>
            <span
              className={cn(
                "inline-flex items-center font-semibold text-brand-navy transition-[gap,color] duration-300 group-hover:text-accent",
                isPage ? "gap-1 text-sm group-hover:gap-2" : "gap-0.5 text-xs group-hover:gap-1.5"
              )}
            >
              {isPage ? tBrands("viewRange") : tHome("brandsExplore")}
              <ArrowUpRight
                className={cn(
                  "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                  isPage ? "h-4 w-4" : "h-3.5 w-3.5"
                )}
                aria-hidden
              />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
