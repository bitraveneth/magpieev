/** Static portrait paths under public/images/testimonials/ */
export const HOME_TESTIMONIAL_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] as const;

export type HomeTestimonialId = (typeof HOME_TESTIMONIAL_IDS)[number];

/** ISO 3166-1 alpha-2 codes and display labels for client locations */
export const HOME_TESTIMONIAL_COUNTRIES: Record<
  HomeTestimonialId,
  { code: string; label: string }
> = {
  1: { code: "GB", label: "United Kingdom" },
  2: { code: "ES", label: "Spain" },
  3: { code: "AE", label: "United Arab Emirates" },
  4: { code: "MA", label: "Morocco" },
  5: { code: "DE", label: "Germany" },
  6: { code: "PL", label: "Poland" },
  7: { code: "IE", label: "Ireland" },
  8: { code: "SG", label: "Singapore" },
  9: { code: "MX", label: "Mexico" },
  10: { code: "CN", label: "China" },
  11: { code: "SA", label: "Saudi Arabia" },
  12: { code: "KR", label: "South Korea" },
  13: { code: "FR", label: "France" },
  14: { code: "KZ", label: "Kazakhstan" },
  15: { code: "EG", label: "Egypt" },
};

/** BCP 47 language tags for non-English quote text (accessibility + typography). */
export const HOME_TESTIMONIAL_QUOTE_LANG: Partial<Record<HomeTestimonialId, string>> = {
  10: "zh-Hans",
  11: "ar",
  12: "ko",
};

const EMPTY_COUNTRY = { code: "", label: "" } as const;

/** Safe lookup — never throws; used instead of i18n so flags cannot crash the page. */
export function getTestimonialCountry(id: HomeTestimonialId) {
  return HOME_TESTIMONIAL_COUNTRIES[id] ?? EMPTY_COUNTRY;
}

export const HOME_TESTIMONIAL_IMAGES: Record<HomeTestimonialId, string> = {
  1: "/images/testimonials/01.jpg",
  2: "/images/testimonials/02.jpg",
  3: "/images/testimonials/03.jpg",
  4: "/images/testimonials/04.jpg",
  5: "/images/testimonials/05.jpg",
  6: "/images/testimonials/06.jpg",
  7: "/images/testimonials/07.jpg",
  8: "/images/testimonials/08.jpg",
  9: "/images/testimonials/09.jpg",
  10: "/images/testimonials/10.jpg",
  11: "/images/testimonials/11.jpg",
  12: "/images/testimonials/12.jpg",
  13: "/images/testimonials/13.jpg",
  14: "/images/testimonials/14.jpg",
  15: "/images/testimonials/15.jpg",
};
