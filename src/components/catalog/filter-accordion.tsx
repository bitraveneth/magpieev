"use client";

import { cn } from "@/lib/cn";
import { ChevronDown } from "lucide-react";
import { useState, type ReactNode } from "react";

export function FilterAccordion({
  title,
  disabled = false,
  defaultOpen = false,
  children,
}: {
  title: string;
  disabled?: boolean;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border">
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setOpen((o) => !o)}
        className={cn(
          "flex w-full items-center justify-between py-5 text-left text-sm font-semibold transition-colors",
          disabled
            ? "cursor-not-allowed text-muted/60"
            : "text-brand-navy hover:text-accent"
        )}
      >
        <span>{title}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 transition-transform",
            open && !disabled && "rotate-180",
            disabled && "opacity-40"
          )}
        />
      </button>
      {open && !disabled && (
        <div className="space-y-0.5 pb-5">{children}</div>
      )}
    </div>
  );
}
