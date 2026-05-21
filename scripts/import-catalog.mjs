/**
 * Reads price lists from d:\Magpie EV\*.xlsx and writes src/data/imported-catalog.json
 * Run: node scripts/import-catalog.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import XLSX from "xlsx";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const EXCEL_ROOT = path.resolve(ROOT, "..");
const OUT = path.join(ROOT, "src/data/imported-catalog.json");

const DEFAULT_CONTACT = {
  whatsapp: "+442071234567",
  phone: "+442071234567",
  email: "hello@magpieev.com",
  messageTemplate:
    "Hi Magpie EV, I'm interested in the {brand} {model} ({year}).",
};

import { resolveImageKey } from "./vehicle-images.mjs";

function vehicleImages(series, modelCode, brandSlug) {
  const { key } = resolveImageKey(series, modelCode, brandSlug);
  return [`/images/vehicles/${key}.jpg`];
}

function slugify(...parts) {
  return parts
    .filter(Boolean)
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function parseNum(v) {
  if (v === "" || v == null) return undefined;
  const n = Number(String(v).replace(/,/g, "").trim());
  return Number.isFinite(n) ? n : undefined;
}

function inferBrand(seriesOrModel) {
  const s = String(seriesOrModel).toLowerCase();
  if (s.includes("byd") || /sealion|seal|han|qin|song|tang|yuan|dolphin|atto/i.test(s))
    return "byd";
  if (s.includes("zeekr") || /9x|8x/i.test(s)) return "zeekr";
  if (s.includes("lynk") || s.includes("co 900")) return "lynk-co";
  if (s.includes("voyah") || s.includes("free") || s.includes("dreamer"))
    return "voyah";
  if (s.includes("tesla")) return "tesla";
  return "byd";
}

/** Rough EV specs from model name keywords */
function inferSpecs(series, model, brandSlug) {
  const text = `${series} ${model}`.toLowerCase();
  let bodyType = "sedan";
  let rangeKm = 500;
  let batteryKwh = 70;
  let powerKw = 200;
  let drivetrain = "awd";
  const year = 2026;

  if (/suv|sealion|song|tang|yuan|9x|8x|900/i.test(text)) bodyType = "suv";
  if (/hatch|dolphin|atto/i.test(text)) bodyType = "hatchback";
  if (/coupe|seal(?!ion)/i.test(text)) bodyType = "sedan";
  if (/pickup/i.test(text)) bodyType = "pickup";

  const rangeMatch = text.match(/(\d{3})\s*km/i);
  if (rangeMatch) rangeKm = Number(rangeMatch[1]);
  else if (/701|635|605|545|520|450/.test(text)) {
    const m = text.match(/(701|635|605|545|520|450)/);
    if (m) rangeKm = Number(m[1]);
  }

  if (/70\s*kwh|70kwh/i.test(text)) batteryKwh = 70;
  if (/100\s*kwh|100kwh/i.test(text)) batteryKwh = 100;
  if (/awd|4wd|dual motor/i.test(text)) drivetrain = "awd";
  else if (/rwd|rear/i.test(text)) drivetrain = "rwd";
  else if (/fwd|front/i.test(text)) drivetrain = "fwd";

  if (brandSlug === "zeekr") {
    rangeKm = Math.max(rangeKm, 550);
    batteryKwh = text.includes("70") ? 70 : 100;
    powerKw = text.includes("hyper") ? 400 : 300;
  }
  if (brandSlug === "lynk-co") {
    rangeKm = 200;
    batteryKwh = 40;
    powerKw = 250;
    if (/1\.5t/i.test(text)) powerKw = 180;
  }

  return { rangeKm, batteryKwh, powerKw, drivetrain, seats: 5, year, bodyType };
}

function mapAvailability(status) {
  const s = String(status || "").toLowerCase();
  if (s.includes("sold")) return "sold_out";
  if (s.includes("order") || s.includes("pre")) return "pre_order";
  return "in_stock";
}

function parseByd(filePath) {
  const wb = XLSX.readFile(filePath);
  const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {
    header: 1,
    defval: "",
  });
  const items = [];
  let series = "";
  let model = "";
  let guidePrice = 0;
  let fcaPrice = 0;
  let colors = [];
  let isOrder = false;
  let hasCurrent = false;

  const flush = () => {
    if (!hasCurrent || (!model && !series)) return;
    const brandSlug = "byd";
    const specs = inferSpecs(series, model, brandSlug);
    const name = [series.replace(/（.*?）/g, "").trim(), model]
      .filter(Boolean)
      .join(" ");
    const slug = slugify("byd", series, model) || slugify("byd", series, String(items.length));
    const usd = fcaPrice ? Math.round(fcaPrice / 7.25) : undefined;
    items.push({
      slug,
      brandSlug,
      series: series.trim(),
      modelCode: model.trim(),
      name: { en: name || model || series },
      description: {
        en: `BYD ${name}. ${colors.length} exterior/interior combinations available. Pricing indicative — contact for current FX and delivery.`,
      },
      images: vehicleImages(series, model, brandSlug),
      specs,
      price: {
        amount: usd || guidePrice || fcaPrice || 0,
        currency: usd ? "USD" : "CNY",
        displayNote: usd
          ? `FCA from ¥${fcaPrice?.toLocaleString() || "—"} · Guide ¥${guidePrice?.toLocaleString() || "—"}`
          : `Guide price ¥${guidePrice?.toLocaleString() || "—"}`,
      },
      availability: isOrder ? "pre_order" : "in_stock",
      colors: [...colors],
      source: "Alice BYD price list 2026.xlsx",
      contact: { ...DEFAULT_CONTACT },
    });
    colors = [];
    isOrder = false;
    hasCurrent = false;
  };

  for (const row of rows.slice(1)) {
    if (row[0]) series = String(row[0]).trim();
    if (row[1]) {
      if (hasCurrent) flush();
      model = String(row[1]).trim();
      guidePrice = parseNum(row[2]) || 0;
      fcaPrice = parseNum(row[5]) || 0;
      isOrder = /order/i.test(series + model);
      colors = [];
      hasCurrent = true;
    }
    const ext = String(row[3] || "").trim();
    const int = String(row[4] || "").trim();
    if (ext || int) {
      colors.push({
        exterior: ext || "—",
        interior: int || "—",
        guidePriceRmb: guidePrice || undefined,
        fcaPriceRmb: fcaPrice || undefined,
      });
    }
  }
  if (hasCurrent) flush();
  return items;
}

function parseAliceVehicle(filePath) {
  const wb = XLSX.readFile(filePath);
  const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {
    header: 1,
    defval: "",
  });
  const items = [];
  let modelLine = "";

  for (const row of rows.slice(1)) {
    if (row[0]) modelLine = String(row[0]).trim();
    const config = String(row[1] || "").trim();
    if (!modelLine || !config) continue;
    if (/奇骏|nissan/i.test(modelLine + config)) continue;

    const colorCombo = String(row[2] || "").trim();
    const priceRmbWan = parseNum(row[3]);
    const priceUsd = parseNum(row[4]);
    const brandSlug = inferBrand(modelLine);
    const specs = inferSpecs(modelLine, config, brandSlug);
    const slug = slugify(brandSlug, modelLine, config);

    items.push({
      slug,
      brandSlug,
      series: modelLine,
      modelCode: config,
      name: { en: `${modelLine} ${config}`.trim() },
      description: {
        en: `${modelLine} — ${config}. ${colorCombo ? `Colors: ${colorCombo}.` : ""} Export pricing from supplier list.`,
      },
      images: vehicleImages(modelLine, config, brandSlug),
      specs,
      price: {
        amount: priceUsd || (priceRmbWan ? priceRmbWan * 10000 : 0),
        currency: priceUsd ? "USD" : "CNY",
        displayNote: priceUsd
          ? `List USD $${priceUsd.toLocaleString()}`
          : priceRmbWan
            ? `¥${(priceRmbWan * 10000).toLocaleString()} RMB`
            : undefined,
      },
      availability: "in_stock",
      colors: colorCombo
        ? [{ exterior: colorCombo, interior: colorCombo }]
        : [],
      source: "Alice Vehicle PriceList 2026.xlsx",
      contact: { ...DEFAULT_CONTACT },
    });
  }
  return items;
}

function parseZeekrInventory(filePath) {
  const wb = XLSX.readFile(filePath);
  const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {
    header: 1,
    defval: "",
  });
  const items = [];

  for (const row of rows.slice(1)) {
    const model = String(row[0] || "").trim();
    if (!model) continue;
    const exterior = String(row[1] || "").trim();
    const interior = String(row[2] || "").trim();
    const options = [row[3], row[4], row[5], row[6], row[7]]
      .map((o) => String(o || "").trim())
      .filter(Boolean);
    const priceUsd = parseNum(row[8]);
    const status = String(row[9] || "").trim();
    const vin = String(row[11] || "").trim();
    const brandSlug = "zeekr";
    const specs = inferSpecs("Zeekr", model, brandSlug);
    const slug = slugify("zeekr-9x", model, vin.slice(-6) || exterior);

    items.push({
      slug,
      brandSlug,
      series: "Zeekr 9X",
      modelCode: model,
      vin,
      name: { en: `Zeekr ${model}` },
      description: {
        en: `Zeekr 9X ${model} — ${exterior} exterior, ${interior} interior.${options.length ? ` Options: ${options.join(", ")}.` : ""}${vin ? ` VIN: ${vin}.` : ""}`,
      },
      images: vehicleImages("Zeekr 9X", model, brandSlug),
      specs,
      price: {
        amount: priceUsd || 0,
        currency: "USD",
        displayNote: `EXW Horgos · ${status || "Available"}`,
      },
      availability: mapAvailability(status),
      colors: [{ exterior, interior, priceUsd }],
      options,
      source: "ZEEKR 9X 17.05.2026.xlsx",
      contact: { ...DEFAULT_CONTACT },
    });
  }
  return items;
}

// --- Main ---
const all = [];
const errors = [];

const bydPath = path.join(EXCEL_ROOT, "Alice BYD price list 2026.xlsx");
const alicePath = path.join(EXCEL_ROOT, "Alice Vehicle PriceList 2026.xlsx");
const zeekrPath = path.join(EXCEL_ROOT, "ZEEKR 9X  17.05.2026.xlsx");
const voyahPath = path.join(EXCEL_ROOT, "Voyah.xlsx");

try {
  all.push(...parseByd(bydPath));
} catch (e) {
  errors.push({ file: "BYD", error: e.message });
}

try {
  all.push(...parseAliceVehicle(alicePath));
} catch (e) {
  errors.push({ file: "Alice Vehicle", error: e.message });
}

try {
  all.push(...parseZeekrInventory(zeekrPath));
} catch (e) {
  errors.push({ file: "ZEEKR", error: e.message });
}

try {
  XLSX.readFile(voyahPath);
  errors.push({
    file: "Voyah",
    error: "File read OK but parser not implemented — re-export file if corrupt",
  });
} catch (e) {
  errors.push({ file: "Voyah.xlsx", error: e.message + " (file may be corrupt — please re-save and re-upload)" });
}

// Dedupe slugs
const seen = new Map();
for (const v of all) {
  let slug = v.slug;
  let i = 2;
  while (seen.has(slug)) {
    slug = `${v.slug}-${i++}`;
  }
  seen.set(slug, true);
  v.slug = slug;
}

// Mark first 8 as featured
all.slice(0, 8).forEach((v) => {
  v.featured = true;
});

const brandSlugs = [...new Set(all.map((v) => v.brandSlug))];
const brands = [
  {
    slug: "byd",
    name: { en: "BYD" },
    country: "China",
    logoInitials: "BYD",
    description: {
      en: "Full BYD EV range from Alice 2026 price list — multiple trims and color combinations.",
    },
  },
  {
    slug: "zeekr",
    name: { en: "Zeekr" },
    country: "China",
    logoInitials: "ZK",
    description: {
      en: "Premium Geely-group EVs. Zeekr 9X inventory with VIN-level availability.",
    },
  },
  {
    slug: "lynk-co",
    name: { en: "Lynk & Co" },
    country: "China",
    logoInitials: "L&C",
    description: {
      en: "Lynk & Co 900 and hybrid/EV models — export pricing from partner list.",
    },
  },
  {
    slug: "voyah",
    name: { en: "Voyah" },
    country: "China",
    logoInitials: "VY",
    description: {
      en: "Dongfeng premium EV brand — contact for Voyah pricing (file pending re-upload).",
    },
  },
].filter((b) => brandSlugs.includes(b.slug) || b.slug === "voyah");

const output = {
  generatedAt: new Date().toISOString(),
  vehicleCount: all.length,
  errors,
  brands,
  vehicles: all,
};

fs.writeFileSync(OUT, JSON.stringify(output, null, 2), "utf8");
console.log(`Wrote ${all.length} vehicles to ${OUT}`);
if (errors.length) console.log("Warnings:", errors);
