import { BrowseByBudget } from "@/components/home/browse-by-budget";
import { HomeExploreVehicles } from "@/components/home/home-explore-vehicles";
import { HomeHeroBelowSearch } from "@/components/home/home-hero-below-search";
import { HomeHeroSection } from "@/components/home/home-hero-section";
import { HomeBlogSection } from "@/components/home/home-blog-section";
import { HomeBrandsSection } from "@/components/home/home-brands-section";
import { HomeNewsletter } from "@/components/home/home-newsletter";
import { HomeTestimonialsSection } from "@/components/home/home-testimonials-section";
import { HomeTrustSection } from "@/components/home/home-trust-section";
import { getHomeBrands } from "@/lib/vehicles";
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
  const brands = getHomeBrands();

  return (
    <>
      <HomeHeroSection />
      <div className="bg-background pt-[3.5rem] md:pt-[5.25rem]">
        <HomeHeroBelowSearch />
        <BrowseByBudget />
        <HomeExploreVehicles locale={locale} />
        <HomeTrustSection />
        <HomeTestimonialsSection />
        <HomeBrandsSection brands={brands} locale={locale} />
        <HomeBlogSection />
        <HomeNewsletter />
      </div>
    </>
  );
}
