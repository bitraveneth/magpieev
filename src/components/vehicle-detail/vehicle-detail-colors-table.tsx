"use client";

import { VehicleDetailColorPicker } from "@/components/vehicle-detail/vehicle-detail-color-picker";
import { colorToHex } from "@/lib/color-swatches";
import { cn } from "@/lib/cn";
import type { VehicleColorOption } from "@/types/vehicle";
import { useMemo } from "react";
import { useTranslations } from "next-intl";

export function VehicleDetailColorsTable({ colors }: { colors: VehicleColorOption[] }) {
  const t = useTranslations("vehicles");

  const rows = useMemo(() => {
    const seen = new Set<string>();
    return colors.filter((c) => {
      const ext = c.exterior.trim();
      if (!ext || ext === "—") return false;
      const key = `${ext}::${c.interior.trim()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [colors]);

  if (!rows.length) return null;

  return (
    <div className="space-y-8">
      <VehicleDetailColorPicker colors={colors} variant="panel" showPricing />

      <div>
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-navy">
          {t("colorCombinationsPick")}
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl ring-1 ring-border">
          <table className="w-full min-w-[24rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-background text-xs font-bold uppercase tracking-wider text-muted">
                <th className="px-4 py-3 sm:px-5">{t("exteriorColor")}</th>
                <th className="px-4 py-3 sm:px-5">{t("interiorColor")}</th>
                <th className="px-4 py-3 sm:px-5">{t("detailGuidePrice")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={`${row.exterior}-${row.interior}-${i}`}
                  className={cn(
                    "border-b border-border/80",
                    i % 2 === 0 ? "bg-surface" : "bg-background/50"
                  )}
                >
                  <td className="px-4 py-3.5 sm:px-5">
                    <span className="inline-flex items-center gap-2 font-semibold text-brand-navy">
                      <span
                        className="h-4 w-4 shrink-0 rounded-full ring-1 ring-border"
                        style={{ backgroundColor: colorToHex(row.exterior) }}
                        aria-hidden
                      />
                      {row.exterior}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 sm:px-5">
                    <span className="inline-flex items-center gap-2 text-brand-navy">
                      <span
                        className="h-4 w-4 shrink-0 rounded-full ring-1 ring-border"
                        style={{ backgroundColor: colorToHex(row.interior) }}
                        aria-hidden
                      />
                      {row.interior}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-brand-navy sm:px-5">
                    {row.guidePriceRmb ? `¥${row.guidePriceRmb.toLocaleString()}` : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
