/**
 * Royalty-free images only (Pexels License — free for commercial use).
 * Replace files in public/images/vehicles/ with your own photos anytime.
 */

const PEXELS = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

/** Distinct Pexels EV/car photos per model line */
export const IMAGE_RULES = [
  { test: /zeekr.*9x|9x\s*hyper|9x\s*ultra|9x\s*obsidian/i, key: "zeekr-9x", url: PEXELS("3593921") },
  { test: /zeekr.*8x|8x/i, key: "zeekr-8x", url: PEXELS("2365572") },

  { test: /lynk.*900|co\s*900/i, key: "lynk-900", url: PEXELS("170811") },

  { test: /sealion/i, key: "byd-sealion", url: PEXELS("3802510") },
  { test: /seal\s*06\s*gt|seal06\s*gt/i, key: "byd-seal06-gt", url: PEXELS("210019") },
  { test: /\bseal\b/i, key: "byd-seal", url: PEXELS("9190737") },

  { test: /han/i, key: "byd-han", url: PEXELS("116675") },
  { test: /qin/i, key: "byd-qin", url: PEXELS("244206") },
  { test: /song/i, key: "byd-song", url: PEXELS("1149137") },
  { test: /tang/i, key: "byd-tang", url: PEXELS("112460") },

  { test: /dolphin|atto|yuan|e7|e2/i, key: "byd-compact", url: PEXELS("1592384") },

  { test: /.*/, brand: "zeekr", key: "zeekr-generic", url: PEXELS("3593921") },
  { test: /.*/, brand: "lynk-co", key: "lynk-generic", url: PEXELS("170811") },
  { test: /.*/, brand: "byd", key: "byd-generic", url: PEXELS("3802510") },
  { test: /.*/, key: "ev-generic", url: PEXELS("3802510") },
];

export function resolveImageKey(series, modelCode, brandSlug) {
  const text = `${series} ${modelCode}`.trim();
  for (const rule of IMAGE_RULES) {
    if (rule.brand && rule.brand !== brandSlug) continue;
    if (rule.test.test(text)) {
      return { key: rule.key, url: rule.url };
    }
  }
  return { key: "ev-generic", url: PEXELS("3802510") };
}
