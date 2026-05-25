import { cn } from "@/lib/cn";
import type { Vehicle } from "@/types/vehicle";
import { getTranslations } from "next-intl/server";
import {
  Battery,
  Calendar,
  Car,
  Gauge,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

function FeatureCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <article className="flex flex-col items-center rounded-xl bg-zinc-50 px-3 py-4 text-center ring-1 ring-zinc-100 sm:rounded-2xl sm:px-4 sm:py-5">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-accent shadow-sm ring-1 ring-zinc-100 sm:h-11 sm:w-11">
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} aria-hidden />
      </span>
      <p className="mt-2.5 text-[0.625rem] font-medium uppercase tracking-wide text-zinc-500 sm:mt-3 sm:text-[0.6875rem]">
        {label}
      </p>
      <p className="mt-0.5 font-display text-[0.9375rem] font-bold leading-tight text-brand-navy sm:mt-1 sm:text-base">
        {value}
      </p>
    </article>
  );
}

export async function VehicleDetailHighlights({
  vehicle,
  brandName,
  className,
}: {
  vehicle: Vehicle;
  brandName: string;
  className?: string;
}) {
  const t = await getTranslations("vehicles");
  const { specs } = vehicle;

  const items = [
    { icon: Calendar, label: t("year"), value: String(specs.year) },
    { icon: Gauge, label: t("range"), value: `${specs.rangeKm} km` },
    { icon: Battery, label: t("battery"), value: `${specs.batteryKwh} kWh` },
    { icon: Zap, label: t("power"), value: `${specs.powerKw} kW` },
    { icon: Car, label: t("bodyType"), value: t(`body_${specs.bodyType}`) },
    { icon: Users, label: t("seats"), value: String(specs.seats) },
  ];

  return (
    <section className={className} aria-labelledby="vehicle-features-heading">
      <h2
        id="vehicle-features-heading"
        className="font-display text-lg font-extrabold tracking-tight text-brand-navy sm:text-xl"
      >
        {t("detailHighlights")}
      </h2>
      <div className={cn("mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6")}>
        {items.map((item) => (
          <FeatureCard key={item.label} {...item} />
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-zinc-500 sm:text-left">
        {brandName} · {t(`drivetrain_${specs.drivetrain}`)} · {t("detailElectricOnly")}
      </p>
    </section>
  );
}
