import { cn } from "@/lib/cn";
import { countryFlagIconClass } from "@/lib/country-flag";
import { Star } from "lucide-react";
import Image from "next/image";

export type HomeTestimonialReview = {
  id: number;
  quote: string;
  model: string;
  role: string;
  detail: string;
  name: string;
  when: string;
  country: string;
  countryCode: string;
  quoteLang?: string;
  image: string;
};

function StarRow({ className }: { className?: string }) {
  return (
    <div className={cn("home-tp-stars home-tp-stars--card", className)} aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="home-tp-stars__icon" fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  );
}

function CountryFlagName({
  country,
  countryCode,
}: {
  country: string;
  countryCode: string;
}) {
  const flagClass = countryFlagIconClass(countryCode);
  if (!flagClass) return null;

  return (
    <span
      className="home-tp-card__flag-name"
      title={country}
      aria-label={country ? `Client from ${country}` : undefined}
    >
      <span className={cn("home-tp-card__flag-icon", flagClass)} aria-hidden />
    </span>
  );
}

export function HomeTestimonialReviewCard({
  review,
  className,
}: {
  review: HomeTestimonialReview;
  className?: string;
}) {
  return (
    <article className={cn("home-tp-review", className)}>
      <div className="home-tp-card hero-glass-card hero-glass-card-glow">
        <span className="home-tp-card__shine" aria-hidden />
        <span className="home-tp-card__quote-mark" aria-hidden>
          &ldquo;
        </span>

        <header className="home-tp-card__head">
          <p className="home-tp-card__model-name">{review.model}</p>
          <StarRow />
        </header>

        <blockquote
          className="home-tp-card__quote"
          lang={review.quoteLang}
          dir={review.quoteLang === "ar" ? "rtl" : undefined}
        >
          <p>{review.quote}</p>
        </blockquote>

        <footer className="home-tp-card__foot">
          <span className="home-tp-card__avatar">
            <Image
              src={review.image}
              alt=""
              width={44}
              height={44}
              className="home-tp-card__photo"
              sizes="44px"
            />
          </span>
          <div className="home-tp-card__meta">
            <p className="home-tp-card__name-line">
              <CountryFlagName country={review.country} countryCode={review.countryCode} />
              <cite className="home-tp-card__name">{review.name}</cite>
              <span className="home-tp-card__dot" aria-hidden>
                ·
              </span>
              <time className="home-tp-card__when">{review.when}</time>
            </p>
            <p className="home-tp-card__sub">
              {review.role}
              {review.country ? (
                <>
                  <span aria-hidden> · </span>
                  <span className="home-tp-card__country">{review.country}</span>
                </>
              ) : null}
              <span aria-hidden> · </span>
              {review.detail}
            </p>
          </div>
        </footer>
      </div>
    </article>
  );
}
