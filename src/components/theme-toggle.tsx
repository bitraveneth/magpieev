"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

export function ThemeToggle({
  inverted = false,
  onAccent = false,
}: {
  inverted?: boolean;
  onAccent?: boolean;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations("theme");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button
        type="button"
        className={
          onAccent
            ? "inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/15 bg-black/5 text-black/70"
            : inverted
              ? "inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white/70"
              : "inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-muted"
        }
        aria-label={t("toggle")}
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={
        onAccent
          ? "inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/15 bg-black/5 text-black transition-colors hover:bg-black/10"
          : inverted
            ? "inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
            : "inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-surface-elevated"
      }
      aria-label={isDark ? t("light") : t("dark")}
      title={t("toggle")}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
