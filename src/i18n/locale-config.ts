import { futureLocales, routing } from "./routing";

export type LocaleOption = {
  code: string;
  flag: string;
  /** ISO 3166-1 alpha-2 country code for flag-icons CSS */
  flagCode: string;
  country: string;
  language: string;
  /** Short uppercase label for compact display (e.g. "EN") */
  short: string;
  active: boolean;
};

const localeMeta: Record<string, Omit<LocaleOption, "code" | "active">> = {
  en: { flag: "🇬🇧", flagCode: "gb", country: "English", language: "English", short: "EN" },
  fr: { flag: "🇫🇷", flagCode: "fr", country: "France", language: "Français", short: "FR" },
  de: { flag: "🇩🇪", flagCode: "de", country: "Germany", language: "Deutsch", short: "DE" },
  es: { flag: "🇪🇸", flagCode: "es", country: "Spain", language: "Español", short: "ES" },
  ar: { flag: "🇦🇪", flagCode: "ae", country: "UAE", language: "العربية", short: "AR" },
  zh: { flag: "🇨🇳", flagCode: "cn", country: "China", language: "中文", short: "ZH" },
  ja: { flag: "🇯🇵", flagCode: "jp", country: "Japan", language: "日本語", short: "JA" },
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
    flagCode: localeMeta[code]?.flagCode ?? "",
    country: localeMeta[code]?.country ?? label,
    language: label,
    short: code.toUpperCase().slice(0, 2),
    active: false,
  }));

  return [...active, ...upcoming];
}

export function getLocaleMeta(code: string) {
  return localeMeta[code] ?? { flag: "🌐", flagCode: "", country: code, language: code, short: code.toUpperCase() };
}
