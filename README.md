# Sketchfront SvelteKit starter

Build a Sketchfront website with SvelteKit (Svelte 5), using Sketchfront as a **headless CMS**: the owner edits the content in
Sketchfront, and you own the code, the design and the hosting. Every page, collection and entry of the website, in
every language, with its sections, menu, footer, colours, fonts and forms. The output (`dist/`) is a static site for
any web host: every page is prerendered, then SvelteKit takes over in the browser (the tabs, the forms, and fast
navigation between pages).

Every text on the site comes from the website's content. The starter adds only the frame: the layout, the styles,
and a few interface words (the 404 page, "Skip to content", form fallbacks).

## How it works

```
npm run fetch   →  snapshot/   the website's published content as JSON (the Websites API's answers)
npm run build   →  dist/       a static site: one HTML page per web address
```

- **`npm run fetch`** reads the website's public content API and writes `snapshot/`, in the same format as the `api/`
  folder of the website download (Admin panel → Profile → Download your websites). Either works as `snapshot/`.
- **`npm run build`** is `vite build` with adapter-static: every address in `snapshot/routes.json` becomes a
  prerendered page at the website's own address (`/about/`, `/blog/my-post/`, `/nl/over-ons/`), with its data. Nothing
  runs on a server: `src/lib/server/` and the `+page.server.ts` files are used while building only.
- **New content** needs a new build. With **automatic builds**, Sketchfront starts one on your host whenever the
  owner saves (or publishes), at most once a minute (see Publishing).

## Quick start

```bash
npm install
cp .env.example .env.local      # then set SKETCHFRONT_SITE (and the key, if needed)
npm run fetch                   # → snapshot/
npm run dev                     # http://localhost:5173
npm run build                   # → dist/
npm run check                   # every address built, no broken links, no keys or secrets in dist/
npm run check:content           # nothing the owner wrote is missing from the built pages
```

Requirements: Node.js 22.17 or later (SvelteKit 3).

## Settings (environment variables)

| Variable | | Used by |
|---|---|---|
| `SKETCHFRONT_SITE` | The website's Sketchfront address or custom domain, e.g. `mysite.sketchfront.website` | `npm run fetch`, the forms |
| `SKETCHFRONT_CONTENT_KEY` | A content key, only if the website requires one (below) | `npm run fetch` only |
| `SITE_URL` | Where the site will be published, e.g. `https://www.example.com` (canonical links, `sitemap.xml`). Optional on Vercel and Netlify: without it the build uses the project's production address (`VERCEL_PROJECT_PRODUCTION_URL`, Netlify's `URL`) | the build |
| `SKETCHFRONT_API` | The Websites API (default `https://websites.sketchfront.io/api/websites/v1`) | `npm run fetch`, the forms |
| `SKETCHFRONT_SNAPSHOT` | The snapshot folder (default `snapshot`) | `npm run fetch`, the build |

Locally, put them in `.env.local` (not committed). On a host, set them as environment variables.

### Content key

The owner can require a key for the website's content API (Sketchfront admin panel → **Developer Access** →
"Require a key to read the content API"). Then ask the owner for a **content key** (made under Developer Access →
Content keys; one per developer or host, read-only, revocable) and set it as `SKETCHFRONT_CONTENT_KEY`.

- Only `npm run fetch` reads it. It is sent as the `X-Content-Key` header and never written to `snapshot/` or `dist/`.
- Never commit it, and never import it from `$env/static/public` or name it `PUBLIC_`: SvelteKit would put it into
  the pages.
- `npm run check` fails if anything that looks like a key is in `dist/`.

## What is (and is not) in this starter

It uses only what any developer may use: the website's **public** content API (with a content key when the owner
requires one) and the public form endpoint. It has nothing of the Sketchfront-hosted website's own frontend: no
draft previews, no admin sign-in, no cache-refresh endpoint, no shared secrets. Drafts stay in Sketchfront: the
snapshot holds published content only, as visitors see it.

## Project layout

```
vite.config.ts            SvelteKit's configuration (since SvelteKit 3): adapter-static, output dist/
src/
  routes/
    [...slug]/            every address of snapshot/routes.json (entries()), in every language; its View is loaded
                          at build time (+page.server.ts)
    404/                  dist/404.html, the 404 page
    robots.txt/, sitemap.xml/
  hooks.server.ts         <html lang> and the colour scheme per page
  lib/
    components/
      SitePage.svelte     a whole page from its View: <head>, menu, the route, footer, the trial badge
      Nav.svelte, Footer.svelte   menu (with the language links) and footer, from settings and navigation
      footers/            the footer designs (columns, centred, bar, contact)
      routes/             PageRoute, CollectionRoute (collections and categories), EntryRoute
      sections/           one component per section type, the design variants, and the registry (registry.ts)
      collections/        the collection designs by family, and the registry (index.ts)
      parts/              Heading, Rich (formatted text), Buttons, Facts, Photo, Card, Banner, PhotoFrame, Badge
      CmsForm.svelte      the website's forms
      AppearanceSelect.svelte   the Light/Dark control of a template package
    templates/            template packages: types.ts (the interface), api.ts (what packages import), active.ts,
                          default.ts (no package)
    server/               build time only: view.ts (everything one address needs), snapshot.ts, env.ts, forms.ts,
                          metadata.ts, seo-files.ts
    shared/               used by both: content.ts (texts, photos, links, safe HTML), types.ts, theme.ts, footer-data.ts
  styles/global.css       all styles (plain CSS, the website's colours and fonts as CSS variables)
scripts/
  fetch-snapshot.mjs, check-site.mjs, check-content.mjs, layout-contract.mjs
  template-selection.mjs, check-template.mjs, copy-template.mjs
templates/
  yoga-studio/            a template package (docs/TEMPLATE_PACKAGES.md)
sketchfront.template.json the selected template package and local palette overrides (optional)
```

The components never read `snapshot/`: they display a **View**, gathered at build time by `src/lib/server/view.ts`,
so the same components render on the server and in the browser. Imports use `#lib/…` (SvelteKit 3's `$lib`).

## Customising

**Sections.** Each section has a type (`subsectionType`) and, on the Sketchfront website, a design name
(`layoutName`, e.g. `FeaturesStyle20`). `src/lib/components/sections/registry.ts` picks the component:

```ts
// src/lib/components/sections/registry.ts
import MyFeatures from './MyFeatures.svelte';

export const BY_LAYOUT = { FeaturesStyle20: MyFeatures };   // one design of the website
// or change BY_TYPE.features_or_services to restyle every features section
```

Every type but tabs has **design variants** (call to action: card, split; about: story; team: cards; steps: timeline,
split; features: rows, icons; testimonials: featured, list; header: split, centred, cards; FAQ: columns, split; logos &
stats: band; projects: rows; content: aside, note; form: centred, photo) in `src/lib/components/sections/variants/`, three
footer designs (centred, bar, contact) in `src/lib/components/footers/`, and all 156 of Sketchfront's designs are mapped
to their closest variant in `src/lib/components/sections/variants.json` (`BY_VARIANT`; the same map as the Hugo and
Next.js starters). A component in `BY_LAYOUT` wins over the map.

…and its contract in `src/lib/components/sections/contracts.json` (what it shows; the build stops without one):

```json
"FeaturesStyle20": { "section": ["title", "subtitle", "description", "items"], "items": ["title", "description", "image"], "requiresAny": ["items"] }
```

A section component receives `{ section, site }`: the section as the API gives it (`title`, `subTitle`, `shortDesc`,
`fullDesc`, `subMenu` items, `linkGroups` buttons, `textGroups` facts, `featureImage`…) and the website in that language.
Every section is wrapped in `<section class="section section-<type> layout-<LayoutName>">`, for CSS only.

```svelte
<!-- src/lib/components/sections/MyFeatures.svelte -->
<script lang="ts">
  import type { Json, SiteView } from '#lib/shared/types';
  import { shown, text } from '#lib/shared/content';
  import { Buttons, Heading, Rich } from '../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container">
  <Heading item={section} center />
  <ul>{#each shown(section.subMenu) as item, i (i)}<li><strong>{text(item.title)}</strong> <Rich html={item.shortDesc} /></li>{/each}</ul>
  <Buttons groups={section.linkGroups} {site} class="center" />
</div>
```

| Type | Component |
|---|---|
| `headers` | Hero: photo behind, main heading, buttons, facts |
| `about_or_contacts` | Text and photo side by side, contact details, items as cards |
| `cta` | A coloured band with heading and buttons |
| `content` | The full text; items each with their own text, side by side |
| `faq` | Questions that open to their answer |
| `features_or_services` | A grid of cards |
| `how_does_works` | Numbered steps |
| `logo_clouds_stats` | Logos (photo only) or figures (title and label) |
| `portfolio_or_projects` | Photo grid with captions |
| `tabs` | Tabs (panels one below the other without JavaScript) |
| `teams` | People: portrait, name, role |
| `testimonials_or_reviews` | Quotes |
| `form` | Text, contact details and the website's form |
| anything else | `Generic`: heading, text, photo, items as cards, buttons |

**Collections** by design family (`templateLayoutName` without `StyleN`: `productsStyle2` → `products`): the family's
contract in `src/lib/components/routes/contracts.json` names its list design (`BY_TEMPLATE` in
`src/lib/components/collections/index.ts`): `Cards` for blog, services, products and the default; `List` for events, jobs,
locations, docs; `Gallery`, `Faq`, `People`, `Testimonials`. A design of your own for a family: `BY_FAMILY`.

**Page layouts** have contracts too (`src/lib/components/routes/contracts.json` `pages`): how a page's own entries are
shown (cards or a list) and whether its sub-pages are. `npm run contract -- <LayoutName>` shows Sketchfront's own
design of a section or collection before you design yours.

**Styles:** `src/styles/global.css`. The website's colours and fonts arrive as `--primary`, `--secondary`, `--accent`,
`--neutral`, `--font-body`, `--font-heading`; a colour scheme with a dark background sets `data-background="dark"`.
Use Tailwind (`npx sv add tailwindcss`) or anything else if you prefer.

**Data in your own components:** a component gets what it shows from the page's View (`section`, `site`, the route's
data). Something the View does not have yet (another file of the snapshot) is added in `src/lib/server/view.ts`, which
runs at build time and may read any snapshot file with `readData(file)`.

## Templates: contracts and checks

Every section component has a **contract** (`src/lib/components/sections/contracts.json`, same key as in the registry):
the fields it shows. What a component does not show is rendered below it (`src/lib/components/sections/Extras.svelte`), so
nothing the owner wrote goes missing; a list section without items (testimonials, FAQ, team…) is left out.
`npm run check:content` compares every built page with the snapshot and fails when content is missing. Design rules,
the contract format, page and collection layouts and a checklist: **[docs/TEMPLATE_GUIDE.md](docs/TEMPLATE_GUIDE.md)**.
Instructions for AI agents: [AGENTS.md](AGENTS.md).

## Template packages

A **template package** gives the whole site another design without changing the content: section components,
collection list designs, their contracts and a stylesheet, in `templates/<name>/`. Select one in
`sketchfront.template.json`; the same file can override single CMS colours:

```json
{
  "template": "./templates/yoga-studio",
  "theme": { "primary": "#315C4C", "baseBackground": "light" }
}
```

| | |
|---|---|
| Included | **Yoga Studio** (`./templates/yoga-studio`): arched-photo hero, alternating service rows, ruled steps, featured quote, portrait cards, editorial blog index, Light/Dark control |
| Default | Omit `template` (or `"default"`, or no file): the starter's own components |
| One-off | `SKETCHFRONT_TEMPLATE=./templates/yoga-studio npm run dev -- --port 5174` |
| Resolution | Your `BY_LAYOUT`, then the package (layout name, mapped variant, section type), then the starter's variant, type, generic |
| Contracts | `templates/<name>/section-contracts.json`; the build stops for a package section without one |
| Check | `npm run check:template`: every package with routes, content, sparse content, palette and contract checks |
| Copy | `npm run template:copy -- ./templates/yoga-studio ./templates/my-studio` |

`npm run dev` restarts with a changed selection file (a plugin in `vite.config.ts`). Selection, previews, palette, install, copy and how to make a package:
**[docs/TEMPLATE_PACKAGES.md](docs/TEMPLATE_PACKAGES.md)**.

## Static site, or a server

The starter is a static site: no server, nothing secret at runtime, any host. That is a choice you can change: a
server-rendered version (another adapter, `prerender = false`, `src/lib/server/view.ts` reading the API at request
time) needs a host that runs it and keeps the content key on that server (`$env/static/private`, never `PUBLIC_`). The content format and the components stay the
same.

## Publishing

Any host that runs `npm run fetch && npm run build` and serves `dist/`:

| Host | Set up |
|---|---|
| **Vercel** | Import the repository (framework SvelteKit). Build command `npm run fetch && npm run build`, output `dist`. Environment variables `SKETCHFRONT_SITE`, `SITE_URL` (and `SKETCHFRONT_CONTENT_KEY`, if needed). Build hook: Settings → Git → Deploy Hooks |
| **Netlify** | Import the repository; `netlify.toml` sets the build. Environment variables as above. Build hook: Site configuration → Build & deploy → Build hooks |
| **Cloudflare Pages** | Workers & Pages → Create → **Continue to Pages** → connect the repository, framework preset None. Build command `npm run fetch && npm run build`, output `dist`, environment `NODE_VERSION=22.23.5` (or leave it out: the starter's `.node-version` says the same; Cloudflare's "22" can be an older Node 22 than the build needs) and the variables above. Build hook: Settings → Builds → Deploy hooks |
| **statichost.eu** (EU) | Connect the repository; `statichost.yml` sets the build (`node:22`, `npm ci && npm run fetch && npm run build`, `dist`). In the dashboard choose Docker, not a preset. Variables as above. Build hook: `https://builder.statichost.eu/<site name>` |
| **Any host** | Build locally or in CI, then upload `dist/` |

**Automatic builds:** in the Sketchfront admin panel, **Developer Access → Automatic builds → + Add build hook**, paste
the host's build hook URL, **Save and build**. A website can have up to 10 build hooks (this starter and others, on
several hosts); every one is built after each change. On statichost.eu with "Enforce authentication", add its API token
in the same form.

## Where it runs

Checked locally with the same websites as the Astro starter (the same pages, word for word). Use Node.js 22.17 or later
locally and on every host.

## Limits

- A few designs per section type (24 variants, footers included, every Sketchfront design mapped to one) and one per
  collection family; the Sketchfront-hosted website has 156.
- Icons named in the content (e.g. `calendar-check`) are not drawn.
- Photos stay at their addresses (the website's CDN, Pexels, Unsplash); no image optimisation module is used.
- Google Fonts load from Google: self-host them if your privacy policy requires it.
- Forms post to the Sketchfront website: messages arrive in its admin panel.
- The site is as fresh as its last build.

## AI skills

The starter includes skills for AI coding assistants in `.agents/skills/`: `sketchfront-design`, `design-section`,
`create-template-package` and `review-template`. Codex, Mistral Vibe and Cursor read that folder; Claude Code reads the
links in `.claude/skills/`. Mistral Vibe loads them once you trust the project folder. Ask for what you need ("design a
new testimonials section"), or name a skill. With another assistant, ask it to read `AGENTS.md` first.

On Windows, turn on Developer Mode and run `git config --global core.symlinks true` before you clone, or copy
`.agents/skills` to `.claude/skills`. `sketchfront-design` is adapted from other authors' work; its `NOTICE.md` has the
sources and licences.

## Licence

MIT: you may use, change and share your copy, also for client websites. See [LICENSE](LICENSE).
