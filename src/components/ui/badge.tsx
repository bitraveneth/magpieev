import { cn } from "@/lib/cn";

type BadgeVariant = "default" | "success" | "warning" | "muted";

const variants: Record<BadgeVariant, string> = {
  default: "bg-accent/10 text-accent border-accent/25",
  success: "bg-success/10 text-success border-success/30",
  warning: "bg-surface-elevated text-foreground border-border",
  muted: "bg-surface-elevated text-muted border-border",
};

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
