import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

export function Select({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"select">) {
  return (
    <select
      className={cn(
        "h-10 rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
