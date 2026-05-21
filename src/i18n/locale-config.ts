import { futureLocales, routing } from "./routing";

export type LocaleOption = {
  code: string;
  flag: string;
  country: string;
  language: string;
  active: boolean;
};

const localeMeta: Record<string, Omit<LocaleOption, "code" | "active">> = {
  en: { flag: "🇬🇧", country: "English", language: "English" },
  fr: { flag: "🇫🇷", country: "France", language: "Français" },
  de: { flag: "🇩🇪", country: "Germany", language: "Deutsch" },
  es: { flag: "🇪🇸", country: "Spain", language: "Español" },
  ar: { flag: "🇦🇪", country: "UAE", language: "العربية" },
  zh: { flag: "🇨🇳", country: "China", language: "中文" },
  ja: { flag: "🇯🇵", country: "Japan", language: "日本語" },
};

export function getLocaleOptions(): LocaleOption[] {
  const active = routing.locales.map((code) => ({
    code,
    ...localeMeta[code],
    active: true,
  }));

  const upcoming = futureLocales.map(({ code, label }) => ({
    code,
    flag: localeMeta[code]?.flag ?? "🌐",
    country: localeMeta[code]?.country ?? label,
    language: label,
    active: false,
  }));

  return [...active, ...upcoming];
}

export function getLocaleMeta(code: string) {
  return localeMeta[code] ?? { flag: "🌐", country: code, language: code };
}
