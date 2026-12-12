// next/image loader: photos are resized once at build (scripts/resize-photos.mjs) into
// public/w/, since Vercel's own resizer is metered. Any other src goes out unchanged.

/** Folders in public/ whose .webp photos are resized. */
export const DIRS = ["villa/optimized", "images/guides", "images/optimized"];
/** Widths made for each photo; also next.config's deviceSizes. */
export const WIDTHS = [384, 768, 1280, 1920];

const LOCAL = new RegExp(`^/((?:${DIRS.join("|")})/[^/]+)\\.webp$`);

export default function loader({ src, width }) {
  const m = LOCAL.exec(src);
  if (!m) return src;
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS.at(-1);
  return `/w/${m[1]}-${w}.webp`;
}
