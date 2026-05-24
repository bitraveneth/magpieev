import { HomeTrustFeaturesAnimated } from "@/components/home/home-trust-features-animated";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { getTranslations } from "next-intl/server";
import { ChevronRight } from "lucide-react";

export async function HomeTrustWhy() {
  const t = await getTranslations("home");

  const features = [
    t("trustWhyFeature1"),
    t("trustWhyFeature2"),
    t("trustWhyFeature3"),
    t("trustWhyFeature4"),
    t("trustWhyFeature5"),
  ];

  return (
    <div className="home-trust-copy">
      <div className="home-trust-copy__body">
        <h2
          id="home-trust-heading"
          className="home-trust-title font-display font-extrabold tracking-[-0.03em] text-brand-navy"
        >
          {t("trustWhyTitle")}
        </h2>

        <HomeTrustFeaturesAnimated items={features} />
      </div>

      <ButtonLink
        href="/contact"
        variant="primary"
        size="md"
        className={cn(
          "home-trust-cta inline-flex shrink-0 gap-2 rounded-full !px-6",
          "shadow-[0_8px_24px_rgba(99,91,255,0.22)] hover:shadow-[0_10px_28px_rgba(99,91,255,0.32)]"
        )}
      >
        {t("trustWhyCta")}
        <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.25} aria-hidden />
      </ButtonLink>
    </div>
  );
}
