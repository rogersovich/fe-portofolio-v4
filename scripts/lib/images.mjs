// Shared by r2-images.mjs and upload-images.mjs
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import sharp from "sharp";
import { IMAGE_BASE_URL, IMAGE_WIDTHS, R2_BUCKET, variantKey } from "../../config/images.mjs";

export const ROOT = process.cwd();
export const WORK_DIR = ".r2-images"; // gitignored
export const ORIGINALS_DIR = join(WORK_DIR, "originals");
export const VARIANTS_DIR = join(WORK_DIR, "variants");

const WEBP_QUALITY = 82;
const CONTENT_TYPES = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
};

export function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

export function listFiles(dir, pattern = /./) {
  if (!existsSync(join(ROOT, dir))) return [];
  return readdirSync(join(ROOT, dir), { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile() && !f.name.startsWith(".") && pattern.test(f.name))
    .map((f) => join(f.parentPath, f.name).slice(ROOT.length + 1))
    .sort();
}

export const contentFiles = () => ["content", "data"].flatMap((d) => listFiles(d, /\.(md|json)$/));

/** Fails unless config/images.mjs is filled in. */
export function requireR2Config() {
  if (!R2_BUCKET) fail("R2_BUCKET is empty. Set the bucket name in config/images.mjs");
  if (!/^https:\/\/[^/]+$/.test(IMAGE_BASE_URL)) {
    fail(
      "IMAGE_BASE_URL is not set in config/images.mjs.\n" +
        '  Use the public bucket URL without trailing slash, e.g. "https://img.example.com"'
    );
  }
}

/** Runs `fn` over `items`, a few at a time. */
export async function eachLimit(items, limit, fn) {
  const queue = [...items];
  const worker = async () => {
    while (queue.length) await fn(queue.shift());
  };
  await Promise.all(Array.from({ length: limit }, worker));
}

/** Writes the WebP variants of one image. Returns [{ key, file }] for upload. */
export async function buildVariants(source, key, { force = false } = {}) {
  const objects = [];
  for (const width of IMAGE_WIDTHS) {
    const objectKey = variantKey(key, width);
    const file = join(VARIANTS_DIR, objectKey);
    if (force || !existsSync(join(ROOT, file))) {
      mkdirSync(dirname(join(ROOT, file)), { recursive: true });
      await sharp(join(ROOT, source), { animated: true })
        .rotate() // apply EXIF orientation before metadata is dropped
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: WEBP_QUALITY })
        .toFile(join(ROOT, file));
    }
    objects.push({ key: objectKey, file });
  }
  return objects;
}

/** Uploads objects with the user's own `wrangler login` session. */
export function uploadObjects(objects) {
  const byType = Map.groupBy(objects, (o) => CONTENT_TYPES[extname(o.key).toLowerCase()]);
  if (byType.has(undefined)) fail(`Unsupported image type: ${byType.get(undefined)[0].key}`);

  mkdirSync(join(ROOT, WORK_DIR), { recursive: true });
  for (const [type, items] of byType) {
    const manifest = join(ROOT, WORK_DIR, "upload-manifest.json");
    writeFileSync(
      manifest,
      JSON.stringify(items.map((o) => ({ key: o.key, file: join(ROOT, o.file) })))
    );
    const result = spawnSync(
      "npx",
      [
        "--yes", "wrangler@4", "r2", "bulk", "put", R2_BUCKET,
        "--filename", manifest,
        "--content-type", type,
        // File names are unique per image, so browsers may cache them forever
        "--cache-control", "public, max-age=31536000, immutable",
        "--remote",
      ],
      { stdio: "inherit" }
    );
    if (result.status !== 0) {
      fail("Upload to R2 failed. Not logged in? Run `npx wrangler@4 login` and try again.");
    }
  }
}

/** Returns the keys that are not publicly served as WebP from IMAGE_BASE_URL. */
export async function findUnreachable(keys) {
  const missing = [];
  await eachLimit(keys, 10, async (key) => {
    let reason;
    try {
      const res = await fetch(`${IMAGE_BASE_URL}/${key}`, {
        method: "HEAD",
        signal: AbortSignal.timeout(15000),
      });
      const type = res.headers.get("content-type") ?? "";
      if (!res.ok) reason = `HTTP ${res.status}`;
      else if (!type.startsWith("image/webp")) reason = `content-type "${type}"`;
    } catch (err) {
      reason = err.cause?.code ?? err.message;
    }
    if (reason) missing.push(`${key} (${reason})`);
  });
  return missing.sort();
}

/** Replaces strings in a file. Returns true when something changed. */
export function replaceInFile(file, replacements) {
  const before = readFileSync(join(ROOT, file), "utf8");
  let after = before;
  for (const [from, to] of replacements) after = after.replaceAll(from, to);
  if (after === before) return false;
  writeFileSync(join(ROOT, file), after);
  return true;
}
