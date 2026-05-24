import { HomeTestimonialsCarousel } from "@/components/home/home-testimonials-carousel";
import type { HomeTestimonialReview } from "@/components/home/home-testimonial-review";
import {
  getTestimonialCountry,
  HOME_TESTIMONIAL_IDS,
  HOME_TESTIMONIAL_IMAGES,
  HOME_TESTIMONIAL_QUOTE_LANG,
} from "@/data/home-testimonials";
import { getTranslations } from "next-intl/server";

export async function HomeTestimonialsSection() {
  const t = await getTranslations("home");
  const reviews: HomeTestimonialReview[] = HOME_TESTIMONIAL_IDS.map((id) => {
    const { label: country, code: countryCode } = getTestimonialCountry(id);

    return {
      id,
      quote: t(`testimonial${id}Quote`),
      model: t(`testimonial${id}Model`),
      role: t(`testimonial${id}Role`),
      detail: t(`testimonial${id}Detail`),
      name: t(`testimonial${id}Name`),
      when: t(`testimonial${id}When`),
      country,
      countryCode,
      quoteLang: HOME_TESTIMONIAL_QUOTE_LANG[id],
      image: HOME_TESTIMONIAL_IMAGES[id],
    };
  });

  return (
    <section className="home-section home-testimonials-section scroll-mt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <HomeTestimonialsCarousel
          reviews={reviews}
          eyebrow={t("testimonialsEyebrow")}
          heroTitle={t("testimonialsHeroTitle")}
          ratingLabel={t("testimonialsRatingLabel")}
          reviewCountLabel={t("testimonialsReviewCount")}
          prevLabel={t("testimonialsPrev")}
          nextLabel={t("testimonialsNext")}
        />
      </div>
    </section>
  );
}
