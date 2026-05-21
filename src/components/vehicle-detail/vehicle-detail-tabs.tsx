"use client";

import { cn } from "@/lib/cn";
import { useState, type ReactNode } from "react";

export type VehicleDetailTabItem = {
  id: string;
  label: string;
  content: ReactNode;
};

export function VehicleDetailTabs({ items }: { items: VehicleDetailTabItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  if (!items.length) return null;

  const panel = items.find((item) => item.id === active)?.content;

  return (
    <div className="border-t border-border">
      <div
        role="tablist"
        aria-label="Vehicle details"
        className="flex flex-wrap gap-2 bg-background/60 px-6 py-4 sm:px-8"
      >
        {items.map((item) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`tab-panel-${item.id}`}
              id={`tab-${item.id}`}
              onClick={() => setActive(item.id)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                selected
                  ? "bg-accent text-white shadow-[0_2px_10px_rgba(99,91,255,0.35)]"
                  : "bg-surface text-muted ring-1 ring-border hover:text-brand-navy"
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`tab-panel-${active}`}
        aria-labelledby={`tab-${active}`}
        className="px-6 py-8 sm:px-8 sm:py-10"
      >
        {panel}
      </div>
    </div>
  );
}
