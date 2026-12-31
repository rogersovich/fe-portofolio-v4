// Single place for image hosting settings. Used by the app and by scripts/.

/** Public URL of the R2 bucket, no trailing slash. Empty = R2 not in use yet. */
export const IMAGE_BASE_URL = "https://img.dimasroger.my.id";

/** Name of the R2 bucket that `npm run r2` and the pre-commit hook upload to. */
export const R2_BUCKET = "portofolio-images";

/** Every image exists as WebP in each of these widths (never enlarged). */
export const IMAGE_WIDTHS = [400, 800, 1200];

/** Content refers to R2 images as /media/<key>.webp, independent of the host. */
export const MEDIA_PREFIX = "/media/";

/** "project/abc" + 800 -> "project/abc-800.webp" (object key in the bucket). */
export const variantKey = (key, width) => `${key}-${width}.webp`;

/** "/media/project/abc.webp" -> "project/abc" */
export const keyFromRef = (ref) =>
  ref.slice(MEDIA_PREFIX.length).replace(/\.webp$/, "");
