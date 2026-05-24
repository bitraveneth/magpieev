import { FooterSketchCar } from "@/components/footer-sketch-car";
import { FooterSocialLinks } from "@/components/footer-social";
import { Logo } from "@/components/logo";
import { Link } from "@/i18n/navigation";
import { LEGAL_PAGE_SLUGS } from "@/lib/legal-pages";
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
    <footer className="site-footer">
      <div className="site-footer__sketch-art">
        <div className="site-footer__blueprint">
          <div className="site-footer__panel">
            <div className="site-footer__grid">
              <div className="site-footer__brand-col">
                <Logo />
                <p className="site-footer__motto">{t("motto")}</p>
                <FooterSocialLinks labels={socialLabels} />
              </div>

              <nav className="site-footer__col" aria-label={t("explore")}>
                <p className="site-footer__heading">{t("explore")}</p>
                <ul className="site-footer__list">
                  {exploreLinks.map(({ href, key }) => (
                    <li key={href}>
                      <Link href={href} className="site-footer__link">
                        {nav(key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav className="site-footer__col" aria-label={t("company")}>
                <p className="site-footer__heading">{t("company")}</p>
                <ul className="site-footer__list">
                  {companyLinks.map(({ href, key }) => (
                    <li key={href}>
                      <Link href={href} className="site-footer__link">
                        {nav(key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav className="site-footer__col" aria-label={t("legal")}>
                <p className="site-footer__heading">{t("legal")}</p>
                <ul className="site-footer__list">
                  {legalLinks.map(({ href, key }) => (
                    <li key={href}>
                      <Link href={href} className="site-footer__link">
                        {t(key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <FooterSketchCar />
        </div>

        <p className="site-footer__sketch-copyright">{t("rights", { year })}</p>
      </div>
    </footer>
  );
}
