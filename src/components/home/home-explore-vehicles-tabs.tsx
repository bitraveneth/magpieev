"use client";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { HomeVehicleListKind } from "@/lib/home-vehicle-lists";
import { ArrowRight } from "lucide-react";
import { useState, type ReactNode } from "react";

type ExploreTab = {
  id: HomeVehicleListKind;
  label: string;
  viewAllLabel: string;
  href: string;
  content: ReactNode;
};

export function HomeExploreVehiclesTabs({
  title,
  tabs,
}: {
  title: string;
  tabs: ExploreTab[];
}) {
  const [active, setActive] = useState<HomeVehicleListKind>(tabs[0]?.id ?? "featured");
  const activeTab = tabs.find((tab) => tab.id === active) ?? tabs[0];

  if (!activeTab) return null;

  return (
    <>
      <div className="mb-6 flex flex-col items-center sm:mb-8">
        <h2 className="text-center text-brand-navy">
          {title}
        </h2>
      </div>

      <div
        role="tablist"
        aria-label={title}
        className="flex flex-wrap justify-center gap-1.5 sm:gap-2"
      >
        {tabs.map((tab) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`explore-tab-panel-${tab.id}`}
              id={`explore-tab-${tab.id}`}
              onClick={() => setActive(tab.id)}
              className={cn(
                "rounded-full px-3 py-1.5 text-[0.8125rem] font-semibold transition-all duration-200 sm:px-4 sm:py-2 sm:text-sm",
                selected
                  ? "bg-accent text-white shadow-[0_4px_14px_rgba(99,91,255,0.35)] ring-1 ring-accent/20"
                  : "bg-surface/80 text-muted ring-1 ring-border/70 hover:text-brand-navy hover:ring-accent/20"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        key={activeTab.id}
        role="tabpanel"
        id={`explore-tab-panel-${activeTab.id}`}
        aria-labelledby={`explore-tab-${activeTab.id}`}
        className="home-explore-panel mt-5 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-5"
      >
        {activeTab.content}
      </div>

      <div className="mt-8 flex justify-center sm:mt-10">
        <Link
          href={activeTab.href}
          className="group inline-flex items-center gap-2.5 rounded-full border border-transparent bg-accent px-6 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(99,91,255,0.32)] transition-all duration-200 hover:gap-3 hover:bg-accent-hover hover:shadow-[0_10px_30px_rgba(99,91,255,0.4)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent/40 sm:px-7 sm:py-3.5 sm:text-[0.9375rem]"
        >
          {activeTab.viewAllLabel}
          <ArrowRight
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
            strokeWidth={2.5}
            aria-hidden
          />
        </Link>
      </div>
    </>
  );
}
