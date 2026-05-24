/** Map colour names from price lists to display hex (approximate) */
const COLOR_MAP: Record<string, string> = {
  "smoky grey": "#5c5e62",
  "smoke grey": "#5c5e62",
  "night black": "#1a1a1a",
  "ocean blue": "#1e4b7a",
  "ocean grey": "#6b7280",
  "warm white": "#f5f0e8",
  "snowy white": "#f8fafc",
  "cloud sea gray": "#9ca3af",
  "cloud sea grey": "#9ca3af",
  "all color": "#94a3b8",
  white: "#f1f5f9",
  black: "#171717",
  blue: "#2563eb",
  brown: "#78350f",
  grey: "#6b7280",
  gray: "#6b7280",
  red: "#dc2626",
  silver: "#c0c4cc",
  green: "#15803d",
  gold: "#ca8a04",
  beige: "#d6cfc4",
  "obsidian black": "#0f0f0f",
  "obsidian gold interior": "#3d3520",
};

export function colorToHex(name: string): string {
  const key = name.trim().toLowerCase().replace(/\s+/g, " ");
  if (COLOR_MAP[key]) return COLOR_MAP[key];
  for (const [k, hex] of Object.entries(COLOR_MAP)) {
    if (key.includes(k)) return hex;
  }
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue} 35% 45%)`;
}

export function isLightColor(hex: string): boolean {
  if (hex.startsWith("hsl")) return false;
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 160;
}

/** Tinted pill background / border for colour option buttons */
export function colorPillStyles(hex: string, selected: boolean, strong = false) {
  const bgMix = strong ? (selected ? "28%" : "18%") : selected ? "18%" : "12%";
  const borderMix = strong
    ? selected
      ? "65%"
      : "32%"
    : selected
      ? "55%"
      : "22%";
  return {
    backgroundColor: `color-mix(in srgb, ${hex} ${bgMix}, var(--background))`,
    borderColor: selected
      ? `color-mix(in srgb, ${hex} ${borderMix}, var(--brand-navy))`
      : `color-mix(in srgb, ${hex} ${borderMix}, var(--border))`,
  } as const;
}
