import { siteConfig } from "@/config/site";
import { getLocalized } from "@/lib/content";
import { getBrandBySlug } from "@/lib/vehicles";
import {
  buildVehicleWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import type { Vehicle } from "@/types/vehicle";
import { brandButtonHover } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function VehicleEnquireButton({
  vehicle,
  locale,
  className,
  fullWidth = true,
  compact = false,
}: {
  vehicle: Vehicle;
  locale: string;
  className?: string;
  fullWidth?: boolean;
  compact?: boolean;
}) {
  const t = await getTranslations("home");
  const brand = getBrandBySlug(vehicle.brandSlug);
  const brandName = brand ? getLocalized(brand.name, locale) : vehicle.brandSlug;
  const vehicleName = getLocalized(vehicle.name, locale);
  const phone = vehicle.contact?.whatsapp ?? siteConfig.defaultContact.whatsapp;

  const message = buildVehicleWhatsAppMessage(
    brandName,
    vehicleName,
    vehicle.specs.year,
    vehicle.contact?.messageTemplate,
    vehicle.slug
  );

  const whatsappUrl = buildWhatsAppUrl(phone, message);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full font-bold transition-all active:scale-[0.98]",
        compact
          ? cn(
              "btn-brand-hover border border-border bg-surface text-brand-navy shadow-sm",
              brandButtonHover,
              "px-4 py-2.5 text-xs"
            )
          : cn(
              "btn-brand-hover border border-transparent bg-accent text-white",
              brandButtonHover,
              "gap-2 px-5 py-3.5 text-sm shadow-[0_4px_16px_rgba(99,91,255,0.4)]"
            ),
        fullWidth && !compact && "w-full",
        className
      )}
    >
      <MessageCircle
        className={cn("shrink-0", compact ? "h-3.5 w-3.5" : "h-4 w-4")}
        strokeWidth={2.25}
      />
      {compact ? t("cardEnquire") : t("enquireCta")}
    </a>
  );
}
