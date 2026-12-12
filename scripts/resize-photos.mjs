// Runs before every build: makes the resized copies lib/image-loader.mjs points at.
// Throws on any failure, so a missing size fails the build instead of a broken photo live.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { DIRS, WIDTHS } from "../lib/image-loader.mjs";

let made = 0;
for (const dir of DIRS) {
  const out = path.join("public/w", dir);
  await fs.mkdir(out, { recursive: true });
  for (const f of await fs.readdir(path.join("public", dir))) {
    if (!f.endsWith(".webp")) continue;
    const src = path.join("public", dir, f);
    const age = (await fs.stat(src)).mtimeMs;
    const img = sharp(src); // decoded once, cloned per width
    await Promise.all(WIDTHS.map(async (w) => {
      const dest = path.join(out, `${f.slice(0, -5)}-${w}.webp`);
      const done = await fs.stat(dest).then((s) => s.mtimeMs >= age, () => false);
      if (done) return;
      // Big copies fill a screen at most once: a lower quality there saves the most bytes for the least loss.
      await img.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: w >= 1280 ? 62 : 72 }).toFile(dest);
      made++;
    }));
  }
}
console.log(`resize-photos: ${made} made`);
