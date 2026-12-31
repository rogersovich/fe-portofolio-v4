# 🚀 Web Portfolio v4

Personal portfolio built with Nuxt 3. Fully static: all content lives in this repo (Markdown + JSON), every page is prerendered at build time, and the site is hosted on Cloudflare Workers (static assets). There is no backend or database.

## ✨ Features

- 💼 **Projects** and 📝 **Blog**: Markdown files rendered with Nuxt Content, with search, topic filter, infinite scroll, and a table of contents
- 👤 **About**: profile, skills, certificates, and experience timeline
- 🎯 **Fun Facts** and **Useful Websites** pages
- 🌙 Dark/light mode, 📱 responsive, 📈 Umami analytics
- 🖼️ Images on Cloudflare R2 as WebP, uploaded automatically on commit

## 🛠️ Tech Stack

Nuxt 3, Vue 3, TypeScript, Nuxt Content v3, Tailwind CSS, PrimeVue 4, VueUse, @vueuse/motion, highlight.js, Cloudflare Workers + R2.

## 🚀 Quick Start

Requires **Node.js 22.5+**: Nuxt Content uses the built-in `node:sqlite`. An `.nvmrc` is included.

```bash
nvm use
npm install          # also installs the pre-commit hook
npm run dev          # http://localhost:3000
```

```bash
npm run generate     # static build into .output/public
npm run preview      # serve .output/public locally
```

## 📁 Where content lives

| What | Where |
|---|---|
| Blog posts | `content/blog/<slug>.md` |
| Projects | `content/project/<slug>.md` |
| About, experiences, testimonials, technologies, topics | `data/*.json` |
| Certificates, fun facts, useful websites | hardcoded in their components/pages |
| Draft images (before upload) | `public/uploads/<slug>/` (gitignored) |

The file name is the URL slug: `content/blog/belajar-pinia.md` → `/blog/belajar-pinia`.

## ✍️ Adding a blog post

1. Create `content/blog/<slug>.md`:

   ````md
   ---
   title: "Belajar Pinia di Nuxt 3"
   summary: "Short intro shown on cards. Plain text or simple HTML."
   banner: "/uploads/belajar-pinia/cover.png"
   author: "Dimas Roger Widianto"
   topics:
     - "Frontend"
   isHighlight: false   # true = show on the home page
   ---

   ## Intro

   Your content in Markdown.

   ![Diagram](/uploads/belajar-pinia/diagram.png)

   ```ts
   const store = useCounterStore()
   ```
   ````

2. Put the images in `public/uploads/belajar-pinia/`. They show up in `npm run dev` straight away.
3. `git add content && git commit`. The pre-commit hook then:
   - converts every `/uploads/...` image to WebP and uploads it to R2,
   - checks that the images are publicly reachable, then replaces the paths with `/media/...`,
   - moves the original files to `.r2-images/originals/` (gitignored),
   - adds `publishedAt` (today) if it is missing.
4. `git push`. Cloudflare rebuilds and deploys automatically.

Optional frontmatter:

- `updatedAt: "2026-11-01"` moves the post up in "latest" ordering. It is never set automatically, so fixing a typo does not reorder the list.
- `draft: true` hides the post.

Reading time is calculated at build time.

Topics used in posts show up in the blog filter automatically. `data/topics.json` only sets the order and keeps topics without posts.

## 💼 Adding a project

Same flow, in `content/project/<slug>.md`:

```md
---
title: "Kalend"
summary: "Short description for cards."
image: "/uploads/kalend/cover.png"
repositoryUrl: null
websiteUrl: "https://example.com"
technologies:
  - "Nuxt JS"
  - "Tailwind"
isHighlight: true
sortOrder: 1          # position on /project (ascending)
---
```

Technology names should match `data/technologies.json`, which provides the link. Icons come from `public/images/tech/`.

## 🖼️ Images on Cloudflare R2

All settings are in `config/images.mjs`: the public base URL, the bucket name, and the image widths. Changing the image domain means changing one line.

- Content refers to images as `/media/<folder>/<name>.webp`, without a host.
- R2 has no automatic resizing, so each image is stored as `<name>-400.webp`, `-800.webp` and `-1200.webp` (never enlarged). `imageUrl()` in `composables/usePortfolioContent.ts` picks the size.
- The original files are backed up in the bucket under `originals/`.
- Uploads use your own `npx wrangler@4 login` session. No API key, no `.env`.
- `npm run upload-images -- --dry-run` shows what the commit hook would upload.
- `npm run generate` fails if a `/uploads/` path is left, or if `/media/` is used while the base URL is empty.

### Moving the existing Cloudinary images (one time)

Content still points to Cloudinary until the last step. Every command can be re-run safely.

1. `npx wrangler@4 login`
2. Create the bucket and connect a public domain to it (bucket → **Settings** → **Custom Domains** → **Add**). The domain's DNS must be on the same Cloudflare account.
3. Fill in `IMAGE_BASE_URL` and `R2_BUCKET` in `config/images.mjs`.
4. `npm run r2 download`, then `npm run r2 variants`
5. `npm run r2 upload` (dry run), then `npm run r2 upload -- --yes`
6. `npm run r2 rewrite` (dry run), then `npm run r2 rewrite -- --write`. It first checks that every image is reachable on R2 and changes nothing if one is missing.
7. `npm run generate`, check with `npm run preview`, commit.

The `*.r2.dev` URL of a bucket is rate limited and only meant for testing.

## ☁️ Deploy: Cloudflare Workers (static assets)

`wrangler.jsonc` serves `.output/public` as static assets. There is no server code, and unknown URLs get `404.html`.

First-time setup:

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** → pick `my-portofolio-v4`.
2. Fill in:
   - Project name: `fe-portofolio-v4` (must match `name` in `wrangler.jsonc`)
   - Build command: `npm run generate`
   - Deploy command: `npx wrangler deploy`
3. **Advanced settings** → **Build variables**: `NODE_VERSION` = `22`
4. **Deploy**, then check the site on the `*.workers.dev` URL.
5. Worker → **Settings** → **Domains & Routes** → **Add** → **Custom domain** → `dimasroger.my.id`. This only works once the domain's DNS is managed by Cloudflare.

After that, every push to `main` deploys automatically.

**Rollback:** Worker → **Deployments** → pick an older version → **Rollback**.

The output is plain static files, so it can also be served from any static host (`npx serve .output/public`, nginx, Cloudflare Pages, etc.).

## 🗄️ Migration from the old backend

Content was migrated once from the old Go API / MySQL database with `scripts/migrate-from-sql.mjs <dump.sql>`. The script is kept for reference. Database dumps are gitignored because they contain user credentials.

## 📄 License

MIT

## 👨‍💻 Author

**Dimas Roger Widianto**: [dimasroger.my.id](https://dimasroger.my.id) · [@rogersovich](https://github.com/rogersovich)
