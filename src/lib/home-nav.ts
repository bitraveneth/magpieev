import type { LucideIcon } from "lucide-react";
import { Battery, Car, Sparkles, Truck, Zap } from "lucide-react";

export type HomeCategory = {
  labelKey: string;
  href: string;
  icon: LucideIcon;
};

export const HOME_CATEGORIES: HomeCategory[] = [
  { labelKey: "catEv", href: "/vehicles", icon: Zap },
  { labelKey: "catByd", href: "/vehicles?brand=byd", icon: Battery },
  { labelKey: "catZeekr", href: "/vehicles?brand=zeekr", icon: Sparkles },
  { labelKey: "catSuv", href: "/vehicles?body=suv", icon: Truck },
  { labelKey: "catSedan", href: "/vehicles?body=sedan", icon: Car },
  { labelKey: "catInStock", href: "/vehicles?inStock=1", icon: Car },
];

export const BUDGET_CARD_LINKS = [
  { labelKey: "budgetUnder40", budget: "under-40" },
  { labelKey: "budget40_60", budget: "40-60" },
  { labelKey: "budget60_80", budget: "60-80" },
  { labelKey: "budget80_100", budget: "80-100" },
  { labelKey: "budgetOver100", budget: "over-100" },
  { labelKey: "budgetAll", budget: null },
] as const;
