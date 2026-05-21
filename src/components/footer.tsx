import { Logo } from "@/components/logo";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

const exploreLinks = [
  { href: "/vehicles", key: "vehicles" as const },
  { href: "/brands", key: "brands" as const },
] as const;

const companyLinks = [
  { href: "/about", key: "about" as const },
  { href: "/contact", key: "contact" as const },
] as const;

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const cta = await getTranslations("cta");
  const year = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${siteConfig.defaultContact.whatsapp.replace(/\D/g, "")}`;

  return (
    <footer className="site-footer relative mt-auto overflow-hidden text-white">
      <div
        className="pointer-events-none absolute -left-28 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-brand-navy/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-1/3 left-1/2 h-48 w-[min(100%,40rem)] -translate-x-1/2 rounded-full bg-white/[0.06] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo light />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/75 sm:text-[0.9375rem]">
              {t("tagline")}
            </p>
            <p className="mt-4 text-xs font-medium leading-relaxed text-white/55">
              {t("catalogOnly")}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand-hover mt-8 inline-flex items-center gap-2.5 rounded-full border border-transparent bg-white px-5 py-3 text-sm font-bold text-accent shadow-[0_8px_28px_rgba(0,0,0,0.18)] transition-all active:scale-[0.98]"
            >
              <MessageCircle className="h-5 w-5" strokeWidth={2} />
              {cta("whatsapp")}
              <ArrowUpRight className="h-4 w-4 opacity-70" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:col-span-4 lg:col-start-7">
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/50">
                {t("explore")}
              </p>
              <ul className="mt-4 space-y-3">
                {exploreLinks.map(({ href, key }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm font-medium text-white/80 transition-colors hover:text-white"
                    >
                      {nav(key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/50">
                {nav("contact")}
              </p>
              <ul className="mt-4 space-y-3">
                {companyLinks.map(({ href, key }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm font-medium text-white/80 transition-colors hover:text-white"
                    >
                      {nav(key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md lg:col-span-3 lg:col-start-10 lg:self-start">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/50">
              {nav("contact")}
            </p>
            <p className="mt-3 text-sm text-white/75">{siteConfig.defaultContact.email}</p>
            <a
              href={`tel:${siteConfig.defaultContact.phone}`}
              className="mt-1 block text-sm font-medium text-white transition-colors hover:text-white/90"
            >
              {siteConfig.defaultContact.phone}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 sm:mt-14 sm:flex-row">
          <p className="text-center text-xs text-white/50 sm:text-left">
            {t("rights", { year })}
          </p>
          <div className="flex items-center gap-6 text-xs font-medium text-white/50">
            <Link href="/contact" className="transition-colors hover:text-white/80">
              {t("privacy")}
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white/80">
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
