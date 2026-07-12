// ---------------------------------------------------------------------------
// scripts/optimize-images.mjs — Converts large PNGs to WebP for production
// Run: node scripts/optimize-images.mjs
// ---------------------------------------------------------------------------
import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";
import { join, extname } from "node:path";

const IMAGES_DIR = join(import.meta.dirname, "..", "public", "images");
const MIN_SIZE_KB = 200; // Only convert images larger than 200KB
const WEBP_QUALITY = 80;

async function optimize() {
  const files = await readdir(IMAGES_DIR);
  let converted = 0;
  let saved = 0;

  for (const file of files) {
    const ext = extname(file).toLowerCase();
    if (ext !== ".png") continue;

    const inputPath = join(IMAGES_DIR, file);
    const outputPath = join(IMAGES_DIR, file.replace(/\.png$/, ".webp"));

    const info = await stat(inputPath);
    const sizeKB = info.size / 1024;

    if (sizeKB < MIN_SIZE_KB) continue;

    try {
      await sharp(inputPath)
        .webp({ quality: WEBP_QUALITY })
        .toFile(outputPath);

      const newInfo = await stat(outputPath);
      const newKB = newInfo.size / 1024;
      const reduction = ((1 - newKB / sizeKB) * 100).toFixed(1);

      console.log(`✓ ${file} → ${(sizeKB / 1024).toFixed(1)}MB → ${(newKB / 1024).toFixed(1)}MB (${reduction}% smaller)`);
      converted++;
      saved += sizeKB - newKB;
    } catch (err) {
      console.error(`✗ Failed: ${file}`, err.message);
    }
  }

  console.log(`\nDone. ${converted} images converted. Saved ${(saved / 1024).toFixed(1)}MB total.`);
}

optimize();
