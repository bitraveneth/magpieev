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
    <article className="flex flex-col items-center rounded-2xl bg-zinc-50 px-4 py-5 text-center ring-1 ring-zinc-100">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-accent shadow-sm ring-1 ring-zinc-100">
        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
      </span>
      <p className="mt-3 text-[0.6875rem] font-medium uppercase tracking-wide text-zinc-500">
        {label}
      </p>
      <p className="mt-1 font-display text-base font-bold leading-tight text-brand-navy">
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
