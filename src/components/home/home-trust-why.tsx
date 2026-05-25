import { HomeTrustFeaturesAnimated } from "@/components/home/home-trust-features-animated";
import { ButtonLink } from "@/components/ui/button";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";

export async function HomeTrustWhy() {
  const t = await getTranslations("home");

  const features = [
    { title: t("trustWhyFeature1Title"), text: t("trustWhyFeature1") },
    { title: t("trustWhyFeature2Title"), text: t("trustWhyFeature2") },
    { title: t("trustWhyFeature3Title"), text: t("trustWhyFeature3") },
    { title: t("trustWhyFeature4Title"), text: t("trustWhyFeature4") },
    { title: t("trustWhyFeature5Title"), text: t("trustWhyFeature5") },
  ];

  return (
    <div className="home-trust-copy">
      <div className="home-trust-copy__body">
        <div className="mt-5">
          <HomeTrustFeaturesAnimated items={features} />
        </div>
      </div>

      <ButtonLink
        href="/contact"
        variant="outline"
        size="md"
        className="home-trust-cta mt-2 gap-2"
      >
        {t("trustWhyCta")}
        <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
      </ButtonLink>
    </div>
  );
}
