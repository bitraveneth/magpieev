import { BrowseByBudget } from "@/components/home/browse-by-budget";
import { HomePopularVehicles } from "@/components/home/home-popular-vehicles";
import { HomeHeroBelowSearch } from "@/components/home/home-hero-below-search";
import { FeaturedSpotlight } from "@/components/home/featured-spotlight";
import { HomeHeroSection } from "@/components/home/home-hero-section";
import { HomeBrandsSection } from "@/components/home/home-brands-section";
import { HomeNewsletter } from "@/components/home/home-newsletter";
import { HomeTrustSection } from "@/components/home/home-trust-section";
import { getAllBrands } from "@/lib/vehicles";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const brands = getAllBrands();

  return (
    <>
      <HomeHeroSection />
      <div className="bg-background pt-[3.5rem] md:pt-[5.25rem]">
        <HomeHeroBelowSearch />
        <BrowseByBudget />
        <FeaturedSpotlight locale={locale} />
        <HomePopularVehicles locale={locale} variant="views" />
        <HomePopularVehicles locale={locale} variant="inquiries" />
        <HomeTrustSection />
        <HomeBrandsSection brands={brands} locale={locale} />
        <HomeNewsletter />
      </div>
    </>
  );
}
