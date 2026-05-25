"use client";

import { getLocaleMeta, getLocaleOptions } from "@/i18n/locale-config";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, useTransition } from "react";

function FlagIcon({
  code,
  className,
}: {
  code: string;
  className?: string;
}) {
  if (!code) return null;
  return (
    <span
      className={cn("fi inline-block rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]", `fi-${code}`, className)}
      aria-hidden
    />
  );
}

export function LocaleSwitcher({
  className,
  inverted = false,
}: {
  className?: string;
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
          "inline-flex shrink-0 items-center justify-center transition-opacity hover:opacity-100",
          inverted
            ? "opacity-80"
            : "opacity-90"
        )}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`${t("label")}: ${current.language}`}
      >
        <FlagIcon code={current.flagCode} className="text-[0.875rem] sm:text-base" />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full z-50 mt-2 min-w-[11rem] overflow-hidden rounded-xl border border-white/30 py-1 shadow-[0_20px_50px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.5)]"
          style={{
            background: "rgba(255,255,255,0.12)",
            backdropFilter: "blur(22px)",
            WebkitBackdropFilter: "blur(22px)",
          }}
        >
          {options.map((opt) => (
            <li key={opt.code} role="option" aria-selected={locale === opt.code}>
              <button
                type="button"
                disabled={isPending || !opt.active || locale === opt.code}
                onClick={() => {
                  if (!opt.active) return;
                  setOpen(false);
                  startTransition(() => {
                    router.replace(pathname, { locale: opt.code });
                  });
                }}
                className={cn(
                  "flex w-full items-center gap-3 px-3.5 py-2.5 text-left text-sm transition-colors",
                  opt.active
                    ? "hover:bg-accent/20 hover:text-accent"
                    : "cursor-default opacity-35",
                  locale === opt.code && "bg-white/25"
                )}
              >
                <FlagIcon code={opt.flagCode} className="text-base" />
                <span className="font-semibold text-brand-navy">{opt.language}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
