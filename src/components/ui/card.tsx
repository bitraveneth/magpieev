import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Card({
  className,
  children,
  as: Tag = "div",
  padding = true,
}: {
  className?: string;
  children: ReactNode;
  as?: "div" | "section" | "article" | "aside";
  padding?: boolean;
}) {
  return (
    <Tag
      className={cn(
        "rounded-xl border border-border bg-surface",
        padding && "p-6 sm:p-8",
        className
      )}
      style={{ boxShadow: "var(--shadow-sm)" }}
    >
      {children}
    </Tag>
  );
}
