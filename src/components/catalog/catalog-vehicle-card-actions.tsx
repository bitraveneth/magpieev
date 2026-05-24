"use client";

import { cn } from "@/lib/cn";
import { GitCompare, Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

export function CatalogVehicleCardActions({
  vehicleSlug,
  layout = "stack",
}: {
  vehicleSlug: string;
  layout?: "stack" | "inline";
}) {
  const t = useTranslations("vehicles");
  const [saved, setSaved] = useState(false);
  const [inCompare, setInCompare] = useState(false);
  const inline = layout === "inline";

  return (
    <div
      className={cn(
        "vehicle-card-actions absolute z-10 flex gap-1.5",
        inline ? "right-2.5 bottom-2.5 sm:right-3 sm:bottom-3" : "right-2.5 bottom-2.5 flex-col sm:right-3 sm:bottom-3"
      )}
    >
      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setSaved((value) => !value);
        }}
        className={cn(
          "flex items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200",
          inline ? "h-7 w-7" : "h-8 w-8",
          saved
            ? "border-rose-200/80 bg-rose-500/95 text-white shadow-[0_4px_12px_rgba(244,63,94,0.35)]"
            : "border-white/70 bg-white/92 text-brand-navy shadow-sm hover:border-rose-200 hover:bg-white hover:text-rose-500"
        )}
        aria-pressed={saved}
        aria-label={saved ? t("cardSaved") : t("cardSave")}
        data-vehicle-slug={vehicleSlug}
      >
        <Heart
          className={cn(inline ? "h-3 w-3" : "h-3.5 w-3.5", saved && "fill-current")}
          strokeWidth={2.25}
          aria-hidden
        />
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setInCompare((value) => !value);
        }}
        className={cn(
          "flex items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200",
          inline ? "h-7 w-7" : "h-8 w-8",
          inCompare
            ? "border-accent/40 bg-accent text-white shadow-[0_4px_12px_rgba(99,91,255,0.35)]"
            : "border-white/70 bg-white/92 text-brand-navy shadow-sm hover:border-accent/30 hover:bg-white hover:text-accent"
        )}
        aria-pressed={inCompare}
        aria-label={inCompare ? t("cardInCompare") : t("cardCompare")}
        data-vehicle-slug={vehicleSlug}
        data-compare-action="toggle"
      >
        <GitCompare className={cn(inline ? "h-3 w-3" : "h-3.5 w-3.5")} strokeWidth={2.25} aria-hidden />
      </button>
    </div>
  );
}
