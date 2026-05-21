import { cn } from "@/lib/cn";
import type { ListingMetaItem } from "@/lib/vehicle-listing-id";
import { Hash } from "lucide-react";

export function VehicleDetailListingMeta({
  items,
  highlightId,
}: {
  items: ListingMetaItem[];
  /** Show catalog ID as hero chip (buy box) */
  highlightId?: boolean;
}) {
  if (!items.length) return null;

  const [primary, ...rest] = items;

  if (highlightId && primary) {
    return (
      <div className="space-y-3">
        <div className="flex items-start gap-2.5 rounded-lg bg-accent/5 px-3 py-2.5 ring-1 ring-accent/20">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-white"
            aria-hidden
          >
            <Hash className="h-4 w-4" strokeWidth={2.25} />
          </span>
          <div className="min-w-0">
            <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-muted">
              {primary.label}
            </p>
            <p className="mt-0.5 break-all font-mono text-sm font-bold tracking-wide text-brand-navy">
              {primary.value}
            </p>
          </div>
        </div>
        {rest.length > 0 ? (
          <div className="grid gap-2 sm:grid-cols-2">
            {rest.map((item) => (
              <MetaCell key={item.label} item={item} />
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <MetaCell key={item.label} item={item} />
      ))}
    </div>
  );
}

function MetaCell({ item }: { item: ListingMetaItem }) {
  return (
    <div className="rounded-xl bg-background px-4 py-3 ring-1 ring-border">
      <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-muted">
        {item.label}
      </p>
      <p
        className={cn(
          "mt-1 text-sm font-semibold leading-snug text-brand-navy",
          item.mono && "break-all font-mono text-xs font-bold tracking-wide"
        )}
      >
        {item.value}
      </p>
    </div>
  );
}
