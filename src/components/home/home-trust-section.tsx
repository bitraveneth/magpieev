import { HomeTrustWhy } from "@/components/home/home-trust-why";
import { TrustStatsAnimated } from "@/components/home/trust-stats-animated";
import { getAllVehicles } from "@/lib/vehicles";
import { getTranslations } from "next-intl/server";

export async function HomeTrustSection() {
  const modelCount = getAllVehicles().length;
  const t = await getTranslations("home");

  return (
    <section className="home-section home-trust-section" aria-labelledby="home-trust-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="home-trust-heading" className="mb-6 text-center text-brand-navy sm:mb-8">
          {t("trustWhyTitle")}
        </h2>
        <div className="home-trust-split">
          <HomeTrustWhy />
          <TrustStatsAnimated modelCount={modelCount} layout="split" />
        </div>
      </div>
    </section>
  );
}
