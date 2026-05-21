"use client";

import { cn } from "@/lib/cn";
import { CarFront, Globe2, MapPin, Users, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

type StatConfig = {
  value: number;
  suffix?: string;
  labelKey:
    | "trustClientsLabel"
    | "trustContinentsLabel"
    | "trustCountriesLabel"
    | "trustModelsLabel";
  icon: LucideIcon;
};

function buildStats(modelCount: number): StatConfig[] {
  return [
    { value: 10000, suffix: "+", labelKey: "trustClientsLabel", icon: Users },
    { value: 5, labelKey: "trustContinentsLabel", icon: Globe2 },
    { value: 40, suffix: "+", labelKey: "trustCountriesLabel", icon: MapPin },
    { value: modelCount, labelKey: "trustModelsLabel", icon: CarFront },
  ];
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function useCountUp(target: number, active: boolean, duration = 2000) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setValue(target);
      return;
    }

    let start: number | null = null;
    let frame = 0;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setValue(Math.round(easeOutCubic(progress) * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, target, duration]);

  return value;
}

function TrustStatCard({
  value,
  suffix = "",
  label,
  icon: Icon,
  active,
  index,
}: {
  value: number;
  suffix?: string;
  label: string;
  icon: LucideIcon;
  active: boolean;
  index: number;
}) {
  const count = useCountUp(value, active, value >= 1000 ? 2000 : 1200);
  const display =
    value >= 1000
      ? `${count.toLocaleString("en-US")}${suffix}`
      : `${count}${suffix}`;

  return (
    <div
      className="trust-stat-item hero-glass-card hero-glass-card-glow group relative flex flex-col items-center gap-4 rounded-2xl p-6 text-center sm:gap-5 sm:p-8"
      data-trust-index={index}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white shadow-[0_8px_24px_rgba(99,91,255,0.32)] sm:h-14 sm:w-14">
        <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.75} aria-hidden />
      </div>
      <p
        className="trust-stat-number font-display font-extrabold tracking-[-0.04em] text-brand-navy"
        aria-label={`${display} ${label}`}
      >
        <span className="tabular-nums">{display}</span>
      </p>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
        {label}
      </p>
    </div>
  );
}

export function TrustStatsAnimated({ modelCount }: { modelCount: number }) {
  const t = useTranslations("home");
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const stats = buildStats(modelCount);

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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "trust-stats-row mt-8 sm:mt-10",
        active && "trust-stats-row--active"
      )}
    >
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <TrustStatCard
            key={stat.labelKey}
            index={i}
            value={stat.value}
            suffix={stat.suffix}
            label={t(stat.labelKey)}
            icon={stat.icon}
            active={active}
          />
        ))}
      </div>
    </div>
  );
}
