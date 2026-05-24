import { Link } from "@/i18n/navigation";
import { getLocalized } from "@/lib/content";
import type { Brand } from "@/types/vehicle";

export function BrandLogoStrip({
  brands,
  locale,
}: {
  brands: Brand[];
  locale: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
      {brands.map((brand) => (
        <Link
          key={brand.slug}
          href={`/brands/${brand.slug}`}
          className="btn-brand-hover flex h-11 min-w-[5rem] items-center justify-center rounded-full border border-border bg-surface px-5 text-sm font-bold text-brand-navy transition-all"
        >
          <span className="font-display tracking-tight">
            {getLocalized(brand.name, locale)}
          </span>
        </Link>
      ))}
    </div>
  );
}
