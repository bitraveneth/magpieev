/**
 * Sync browse-by-budget car images from ../image/Brnad name → public/images/budget
 * Copies WebP as-is (no re-encode). Run: npm run sync:budget-images
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE = path.resolve(__dirname, "..");
const SRC = path.join(WEBSITE, "..", "image", "Brnad name");
const DEST = path.join(WEBSITE, "public", "images", "budget");

/** Source filename → public budget slug */
const MAP = [
  ["getImage.webp", "under-40.webp"],
  ["getImage (1).webp", "40-60.webp"],
  ["getImage (2).webp", "60-80.webp"],
  ["getImage (3).webp", "80-100.webp"],
  ["getImage (4).webp", "over-100.webp"],
  ["getImage (5).webp", "all.webp"],
];

function main() {
  if (!fs.existsSync(SRC)) {
    console.error("Budget image source not found:", SRC);
    process.exit(1);
  }

  fs.mkdirSync(DEST, { recursive: true });

  for (const destFile of MAP.map(([, dest]) => dest)) {
    const destPath = path.join(DEST, destFile);
    if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
  }

  for (const old of fs.readdirSync(DEST)) {
    if (/\.png$/i.test(old)) fs.unlinkSync(path.join(DEST, old));
  }

  let copied = 0;
  for (const [srcFile, destFile] of MAP) {
    const srcPath = path.join(SRC, srcFile);
    if (!fs.existsSync(srcPath)) {
      console.warn("Missing:", srcPath);
      continue;
    }
    fs.copyFileSync(srcPath, path.join(DEST, destFile));
    const kb = Math.round(fs.statSync(path.join(DEST, destFile)).size / 1024);
    console.log(` ${srcFile} → ${destFile} (${kb} KB)`);
    copied++;
  }

  if (copied === 0) {
    console.error("No budget images copied. Check:", SRC);
    process.exit(1);
  }

  console.log(`Budget images synced (${copied} WebP).`);
}

main();
