"use client";

import { siteConfig } from "@/config/site";
import { getLocalized } from "@/lib/content";
import { getBrandBySlug } from "@/lib/vehicles";
import {
  buildVehicleWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import type { Vehicle } from "@/types/vehicle";
import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";

export function VehicleDetailMobileBar({
  vehicle,
  locale,
  priceLabel,
}: {
  vehicle: Vehicle;
  locale: string;
  priceLabel: string;
}) {
  const t = useTranslations("home");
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
    <div className="vehicle-detail-mobile-bar fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-6xl items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-display text-xl font-extrabold text-brand-navy">{priceLabel}</p>
        </div>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-sm"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2.25} />
          {t("enquireCta")}
        </a>
      </div>
    </div>
  );
}
