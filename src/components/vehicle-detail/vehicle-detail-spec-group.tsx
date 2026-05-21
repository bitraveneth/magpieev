export function VehicleDetailSpecGroup({
  title,
  rows,
  footnote,
}: {
  title: string;
  rows: { label: string; value: string }[];
  footnote?: string;
}) {
  if (!rows.length) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <h3 className="border-b border-border bg-background/80 px-5 py-3 text-sm font-bold text-brand-navy sm:px-6">
        {title}
      </h3>
      <dl>
        {rows.map((row, i) => (
          <div
            key={row.label}
            className={`grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-2 sm:gap-4 sm:px-6 ${
              i > 0 ? "border-t border-border/70" : ""
            }`}
          >
            <dt className="text-sm text-muted">{row.label}</dt>
            <dd className="text-sm font-semibold text-brand-navy sm:text-right">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      {footnote ? (
        <p className="border-t border-border/70 px-5 py-3 text-xs text-muted sm:px-6">
          {footnote}
        </p>
      ) : null}
    </div>
  );
}
