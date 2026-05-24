"use client";

import {
  HomeTestimonialReviewCard,
  type HomeTestimonialReview,
} from "@/components/home/home-testimonial-review";
import { cn } from "@/lib/cn";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const AUTO_INTERVAL_MS = 5500;
const SCROLL_GAP_PX = 20;

function RatingStars({ className }: { className?: string }) {
  return (
    <div className={cn("home-tp-stars", className)} aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="home-tp-stars__icon" fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  );
}

function parseRatingLabel(label: string) {
  const slash = label.indexOf("/");
  if (slash === -1) return { score: label, suffix: "" };
  return { score: label.slice(0, slash), suffix: label.slice(slash) };
}

type Props = {
  reviews: HomeTestimonialReview[];
  eyebrow: string;
  heroTitle: string;
  ratingLabel: string;
  reviewCountLabel: string;
  prevLabel: string;
  nextLabel: string;
};

export function HomeTestimonialsCarousel({
  reviews,
  eyebrow,
  heroTitle,
  ratingLabel,
  reviewCountLabel,
  prevLabel,
  nextLabel,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const [canNavigate, setCanNavigate] = useState(true);
  const [inView, setInView] = useState(false);

  const { score, suffix } = parseRatingLabel(ratingLabel);
  const total = reviews.length;
  const carouselLabel = heroTitle;

  const getScrollStep = useCallback(() => {
    const el = trackRef.current;
    if (!el) return 0;
    const card = el.querySelector<HTMLElement>(".home-tp-track__item");
    return (card?.offsetWidth ?? el.clientWidth * 0.85) + SCROLL_GAP_PX;
  }, []);

  const updateScrollState = useCallback(() => {
    setCanNavigate(total > 1);
  }, [total]);

  const scrollByPage = useCallback(
    (direction: -1 | 1) => {
      const el = trackRef.current;
      if (!el) return;

      const step = getScrollStep();
      const maxScroll = el.scrollWidth - el.clientWidth;

      if (direction === 1 && el.scrollLeft >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }

      if (direction === -1 && el.scrollLeft <= 8) {
        el.scrollTo({ left: maxScroll, behavior: "smooth" });
        return;
      }

      el.scrollBy({ left: direction * step, behavior: "smooth" });
    },
    [getScrollStep]
  );

  const advanceAuto = useCallback(() => {
    if (pausedRef.current || reducedMotionRef.current || total < 2) return;
    scrollByPage(1);
  }, [scrollByPage, total]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState, total]);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const root = rootRef.current;
    if (!root) return;

    if (reducedMotionRef.current) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || total < 2) return;

    const id = window.setInterval(advanceAuto, AUTO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [advanceAuto, inView, total]);

  const pause = useCallback(() => {
    pausedRef.current = true;
  }, []);

  const resume = useCallback(() => {
    pausedRef.current = false;
  }, []);

  const onTrackKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollByPage(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollByPage(1);
      }
    },
    [scrollByPage]
  );

  return (
    <div ref={rootRef} className={cn("home-tp", inView && "home-tp--in-view")}>
      <header className="home-tp-hero">
        <p className="home-tp-hero__eyebrow">{eyebrow}</p>
        <h2 id="home-testimonials-heading" className="home-tp-hero__title font-display">
          {heroTitle}
        </h2>
        <div className="home-tp-hero__rating-pill">
          <span className="home-tp-hero__score">
            {score}
            {suffix ? <span className="home-tp-hero__score-suffix">{suffix}</span> : null}
          </span>
          <RatingStars />
          <span className="home-tp-hero__count">{reviewCountLabel}</span>
        </div>
      </header>

      <div className="home-tp-carousel">
        <div
          className="home-tp-track-wrap"
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocusCapture={pause}
          onBlurCapture={resume}
        >
          <div
            ref={trackRef}
            className="home-tp-track"
            role="region"
            aria-label={carouselLabel}
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={onTrackKeyDown}
          >
            <ul className="home-tp-track__list">
              {reviews.map((review) => (
                <li key={review.id} className="home-tp-track__item">
                  <HomeTestimonialReviewCard review={review} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="home-tp-controls">
          <button
            type="button"
            className="home-tp-nav__btn"
            onClick={() => scrollByPage(-1)}
            disabled={!canNavigate}
            aria-label={prevLabel}
            onMouseDown={pause}
            onFocus={pause}
            onBlur={resume}
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2} aria-hidden />
          </button>
          <button
            type="button"
            className="home-tp-nav__btn"
            onClick={() => scrollByPage(1)}
            disabled={!canNavigate}
            aria-label={nextLabel}
            onMouseDown={pause}
            onFocus={pause}
            onBlur={resume}
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
