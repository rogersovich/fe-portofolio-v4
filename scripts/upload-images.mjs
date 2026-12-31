// Uploads local draft images referenced as /uploads/... to Cloudflare R2 (as WebP
// variants) and rewrites the references to /media/... See config/images.mjs.
//
//   node scripts/upload-images.mjs          upload + rewrite
//   node scripts/upload-images.mjs --dry-run  only show what would be uploaded
//   node scripts/upload-images.mjs --stage  same, then `git add` (pre-commit hook);
//                                           also fills missing publishedAt in staged .md files
//   node scripts/upload-images.mjs --check  fail if any /uploads/ reference is left (build guard)
import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmdirSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { IMAGE_BASE_URL, MEDIA_PREFIX } from "../config/images.mjs";

const ROOT = process.cwd();
const CONTENT_DIRS = ["content", "data"];
const UPLOAD_REF = /\/uploads\/[^\s)"'<>]+/g;

const mode = process.argv[2] ?? "";

function listFiles(dir) {
  if (!existsSync(join(ROOT, dir))) return [];
  return readdirSync(join(ROOT, dir), { recursive: true })
    .map((f) => join(dir, f))
    .filter((f) => f.endsWith(".md") || f.endsWith(".json"));
}

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

const files = CONTENT_DIRS.flatMap(listFiles);
const refsByFile = new Map();
for (const file of files) {
  const refs = readFileSync(join(ROOT, file), "utf8").match(UPLOAD_REF);
  if (refs) refsByFile.set(file, [...new Set(refs)]);
}

// --- Build guard -------------------------------------------------------------

if (mode === "--check") {
  if (refsByFile.size > 0) {
    const list = [...refsByFile].map(([f, refs]) => `  ${f}: ${refs.join(", ")}`).join("\n");
    fail(
      `Local images are still referenced (they would 404 in production):\n${list}\n` +
        "  Run `npm run upload-images` and commit the result."
    );
  }
  const usesMedia = files.some((f) => readFileSync(join(ROOT, f), "utf8").includes(MEDIA_PREFIX));
  if (usesMedia && !IMAGE_BASE_URL) {
    fail("Content uses /media/ images but IMAGE_BASE_URL in config/images.mjs is empty");
  }
  process.exit(0);
}

// --- Fill missing publishedAt in staged markdown -----------------------------

const stagedMarkdown = () =>
  execSync("git diff --cached --name-only --diff-filter=ACM", { encoding: "utf8" })
    .split("\n")
    .filter((f) => /^content\/.+\.md$/.test(f));

const changed = new Set();

if (mode === "--stage") {
  const today = new Date().toISOString().slice(0, 10);
  for (const file of stagedMarkdown()) {
    const text = readFileSync(join(ROOT, file), "utf8");
    const fm = text.match(/^---\n([\s\S]*?)\n---/);
    if (fm && !/^publishedAt:/m.test(fm[1])) {
      writeFileSync(join(ROOT, file), text.replace(/^---\n/, `---\npublishedAt: "${today}"\n`));
      changed.add(file);
      console.log(`• ${file}: publishedAt set to ${today}`);
    }
  }
}

// --- Upload ------------------------------------------------------------------

if (refsByFile.size > 0) {
  // Loaded only when needed: the build guard must run without sharp
  const { ORIGINALS_DIR, buildVariants, findUnreachable, replaceInFile, requireR2Config, uploadObjects } =
    await import("./lib/images.mjs");
  const dryRun = mode === "--dry-run";
  if (!dryRun) requireR2Config();

  const images = [...new Set([...refsByFile.values()].flat())].map((ref) => {
    const localPath = join("public", decodeURI(ref));
    if (!existsSync(join(ROOT, localPath))) fail(`${ref} is referenced but ${localPath} does not exist`);
    // Content hash in the key: the same image always lands on the same object
    const hash = createHash("sha1").update(readFileSync(join(ROOT, localPath))).digest("hex").slice(0, 16);
    const folder = basename(dirname(localPath)).toLowerCase().replace(/[^a-z0-9_-]+/g, "-");
    return { ref, localPath, key: `${folder}/${hash}` };
  });

  if (dryRun) {
    for (const { ref, key } of images) console.log(`• ${ref} → ${MEDIA_PREFIX}${key}.webp`);
    console.log("\nDry run, nothing uploaded or changed.");
    process.exit(0);
  }

  const variants = [];
  const originals = [];
  for (const { localPath, key } of images) {
    variants.push(...(await buildVariants(localPath, key)));
    originals.push({ key: `originals/${key}${extname(localPath).toLowerCase()}`, file: localPath });
  }
  uploadObjects([...variants, ...originals]);

  const missing = await findUnreachable(variants.map((v) => v.key));
  if (missing.length) {
    fail(`Uploaded, but not reachable at ${IMAGE_BASE_URL}:\n  ${missing.slice(0, 10).join("\n  ")}`);
  }

  // Longest first, so "/uploads/a.png" never matches inside a longer path
  const replacements = images
    .map(({ ref, key }) => [ref, `${MEDIA_PREFIX}${key}.webp`])
    .sort((a, b) => b[0].length - a[0].length);
  for (const file of refsByFile.keys()) {
    if (replaceInFile(file, replacements)) changed.add(file);
  }

  for (const { ref, localPath, key } of images) {
    // Keep the original locally, out of public/ so it is never deployed
    const kept = join(ROOT, ORIGINALS_DIR, `${key}${extname(localPath).toLowerCase()}`);
    if (existsSync(join(ROOT, localPath))) {
      mkdirSync(dirname(kept), { recursive: true });
      renameSync(join(ROOT, localPath), kept);
      const dir = dirname(join(ROOT, localPath));
      if (dir !== join(ROOT, "public", "uploads") && readdirSync(dir).length === 0) rmdirSync(dir);
    }
    console.log(`• ${ref} → ${MEDIA_PREFIX}${key}.webp`);
  }
}

if (mode === "--stage" && changed.size > 0) {
  // public/uploads/ is gitignored, so only the rewritten content files need staging
  execSync(`git add -- ${[...changed].map((f) => JSON.stringify(f)).join(" ")}`, {
    stdio: "inherit",
  });
}

if (changed.size === 0) console.log("upload-images: nothing to do");
