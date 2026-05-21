"use client";

import { Card } from "@/components/ui/card";
import { colorToHex, isLightColor } from "@/lib/color-swatches";
import { cn } from "@/lib/cn";
import type { VehicleColorOption } from "@/types/vehicle";
import { Check } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

function ColorSwatch({
  hex,
  label,
  selected,
  onClick,
}: {
  hex: string;
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  const light = isLightColor(hex);
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className={cn(
        "relative h-12 w-12 shrink-0 rounded-full border-2 transition-all",
        light ? "border-zinc-300" : "border-zinc-600",
        selected
          ? "ring-2 ring-accent ring-offset-2 ring-offset-surface scale-105"
          : "hover:scale-105 opacity-90 hover:opacity-100"
      )}
      style={{ backgroundColor: hex }}
    >
      {selected && (
        <span className="absolute inset-0 flex items-center justify-center">
          <Check
            className={cn("h-5 w-5", light ? "text-zinc-800" : "text-white")}
            strokeWidth={3}
          />
        </span>
      )}
    </button>
  );
}

export function ColorPicker({
  colors,
  className,
}: {
  colors: VehicleColorOption[];
  className?: string;
}) {
  const t = useTranslations("vehicles");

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

  if (!colors.length) return null;

  return (
    <Card className={cn(className)} padding>
      <h2 className="font-display text-xl font-bold text-brand-navy">
        {t("colorsTitle")}
      </h2>
      <p className="mt-1 text-sm text-muted">{t("colorsSubtitle")}</p>

      {exteriors.length > 0 && (
        <div className="mt-8">
          <p className="text-sm font-medium text-foreground">{t("exteriorColor")}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {exteriors.map(({ name, hex }) => (
              <ColorSwatch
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
          <p className="mt-3 text-sm text-muted">{exterior}</p>
        </div>
      )}

      {interiorsForExterior.length > 0 && (
        <div className="mt-8 border-t border-border pt-8">
          <p className="text-sm font-medium text-foreground">{t("interiorColor")}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {interiorsForExterior.map(({ name, hex }) => (
              <ColorSwatch
                key={name}
                hex={hex}
                label={name}
                selected={effectiveInterior === name}
                onClick={() => setInterior(name)}
              />
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">{effectiveInterior}</p>
        </div>
      )}

      {selected && (
        <div className="mt-8 flex flex-col gap-1 rounded-lg bg-surface-elevated px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {t("selectedColor")}
            </p>
            <p className="mt-1 font-medium text-foreground">
              {selected.exterior} · {selected.interior}
            </p>
          </div>
          {selected.fcaPriceRmb ? (
            <p className="font-display text-lg font-semibold text-foreground">
              ¥{selected.fcaPriceRmb.toLocaleString()}
            </p>
          ) : null}
        </div>
      )}
    </Card>
  );
}
