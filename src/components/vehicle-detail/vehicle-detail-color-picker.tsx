"use client";

import { colorToHex, isLightColor } from "@/lib/color-swatches";
import { cn } from "@/lib/cn";
import type { VehicleColorOption } from "@/types/vehicle";
import { Check } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

function ColorSwatchButton({
  hex,
  label,
  selected,
  onClick,
  compact,
}: {
  hex: string;
  label: string;
  selected: boolean;
  onClick: () => void;
  compact?: boolean;
}) {
  const light = isLightColor(hex);
  const size = compact
    ? "h-12 w-12 sm:h-14 sm:w-14"
    : "h-11 w-11 sm:h-12 sm:w-12";

  if (compact) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={selected}
        title={label}
        className="flex w-full min-w-0 flex-col items-center gap-2 rounded-xl p-1 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span
          className={cn(
            "relative shrink-0 rounded-full border-2 shadow-sm",
            size,
            light ? "border-zinc-300" : "border-zinc-600/70",
            selected
              ? "ring-[3px] ring-accent ring-offset-2 ring-offset-background"
              : "opacity-85 hover:opacity-100"
          )}
          style={{ backgroundColor: hex }}
        >
          {selected ? (
            <span className="absolute inset-0 flex items-center justify-center">
              <Check
                className={cn("h-4 w-4 sm:h-5 sm:w-5", light ? "text-zinc-800" : "text-white")}
                strokeWidth={3}
              />
            </span>
          ) : null}
        </span>
        <span
          className={cn(
            "w-full text-center text-[0.6875rem] font-semibold leading-tight text-brand-navy sm:text-xs",
            selected ? "opacity-100" : "opacity-75"
          )}
        >
          {label}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      title={label}
      className="group flex flex-col items-center gap-2 rounded-xl p-1 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span
        className={cn(
          "relative rounded-full border-2 shadow-sm",
          size,
          light ? "border-zinc-300" : "border-zinc-600/80",
          selected
            ? "ring-[3px] ring-accent ring-offset-2 ring-offset-background"
            : "opacity-85 group-hover:opacity-100"
        )}
        style={{ backgroundColor: hex }}
      >
        {selected ? (
          <span className="absolute inset-0 flex items-center justify-center">
            <Check
              className={cn("h-5 w-5", light ? "text-zinc-800" : "text-white")}
              strokeWidth={3}
            />
          </span>
        ) : null}
      </span>
      <span className="max-w-[5.5rem] text-center text-[0.6875rem] font-semibold leading-tight text-brand-navy sm:text-xs">
        {label}
      </span>
    </button>
  );
}

export function VehicleDetailColorPicker({
  colors,
  className,
  showPricing = false,
  variant = "panel",
}: {
  colors: VehicleColorOption[];
  className?: string;
  showPricing?: boolean;
  variant?: "sidebar" | "panel";
}) {
  const t = useTranslations("vehicles");
  const compact = variant === "sidebar";

  const exteriors = useMemo(() => {
    const seen = new Map<string, string>();
    for (const c of colors) {
      const e = c.exterior.trim();
      if (e && e !== "—" && !seen.has(e)) seen.set(e, colorToHex(e));
    }
    return [...seen.entries()].map(([name, hex]) => ({ name, hex }));
  }, [colors]);

  const [exterior, setExterior] = useState(exteriors[0]?.name ?? "");

  const interiorsForExterior = useMemo(() => {
    const seen = new Map<string, string>();
    for (const c of colors) {
      if (c.exterior.trim() !== exterior) continue;
      const i = c.interior.trim();
      if (i && i !== "—" && !seen.has(i)) seen.set(i, colorToHex(i));
    }
    return [...seen.entries()].map(([name, hex]) => ({ name, hex }));
  }, [colors, exterior]);

  const [interior, setInterior] = useState("");

  const effectiveInterior =
    interiorsForExterior.find((i) => i.name === interior)?.name ??
    interiorsForExterior[0]?.name ??
    "";

  const selected = useMemo(
    () =>
      colors.find(
        (c) =>
          c.exterior.trim() === exterior &&
          c.interior.trim() === effectiveInterior
      ) ?? colors[0],
    [colors, exterior, effectiveInterior]
  );

  if (!colors.length || !exteriors.length) return null;

  if (compact) {
    return (
      <div className={cn("vehicle-detail-color-picker shrink-0", className)}>
        <p className="text-sm font-semibold text-brand-navy">{t("detailChooseColour")}</p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {exteriors.map(({ name, hex }) => (
            <button
              key={name}
              type="button"
              title={name}
              aria-pressed={exterior === name}
              onClick={() => {
                setExterior(name);
                setInterior("");
              }}
              className={cn(
                "relative h-11 w-11 rounded-full border-2 shadow-sm transition sm:h-12 sm:w-12",
                isLightColor(hex) ? "border-zinc-300" : "border-zinc-600/60",
                exterior === name
                  ? "ring-2 ring-accent ring-offset-2"
                  : "opacity-80 hover:opacity-100"
              )}
              style={{ backgroundColor: hex }}
            >
              {exterior === name ? (
                <span className="absolute inset-0 flex items-center justify-center">
                  <Check
                    className={cn(
                      "h-4 w-4",
                      isLightColor(hex) ? "text-zinc-800" : "text-white"
                    )}
                    strokeWidth={3}
                  />
                </span>
              ) : null}
            </button>
          ))}
        </div>
        <p className="mt-2.5 text-sm text-zinc-600">
          {t("detailSelectedColour", { colour: exterior })}
        </p>
      </div>
    );
  }

  const extHex = colorToHex(exterior);
  const intHex = colorToHex(effectiveInterior || exterior);

  return (
    <div
      className={cn(
        "vehicle-detail-color-picker space-y-5 sm:space-y-6",
        "rounded-2xl bg-background p-5 ring-1 ring-border sm:p-6",
        className
      )}
    >
      <div
        className="relative min-h-[8rem] shrink-0 overflow-hidden rounded-xl ring-1 ring-border"
        style={{
          background: `linear-gradient(145deg, ${extHex} 0%, ${extHex} 48%, ${intHex} 100%)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/10 to-transparent" />
        <div className="relative flex h-full min-h-[inherit] flex-col justify-end px-4 py-3">
          <p className="text-[0.6rem] font-bold uppercase tracking-wider text-white/70">
            {t("selectedColor")}
          </p>
          <p className="truncate font-display text-lg font-extrabold leading-tight text-white">
            {exterior}
          </p>
          {effectiveInterior && effectiveInterior !== "—" ? (
            <p className="truncate text-xs font-medium text-white/90">
              {effectiveInterior}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-navy">
          {t("detailChooseColour")}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-2 gap-y-4">
          {exteriors.map(({ name, hex }) => (
            <ColorSwatchButton
              key={name}
              hex={hex}
              label={name}
              selected={exterior === name}
              onClick={() => {
                setExterior(name);
                setInterior("");
              }}
            />
          ))}
        </div>
      </div>

      {interiorsForExterior.length > 1 ? (
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-navy">
            {t("detailChooseInterior")}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-2 gap-y-4">
            {interiorsForExterior.map(({ name, hex }) => (
              <ColorSwatchButton
                key={name}
                hex={hex}
                label={name}
                selected={effectiveInterior === name}
                onClick={() => setInterior(name)}
              />
            ))}
          </div>
        </div>
      ) : null}

      {showPricing && selected?.guidePriceRmb ? (
        <div className="border-t border-border pt-3 text-sm">
          <p>
            <span className="text-muted">{t("detailGuidePrice")}: </span>
            <span className="font-semibold text-brand-navy">
              ¥{selected.guidePriceRmb.toLocaleString()}
            </span>
          </p>
        </div>
      ) : null}
    </div>
  );
}
