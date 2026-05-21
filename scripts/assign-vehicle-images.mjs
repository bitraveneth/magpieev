/**
 * Downloads unique vehicle images and updates imported-catalog.json
 * Run: node scripts/assign-vehicle-images.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { IMAGE_RULES, resolveImageKey } from "./vehicle-images.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CATALOG_PATH = path.join(ROOT, "src/data/imported-catalog.json");
const IMG_DIR = path.join(ROOT, "public/images/vehicles");

async function downloadImage(url, dest) {
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) {
    console.warn("Failed", res.status, url.slice(0, 90));
    return false;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1000) {
    console.warn("Too small, skip", dest);
    return false;
  }
  fs.writeFileSync(dest, buf);
  return true;
}

async function main() {
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));
  fs.mkdirSync(IMG_DIR, { recursive: true });

  const keysToDownload = new Map();
  for (const v of catalog.vehicles) {
    const { key, url } = resolveImageKey(v.series || "", v.modelCode || "", v.brandSlug);
    keysToDownload.set(key, url);
    v.imageKey = key;
  }

  console.log(`Downloading ${keysToDownload.size} unique images...`);
  let ok = 0;
  for (const [key, url] of keysToDownload) {
    const dest = path.join(IMG_DIR, `${key}.jpg`);
    if (await downloadImage(url, dest)) ok++;
    else console.warn("Skip", key);
  }
  console.log(`Downloaded/verified ${ok}/${keysToDownload.size} files in public/images/vehicles/`);

  for (const v of catalog.vehicles) {
    const key = v.imageKey || "ev-generic";
    v.images = [`/images/vehicles/${key}.jpg`];
    delete v.imageKey;
  }

  catalog.imagesUpdatedAt = new Date().toISOString();
  fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2), "utf8");
  console.log(`Updated ${catalog.vehicles.length} vehicles in imported-catalog.json`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
