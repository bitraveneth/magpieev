import fs from "fs";
import path from "path";
import { getVehicleBySlug } from "@/lib/vehicles";
import type { Vehicle } from "@/types/vehicle";

const HERO_PUBLIC_DIR = path.join(process.cwd(), "public", "images", "hero");
const MANIFEST_PATH = path.join(HERO_PUBLIC_DIR, "manifest.json");

/** Left = Lynk (image 10), Right = BYD Sealion (image 9) */
const HERO_CONFIG = [
  {
    file: "lynk-co-900.webp",
    slug: "lynk-co-2026-lynk-co-900-1-5t-ultra-awd",
    fallbackName: "Lynk & Co 900",
    width: 960,
    height: 540,
  },
  {
    file: "byd-sealion-6.webp",
    slug: "byd-sealion-06ev-2025model-2026model-520-leader-edition",
    fallbackName: "BYD Sealion 6",
    width: 960,
    height: 540,
  },
] as const;

type HeroManifest = {
  version?: number;
  left?: { width: number; height: number };
  right?: { width: number; height: number };
};

function readManifest(): HeroManifest | null {
  try {
    if (!fs.existsSync(MANIFEST_PATH)) return null;
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8")) as HeroManifest;
  } catch {
    return null;
  }
}

export type HeroCarDisplay = {
  src: string;
  name: string;
  href: string;
  width: number;
  height: number;
};

function heroImageSrc(
  cfg: (typeof HERO_CONFIG)[number],
  manifest: HeroManifest | null,
  vehicle: Vehicle | undefined
): string {
  const heroPath = path.join(HERO_PUBLIC_DIR, cfg.file);
  if (fs.existsSync(heroPath)) {
    const v = manifest?.version;
    return v
      ? `/images/hero/${cfg.file}?v=${v}`
      : `/images/hero/${cfg.file}`;
  }

  const fallback = vehicle?.images?.[0];
  if (fallback) return fallback;

  return `/images/hero/${cfg.file}`;
}

function toDisplay(
  vehicle: Vehicle | undefined,
  cfg: (typeof HERO_CONFIG)[number],
  locale: string,
  manifest: HeroManifest | null,
  side: "left" | "right"
): HeroCarDisplay {
  const dims = manifest?.[side];

  return {
    src: heroImageSrc(cfg, manifest, vehicle),
    name: vehicle?.name[locale] ?? vehicle?.name.en ?? cfg.fallbackName,
    href: `/vehicles/${vehicle?.slug ?? cfg.slug}`,
    width: dims?.width ?? cfg.width,
    height: dims?.height ?? cfg.height,
  };
}

export function getHeroDisplayCars(locale = "en"): {
  left: HeroCarDisplay;
  right: HeroCarDisplay;
} {
  const manifest = readManifest();
  const [leftCfg, rightCfg] = HERO_CONFIG;

  return {
    left: toDisplay(
      getVehicleBySlug(leftCfg.slug),
      leftCfg,
      locale,
      manifest,
      "left"
    ),
    right: toDisplay(
      getVehicleBySlug(rightCfg.slug),
      rightCfg,
      locale,
      manifest,
      "right"
    ),
  };
}
