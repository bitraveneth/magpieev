import { FooterSocialLinks } from "@/components/footer-social";
import { Logo } from "@/components/logo";
import { Link } from "@/i18n/navigation";
import { LEGAL_PAGE_SLUGS } from "@/lib/legal-pages";
import { Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";

const exploreLinks = [
  { href: "/vehicles", key: "vehicles" as const },
  { href: "/brands", key: "brands" as const },
  { href: "/blog", key: "blog" as const },
] as const;

const companyLinks = [
  { href: "/about", key: "about" as const },
  { href: "/contact", key: "contact" as const },
] as const;

const legalLinks = LEGAL_PAGE_SLUGS.map((slug) => ({
  href: `/legal/${slug}` as const,
  key: slug,
}));

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const year = new Date().getFullYear();

  const socialLabels = {
    linkedin: t("socialLinkedin"),
    instagram: t("socialInstagram"),
    youtube: t("socialYoutube"),
    facebook: t("socialFacebook"),
    x: t("socialX"),
  };

  return (
    <footer className="relative mt-auto overflow-hidden bg-accent text-white">
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-10 sm:px-6 sm:pb-8 sm:pt-14 lg:px-8">
        <div className="grid grid-cols-2 gap-y-8 gap-x-4 sm:gap-8 lg:grid-cols-5 lg:gap-12">
          {/* Brand + copyright */}
          <div className="col-span-2 lg:col-span-2">
            <Logo light />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/80 sm:mt-4">
              {t("motto")}
            </p>
            <FooterSocialLinks labels={socialLabels} className="mt-4 sm:mt-5" />
            <p className="mt-4 text-xs text-white/50">
              {t("rights", { year })}
            </p>
          </div>

          {/* Explore */}
          <nav aria-label={t("explore")}>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-white">
              {t("explore")}
            </p>
            <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
              {exploreLinks.map(({ href, key }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-white/80 transition-colors hover:text-white">
                    {nav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label={t("company")}>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-white">
              {t("company")}
            </p>
            <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
              {companyLinks.map(({ href, key }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-white/80 transition-colors hover:text-white">
                    {nav(key)}
                  </Link>
                </li>
              ))}
              <li className="hidden sm:list-item">
                <span className="my-1 block h-px w-6 bg-white/15" />
              </li>
              {legalLinks.map(({ href, key }) => (
                <li key={href} className="hidden sm:list-item">
                  <Link href={href} className="text-sm text-white/80 transition-colors hover:text-white">
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-white">
              {t("contact")}
            </p>
            <ul className="mt-3 space-y-2.5 sm:mt-4">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/60" strokeWidth={2} />
                <span className="text-sm leading-snug text-white/80">{t("address")}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-white/60" strokeWidth={2} />
                <a href={`tel:${t("phone").replace(/\s/g, "")}`} className="text-sm text-white/80 transition-colors hover:text-white">
                  {t("phone")}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-white/60" strokeWidth={2} />
                <a href={`mailto:${t("email")}`} className="text-sm text-white/80 transition-colors hover:text-white">
                  {t("email")}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-brand-wrap select-none" aria-hidden>
        <p className="footer-brand-holo">MAGPIE EV</p>
      </div>
    </footer>
  );
}
