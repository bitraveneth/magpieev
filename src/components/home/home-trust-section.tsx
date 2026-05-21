import { HomeSectionHeading } from "@/components/home/home-section-heading";
import { TrustStatsAnimated } from "@/components/home/trust-stats-animated";
import { getAllVehicles } from "@/lib/vehicles";
import { getTranslations } from "next-intl/server";
import { ShieldCheck } from "lucide-react";

export async function HomeTrustSection() {
  const t = await getTranslations("home");
  const modelCount = getAllVehicles().length;

  return (
    <section className="home-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <HomeSectionHeading
          icon={ShieldCheck}
          title={t("trustTitle")}
          subtitle={t("trustSubtitle")}
        />
        <TrustStatsAnimated modelCount={modelCount} />
      </div>
    </section>
  );
}
