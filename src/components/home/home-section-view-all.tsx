import { brandButtonHover, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  getHomeVehicleListHref,
  type HomeVehicleListKind,
} from "@/lib/home-vehicle-lists";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";

export async function HomeSectionViewAll({ kind }: { kind: HomeVehicleListKind }) {
  const t = await getTranslations("home");
  const href = getHomeVehicleListHref(kind);

  return (
    <ButtonLink
      href={href}
      variant="outline"
      className={cn("btn-brand-hover shrink-0 gap-1.5", brandButtonHover)}
    >
      {t("explore")}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </ButtonLink>
  );
}
