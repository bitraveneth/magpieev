"use client";

import { getLocaleMeta, getLocaleOptions } from "@/i18n/locale-config";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, useTransition } from "react";

export function LocaleSwitcher({
  className,
  inverted = false,
}: {
  className?: string;
  /** White styling on accent hero */
  inverted?: boolean;
}) {
  const t = useTranslations("locale");
  const locale = useLocale();
  const current = getLocaleMeta(locale);
  const options = getLocaleOptions();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        disabled={isPending}
        className={cn(
          "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors sm:h-10 sm:w-10",
          inverted
            ? "border-white/30 bg-white/10 text-white hover:bg-white/20"
            : "border-border bg-surface text-foreground hover:bg-surface-elevated"
        )}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`${t("label")}: ${current.language}`}
      >
        <span className="text-[1.35rem] leading-none sm:text-2xl" aria-hidden>
          {current.flag}
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full z-50 mt-2 min-w-[10.5rem] overflow-hidden rounded-xl border border-border bg-surface py-1 shadow-lg"
        >
          {options.map((opt) => (
            <li key={opt.code} role="option">
              <button
                type="button"
                disabled={!opt.active || isPending}
                onClick={() => {
                  if (!opt.active || !routing.locales.includes(opt.code as "en"))
                    return;
                  setOpen(false);
                  startTransition(() => {
                    router.replace(pathname, { locale: opt.code });
                  });
                }}
                className={cn(
                  "flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm transition-colors",
                  opt.active
                    ? "hover:bg-surface-elevated"
                    : "cursor-not-allowed opacity-50",
                  locale === opt.code && "bg-accent/5"
                )}
              >
                <span className="text-xl leading-none">{opt.flag}</span>
                <span className="font-medium text-foreground">{opt.language}</span>
                {!opt.active ? (
                  <span className="ml-auto text-[10px] text-muted">
                    {t("comingSoon")}
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
