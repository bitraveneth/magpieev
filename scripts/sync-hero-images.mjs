/**
 * Sync + resize hero images from ../image → public/images/hero
 * Both cars are fitted into the same transparent frame so CSS can size them identically.
 * Run: npm run sync:hero-images
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE = path.resolve(__dirname, "..");
const SRC = path.join(WEBSITE, "..", "image");
const DEST = path.join(WEBSITE, "public", "images", "hero");
const MANIFEST = path.join(DEST, "manifest.json");

/** Shared hero frame — both cutouts use identical pixel dimensions */
const FRAME_WIDTH = 960;
const FRAME_HEIGHT = 540;
const WEBP_QUALITY = 82;

const LYNK_FILE = "lynk-co-900.webp";
const BYD_FILE = "byd-sealion-6.webp";

function pick(files, test) {
  return files.find((f) => test(f.toLowerCase()));
}

async function optimizeHero(inputPath, outputPath) {
  await sharp(inputPath)
    .rotate()
    .resize(FRAME_WIDTH, FRAME_HEIGHT, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .webp({ quality: WEBP_QUALITY, alphaQuality: 100, effort: 4 })
    .toFile(outputPath);

  return { width: FRAME_WIDTH, height: FRAME_HEIGHT };
}

async function main() {
  if (!fs.existsSync(SRC)) {
    const hasOutputs = [LYNK_FILE, BYD_FILE].every((f) =>
      fs.existsSync(path.join(DEST, f))
    );
    if (hasOutputs) {
      console.log("No source folder; keeping existing hero images in", DEST);
      return;
    }
    console.log("No folder at", SRC);
    process.exit(1);
  }

  const images = fs
    .readdirSync(SRC)
    .filter((f) => /\.(webp|png)$/i.test(f));
  if (images.length === 0) {
    console.log("Add hero images to:", SRC);
    process.exit(1);
  }

  const bydSrc =
    pick(images, (f) => /\(9\)|sealion|byd/.test(f)) ?? images[0];
  const lynkSrc =
    pick(images, (f) => /\(10\)|lynk|900/.test(f) && f !== bydSrc) ??
    images.find((f) => f !== bydSrc) ??
    images[1];

  fs.mkdirSync(DEST, { recursive: true });

  for (const old of fs.readdirSync(DEST)) {
    if (/^byd-sealion-6\.|^lynk-co-900\./i.test(old)) {
      fs.unlinkSync(path.join(DEST, old));
    }
  }

  const [lynkMeta, bydMeta] = await Promise.all([
    optimizeHero(path.join(SRC, lynkSrc), path.join(DEST, LYNK_FILE)),
    optimizeHero(path.join(SRC, bydSrc), path.join(DEST, BYD_FILE)),
  ]);

  const manifest = {
    version: Date.now(),
    frame: { width: FRAME_WIDTH, height: FRAME_HEIGHT },
    left: { file: LYNK_FILE, ...lynkMeta },
    right: { file: BYD_FILE, ...bydMeta },
  };
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));

  const lynkKb = Math.round(fs.statSync(path.join(DEST, LYNK_FILE)).size / 1024);
  const bydKb = Math.round(fs.statSync(path.join(DEST, BYD_FILE)).size / 1024);

  console.log("Hero images reset to shared frame", `${FRAME_WIDTH}x${FRAME_HEIGHT}:`);
  console.log(" ", lynkSrc, "->", LYNK_FILE, `(left, ${lynkKb} KB)`);
  console.log(" ", bydSrc, "->", BYD_FILE, `(right, ${bydKb} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
