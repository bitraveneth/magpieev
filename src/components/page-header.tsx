import type { ReactNode } from "react";

export function PageHeader({
  title,
  subtitle,
  children,
  wide = false,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  /** Wider max-width for catalog-style pages */
  wide?: boolean;
}) {
  return (
    <div className="bg-background py-8 sm:py-10">
      <div
        className={
          wide
            ? "mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8"
            : "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        }
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-4xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 max-w-2xl text-base text-muted">{subtitle}</p>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
