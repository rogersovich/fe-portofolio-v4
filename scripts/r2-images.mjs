// Moves existing Cloudinary images to Cloudflare R2. Every step can be re-run.
//
//   npm run r2 download           Cloudinary originals -> .r2-images/originals/
//   npm run r2 variants           WebP variants -> .r2-images/variants/ (--force rebuilds)
//   npm run r2 upload             dry run: show what would be uploaded
//   npm run r2 upload -- --yes    really upload (needs `npx wrangler@4 login`)
//   npm run r2 verify             check that every variant is publicly reachable
//   npm run r2 rewrite            dry run: show which URLs would change
//   npm run r2 rewrite -- --write verify, then replace Cloudinary URLs with /media/...
import { existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { IMAGE_BASE_URL, IMAGE_WIDTHS, MEDIA_PREFIX, R2_BUCKET, keyFromRef, variantKey } from "../config/images.mjs";
import {
  ORIGINALS_DIR, ROOT, VARIANTS_DIR, buildVariants, contentFiles, eachLimit, fail,
  findUnreachable, listFiles, replaceInFile, requireR2Config, uploadObjects,
} from "./lib/images.mjs";

const [command, ...flags] = process.argv.slice(2);

// https://res.cloudinary.com/<cloud>/image/upload/[<transform>/]v123/<folder>/<name>.<ext>
const CLOUDINARY_URL =
  /https:\/\/res\.cloudinary\.com\/[\w-]+\/image\/upload\/(?:[^\s"'()<>]+?\/)?v\d+\/([\w./-]+\.\w+)/g;
const MEDIA_REF = /\/media\/[\w./-]+\.webp/g;
const stripExt = (path) => path.replace(/\.\w+$/, "");

const texts = contentFiles().map((file) => ({ file, text: readFileSync(join(ROOT, file), "utf8") }));

/** Cloudinary URL -> path inside originals/, for everything content still uses. */
const cloudinary = new Map(
  texts.flatMap(({ text }) => [...text.matchAll(CLOUDINARY_URL)].map((m) => [m[0], m[1]]))
);
const leftover = texts.filter(({ text }) => text.replace(CLOUDINARY_URL, "").includes("res.cloudinary.com"));
if (leftover.length) fail(`Unrecognised Cloudinary URL in: ${leftover.map((f) => f.file).join(", ")}`);

/** Every image key content needs, whether already rewritten or not. */
const keys = [
  ...new Set([
    ...[...cloudinary.values()].map(stripExt),
    ...texts.flatMap(({ text }) => text.match(MEDIA_REF) ?? []).map(keyFromRef),
  ]),
].sort();
if (new Set(cloudinary.values()).size !== new Set([...cloudinary.values()].map(stripExt)).size) {
  fail("Two images differ only by extension and would overwrite each other");
}

const megabytes = (objects) =>
  (objects.reduce((sum, o) => sum + statSync(join(ROOT, o.file)).size, 0) / 1e6).toFixed(1);

async function verify() {
  requireR2Config();
  const objectKeys = keys.flatMap((key) => IMAGE_WIDTHS.map((w) => variantKey(key, w)));
  const missing = await findUnreachable(objectKeys);
  if (missing.length) {
    fail(
      `${missing.length} of ${objectKeys.length} images are not reachable at ${IMAGE_BASE_URL}:\n` +
        missing.slice(0, 10).map((m) => `  ${m}`).join("\n")
    );
  }
  console.log(`✔ ${objectKeys.length} images reachable at ${IMAGE_BASE_URL}`);
}

const commands = {
  async download() {
    const failed = [];
    let fetched = 0;
    await eachLimit(cloudinary, 8, async ([url, path]) => {
      const target = join(ROOT, ORIGINALS_DIR, path);
      if (existsSync(target)) return;
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        mkdirSync(dirname(target), { recursive: true });
        // Rename at the end so an interrupted download is never taken for a complete one
        writeFileSync(`${target}.part`, Buffer.from(await res.arrayBuffer()));
        renameSync(`${target}.part`, target);
        fetched++;
      } catch (err) {
        failed.push(`${url} (${err.message})`);
      }
    });
    console.log(`${cloudinary.size} images: ${fetched} downloaded, ${cloudinary.size - fetched - failed.length} already local`);
    if (failed.length) fail(`${failed.length} failed:\n  ${failed.join("\n  ")}`);
  },

  async variants() {
    const originals = listFiles(ORIGINALS_DIR);
    const objects = [];
    await eachLimit(originals, 4, async (file) => {
      const key = stripExt(file.slice(ORIGINALS_DIR.length + 1));
      objects.push(...(await buildVariants(file, key, { force: flags.includes("--force") })));
    });
    console.log(`${originals.length} originals (${megabytes(originals.map((file) => ({ file })))} MB) → ${objects.length} WebP files (${megabytes(objects)} MB)`);
  },

  upload() {
    const collect = (dir, prefix) =>
      listFiles(dir).map((file) => ({ key: prefix + file.slice(dir.length + 1), file }));
    const variants = collect(VARIANTS_DIR, "");
    const originals = collect(ORIGINALS_DIR, "originals/");
    const objects = [...variants, ...originals];

    const local = new Set(variants.map((o) => o.key));
    const needed = [...cloudinary.values()].map(stripExt).flatMap((k) => IMAGE_WIDTHS.map((w) => variantKey(k, w)));
    const missing = needed.filter((k) => !local.has(k));
    if (missing.length) {
      fail(`${missing.length} variants missing locally, e.g. ${missing[0]}\n  Run \`npm run r2 download\` and \`npm run r2 variants\` first.`);
    }

    console.log(`Bucket:    ${R2_BUCKET || "(not set)"}`);
    console.log(`Variants:  ${variants.length} files, ${megabytes(variants)} MB`);
    console.log(`Originals: ${originals.length} files, ${megabytes(originals)} MB (backup, under originals/)`);
    if (!flags.includes("--yes")) {
      for (const o of objects.slice(0, 5)) console.log(`  ${o.file} → ${o.key}`);
      console.log(`  … ${Math.max(0, objects.length - 5)} more\n\nDry run, nothing uploaded. Add \`-- --yes\` to upload.`);
      return;
    }
    if (!R2_BUCKET) fail("R2_BUCKET is empty. Set the bucket name in config/images.mjs");
    uploadObjects(objects);
    console.log("\nNext: npm run r2 verify");
  },

  verify,

  async rewrite() {
    const replacements = [...cloudinary].map(([url, path]) => [url, `${MEDIA_PREFIX}${stripExt(path)}.webp`]);
    if (!replacements.length) return console.log("rewrite: no Cloudinary URLs left, nothing to do");
    if (!flags.includes("--write")) {
      for (const { file, text } of texts) {
        const count = (text.match(CLOUDINARY_URL) ?? []).length;
        if (count) console.log(`  ${file}: ${count}`);
      }
      console.log(`  e.g. ${replacements[0].join("\n    → ")}`);
      console.log(`\nDry run, ${replacements.length} URLs would change. Add \`-- --write\` to apply.`);
      return;
    }
    await verify(); // never point the site at images that are not live yet
    const changed = texts.filter(({ file }) => replaceInFile(file, replacements));
    console.log(`✔ ${replacements.length} URLs replaced in ${changed.length} files`);
  },
};

if (!Object.hasOwn(commands, command ?? "")) {
  fail(`Usage: npm run r2 <${Object.keys(commands).join("|")}> [-- --yes|--write|--force]`);
}
await commands[command]();
