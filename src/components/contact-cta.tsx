import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { getLocalized } from "@/lib/content";
import {
  buildVehicleWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { getBrandBySlug } from "@/lib/vehicles";
import type { Vehicle } from "@/types/vehicle";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";

type ContactCTAProps = {
  vehicle?: Vehicle;
  locale: string;
  compact?: boolean;
  /** Render without outer card (e.g. inside vehicle detail sidebar) */
  embedded?: boolean;
};

export async function ContactCTA({
  vehicle,
  locale,
  compact = false,
  embedded = false,
}: ContactCTAProps) {
  const t = await getTranslations("cta");
  const tv = await getTranslations("vehicles");

  const contact = vehicle?.contact ?? siteConfig.defaultContact;
  const brand = vehicle ? getBrandBySlug(vehicle.brandSlug) : null;
  const brandName = brand ? getLocalized(brand.name, locale) : "Magpie EV";
  const vehicleName = vehicle
    ? getLocalized(vehicle.name, locale)
    : siteConfig.name;

  const message = vehicle
    ? buildVehicleWhatsAppMessage(
        brandName,
        vehicleName,
        vehicle.specs.year,
        vehicle.contact.messageTemplate,
        vehicle.slug
      )
    : `Hi ${siteConfig.name}, I'd like to enquire about your electric vehicles.`;

  const whatsappUrl = buildWhatsAppUrl(contact.whatsapp, message);
  const phone = contact.phone ?? siteConfig.defaultContact.phone;
  const email = contact.email ?? siteConfig.defaultContact.email;

  if (compact) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-brand-hover inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-accent text-accent-foreground transition-all"
        aria-label={t("whatsapp")}
      >
        <MessageCircle className="h-4 w-4" />
      </a>
    );
  }

  const content = (
    <>
      {vehicle && !embedded && (
        <>
          <h2 className="font-display text-xl font-semibold text-foreground">
            {tv("inquireTitle")}
          </h2>
          <p className="mt-2 text-sm text-muted">{tv("inquireSubtitle")}</p>
        </>
      )}
      {!vehicle && !embedded && (
        <p className="text-sm text-muted">{tv("inquireSubtitle")}</p>
      )}
      <div className={embedded ? "flex flex-col gap-3" : "mt-6 flex flex-col gap-3"}>
        <ButtonLink
          href={whatsappUrl}
          external
          variant="enquire"
          size="lg"
          className="w-full"
        >
          <MessageCircle className="h-5 w-5" />
          {t("whatsapp")}
        </ButtonLink>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink
            href={`tel:${phone.replace(/\s/g, "")}`}
            external
            variant="outline"
            size="md"
            className="flex-1"
          >
            <Phone className="h-4 w-4" />
            {t("call")}
          </ButtonLink>
          <ButtonLink
            href={`mailto:${email}?subject=${encodeURIComponent(
              vehicle ? `Enquiry: ${vehicleName}` : "Magpie EV enquiry"
            )}`}
            external
            variant="outline"
            size="md"
            className="flex-1"
          >
            <Mail className="h-4 w-4" />
            {t("email")}
          </ButtonLink>
        </div>
      </div>
    </>
  );

  if (embedded) return content;

  return (
    <Card padding className="bg-surface-elevated">
      {content}
    </Card>
  );
}
