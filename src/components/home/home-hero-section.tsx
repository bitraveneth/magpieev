import { HeroAnimatedHeadline } from "@/components/home/hero-animated-headline";
import { HeroSearch } from "@/components/hero-search";
import { getHeroDisplayCars, type HeroCarDisplay } from "@/lib/hero-cars";
import { getLocalized } from "@/lib/content";
import { buildSearchIndex } from "@/lib/search-index";
import { getFeaturedVehicles } from "@/lib/vehicles";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

const CAR_LANE_H = "h-[12rem] sm:h-[13.5rem] lg:h-[15rem]";
const CAR_IMG_CLASS =
  "h-[12rem] w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_32px_rgba(0,0,0,0.22)] sm:h-[13.5rem] lg:h-[15rem]";

const HERO_SUBTITLE_CLASS =
  "mt-3 w-full text-center text-[0.9375rem] font-semibold leading-snug tracking-wide text-white/90 sm:text-base md:mt-3.5 md:text-[1.0625rem] md:font-medium md:text-white";

function HeroCopyBlock({
  prefix,
  phrases,
  subtitle,
  singleLine = false,
}: {
  prefix: string;
  phrases: string[];
  subtitle: string;
  singleLine?: boolean;
}) {
  return (
    <div className="inline-flex max-w-full flex-col items-stretch text-center">
      <div className="flex justify-center">
        <HeroAnimatedHeadline prefix={prefix} phrases={phrases} singleLine={singleLine} />
      </div>
      {subtitle.trim() ? (
        <p className={HERO_SUBTITLE_CLASS}>{subtitle}</p>
      ) : null}
    </div>
  );
}

function HeroCarFigure({
  car,
  priority,
}: {
  car: HeroCarDisplay;
  priority?: boolean;
}) {
  return (
    <Link
      href={car.href}
      className={cn("flex w-full items-end justify-center", CAR_LANE_H)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={car.src}
        alt={car.name}
        width={car.width}
        height={car.height}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={CAR_IMG_CLASS}
      />
    </Link>
  );
}

export async function HomeHeroSection() {
  const t = await getTranslations("home");
  const locale = await getLocale();
  const { left: carLeft, right: carRight } = getHeroDisplayCars(locale);
  const featured = getFeaturedVehicles();

  const popularSearches = featured.slice(0, 4).map((v) => ({
    label: getLocalized(v.name, locale),
    href: `/vehicles/${v.slug}`,
  }));

  const searchIndex = buildSearchIndex(locale);

  const rotatePhrases = [
    t("heroRotate1"),
    t("heroRotate2"),
    t("heroRotate3"),
    t("heroRotate4"),
    t("heroRotate5"),
  ];

  return (
    <section className="relative overflow-x-clip bg-accent text-white">
      <div className="flex justify-center px-6 pb-28 pt-4 md:hidden">
        <HeroCopyBlock
          prefix={t("heroHeadlinePrefix")}
          phrases={rotatePhrases}
          subtitle={t("heroSubtitle")}
        />
      </div>

      {/* Equal 1fr | center | 1fr — symmetric gaps from both cars */}
      <div className="relative hidden w-full grid-cols-[minmax(12rem,1fr)_minmax(18rem,30rem)_minmax(12rem,1fr)] items-end gap-x-4 px-4 pb-20 pt-4 md:grid lg:gap-x-8 lg:px-6 lg:pt-5 xl:grid-cols-[minmax(13rem,1fr)_32rem_minmax(13rem,1fr)] xl:gap-x-10">
        <HeroCarFigure car={carLeft} priority />
        <div className="flex w-full shrink-0 justify-center self-center px-2">
          <HeroCopyBlock
            prefix={t("heroHeadlinePrefix")}
            phrases={rotatePhrases}
            subtitle={t("heroSubtitle")}
            singleLine
          />
        </div>
        <HeroCarFigure car={carRight} />
      </div>

      <div className="absolute bottom-0 left-1/2 z-30 w-[calc(100%-3rem)] max-w-md -translate-x-1/2 translate-y-1/2 md:max-w-xl">
        <HeroSearch
          popularSearches={popularSearches}
          searchIndex={searchIndex}
          variant="hero"
          minimal
        />
      </div>
    </section>
  );
}
