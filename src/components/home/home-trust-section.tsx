import { HomeTrustWhy } from "@/components/home/home-trust-why";
import { TrustStatsAnimated } from "@/components/home/trust-stats-animated";
import { getAllVehicles } from "@/lib/vehicles";

export async function HomeTrustSection() {
  const modelCount = getAllVehicles().length;

  return (
    <section className="home-section home-trust-section" aria-labelledby="home-trust-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="home-trust-split">
          <HomeTrustWhy />
          <TrustStatsAnimated modelCount={modelCount} layout="split" />
        </div>
      </div>
    </section>
  );
}
