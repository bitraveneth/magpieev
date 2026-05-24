"use client";

import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import { Car, Globe2, MapPin, Users, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type StatConfig = {
  value: number;
  suffix?: string;
  icon: LucideIcon;
  labelKey:
    | "trustClientsLabel"
    | "trustContinentsLabel"
    | "trustCountriesLabel"
    | "trustModelsLabel";
};

function buildHeroStat(): StatConfig {
  return { value: 10000, suffix: "+", icon: Users, labelKey: "trustClientsLabel" };
}

function buildSecondaryStats(modelCount: number): StatConfig[] {
  return [
    { value: 5, icon: Globe2, labelKey: "trustContinentsLabel" },
    { value: 40, suffix: "+", icon: MapPin, labelKey: "trustCountriesLabel" },
    { value: modelCount, icon: Car, labelKey: "trustModelsLabel" },
  ];
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function countUpDuration(target: number) {
  if (target >= 1000) return 2200;
  return Math.min(1600, Math.max(900, target * 28));
}

function useCountUp(target: number, active: boolean, delay = 0, duration?: number) {
  const [value, setValue] = useState(0);
  const ms = duration ?? countUpDuration(target);

  useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setValue(target);
      return;
    }

    let start: number | null = null;
    let frame = 0;
    let delayTimer: ReturnType<typeof setTimeout> | undefined;

    const run = () => {
      const step = (ts: number) => {
        if (start === null) start = ts;
        const progress = Math.min((ts - start) / ms, 1);
        setValue(Math.round(easeOutCubic(progress) * target));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    if (delay > 0) {
      delayTimer = setTimeout(run, delay);
    } else {
      run();
    }

    return () => {
      if (delayTimer) clearTimeout(delayTimer);
      cancelAnimationFrame(frame);
    };
  }, [active, target, delay, ms]);

  return value;
}

function formatDisplay(value: number, count: number, suffix = "") {
  return value >= 1000
    ? `${count.toLocaleString("en-US")}${suffix}`
    : `${count}${suffix}`;
}

function TrustStat({
  value,
  suffix = "",
  label,
  icon: Icon,
  active,
  index,
  variant,
}: {
  value: number;
  suffix?: string;
  label: string;
  icon: LucideIcon;
  active: boolean;
  index: number;
  variant: "hero" | "secondary";
}) {
  const isHero = variant === "hero";
  const countDelay = isHero ? 80 : 520 + (index - 1) * 200;
  const count = useCountUp(value, active, countDelay, countUpDuration(value));
  const display = formatDisplay(value, count, suffix);

  if (isHero) {
    return (
      <div className="trust-stat trust-stat--hero" data-trust-index={index}>
        <div className="trust-stat__hero-row">
          <span className="trust-stat__icon trust-stat__icon--hero shrink-0" aria-hidden>
            <Icon className="trust-stat__icon-svg" strokeWidth={2} />
          </span>
          <p
            className={cn(
              "trust-stat__value trust-stat__value--hero font-display tabular-nums",
              active && "trust-stat__value--animate"
            )}
            aria-label={`${display} ${label}`}
          >
            {display}
          </p>
        </div>
        <p className="trust-stat__label trust-stat__label--hero">{label}</p>
      </div>
    );
  }

  return (
    <div className="trust-stat trust-stat--secondary" data-trust-index={index}>
      <span className="trust-stat__icon trust-stat__icon--secondary shrink-0" aria-hidden>
        <Icon className="trust-stat__icon-svg" strokeWidth={2} />
      </span>
      <div className="trust-stat__secondary-body min-w-0">
        <p
          className={cn(
            "trust-stat__value trust-stat__value--secondary font-display tabular-nums",
            active && "trust-stat__value--animate"
          )}
          aria-label={`${display} ${label}`}
        >
          {display}
        </p>
        <p className="trust-stat__label trust-stat__label--secondary">{label}</p>
      </div>
    </div>
  );
}

export function TrustStatsAnimated({
  modelCount,
  layout = "card",
}: {
  modelCount: number;
  layout?: "card" | "split";
}) {
  const t = useTranslations("home");
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const heroStat = buildHeroStat();
  const secondaryStats = buildSecondaryStats(modelCount);
  const isSplit = layout === "split";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const statsBody = (
    <>
      <h3 className="trust-stats__title">{t("trustEyebrow")}</h3>

      <div className="trust-stats__hero">
        <TrustStat
          index={0}
          value={heroStat.value}
          suffix={heroStat.suffix}
          icon={heroStat.icon}
          label={t(heroStat.labelKey)}
          active={active}
          variant="hero"
        />
      </div>

      <div className="trust-stats__row" role="list">
        {secondaryStats.map((stat, i) => (
          <div key={stat.labelKey} className="trust-stats__cell" role="listitem">
            <TrustStat
              index={i + 1}
              value={stat.value}
              suffix={stat.suffix}
              icon={stat.icon}
              label={t(stat.labelKey)}
              active={active}
              variant="secondary"
            />
          </div>
        ))}
      </div>
    </>
  );

  if (isSplit) {
    return (
      <div
        ref={ref}
        className={cn("trust-stats", active && "trust-stats--active")}
      >
        <div className="trust-stats__card hero-glass-card hero-glass-card-glow rounded-3xl">
          {statsBody}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={cn(
        "trust-stats trust-stats--legacy mx-auto mt-8 max-w-2xl sm:mt-10",
        active && "trust-stats--active"
      )}
    >
      <div className="trust-stats__card hero-glass-card hero-glass-card-glow overflow-hidden rounded-2xl">
        {statsBody}
      </div>
    </div>
  );
}
