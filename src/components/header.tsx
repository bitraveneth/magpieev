"use client";

import { Logo } from "@/components/logo";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const menuLinks = [
  { href: "/vehicles", key: "vehicles" as const },
  { href: "/brands", key: "brands" as const },
  { href: "/blog", key: "blog" as const },
  { href: "/about", key: "about" as const },
  { href: "/contact", key: "contact" as const },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="site-header sticky top-0 z-50 bg-accent text-white shadow-[0_1px_0_rgba(0,0,0,0.12)]">
        <div className="mx-auto max-w-7xl px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4 lg:px-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <Logo light className="shrink-0" />

              <nav
                className="hidden items-center justify-center gap-0.5 md:flex"
                aria-label={t("menu")}
              >
                {menuLinks.map(({ href, key }) => (
                  <Link
                    key={key}
                    href={href}
                    className={cn(
                      "rounded-full px-3.5 py-2 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-white",
                      isActive(pathname, href) && "bg-white/12 text-white"
                    )}
                  >
                    {t(key)}
                  </Link>
                ))}
              </nav>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-2 text-sm font-semibold text-white md:hidden"
                  onClick={() => setOpen(true)}
                  aria-expanded={open}
                  aria-label={t("openMenu")}
                >
                  <Menu className="h-4 w-4" strokeWidth={2.25} />
                  {t("menu")}
                </button>
                <LocaleSwitcher inverted />
              </div>
            </div>

            <nav
              className="flex items-center justify-center gap-1 overflow-x-auto pb-0.5 md:hidden"
              aria-label={t("menu")}
            >
              {menuLinks.map(({ href, key }) => (
                <Link
                  key={key}
                  href={href}
                  className={cn(
                    "shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold text-white/90 transition-colors hover:text-white",
                    isActive(pathname, href) && "bg-white/12 text-white"
                  )}
                >
                  {t(key)}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] md:hidden" role="dialog">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
            aria-label={t("closeMenu")}
          />
          <div className="absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col bg-surface text-foreground">
            <div className="flex h-14 items-center justify-between border-b border-border px-4">
              <span className="font-bold">{t("menu")}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"
                aria-label={t("closeMenu")}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col gap-1 p-4">
              <Link
                href="/"
                className="rounded-xl px-4 py-3 font-semibold hover:bg-surface-elevated"
              >
                {t("home")}
              </Link>
              {menuLinks.map(({ href, key }) => (
                <Link
                  key={key}
                  href={href}
                  className={cn(
                    "rounded-xl px-4 py-3 font-semibold",
                    isActive(pathname, href)
                      ? "bg-accent text-white"
                      : "hover:bg-surface-elevated"
                  )}
                >
                  {t(key)}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
