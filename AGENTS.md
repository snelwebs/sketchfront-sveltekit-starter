# Instructions for AI agents: the Sketchfront SvelteKit starter

This project builds a Sketchfront website as a static SvelteKit site (Svelte 5) from its content (Sketchfront is the headless CMS).
You will most often be asked to **design templates**: a section design, a page or collection layout. Read
`docs/TEMPLATE_GUIDE.md` before you start; it is the rulebook. `README.md` explains the project.

## Skills

Step-by-step skills for AI assistants are in `.agents/skills/` (`.claude/skills/` links to the same files). If your tool
does not load them by itself, open the `SKILL.md` that fits the task:

- `sketchfront-design`: the look; direction, spacing, colour, type, motion.
- `design-section`: one section, page layout or collection layout.
- `create-template-package`: a whole design for a type of business.
- `review-template`: the checks before a design is done.

The rules in this file and in `docs/TEMPLATE_GUIDE.md` win over any skill, including skills added later.

## Never

- Never write business text into a component: no slogans, headings, labels, names, numbers, claims or sample content.
  Every visible word comes from the content; a component adds layout, neutral decoration and the few interface words
  that exist already.
- Never drop content. If your component does not show a field, leave it out of its contract: `Extras` shows it. Do not
  hide it with CSS.
- Never invent content for empty fields or lists; never change the content's order.
- Never read the content key in a component or page, never import it from `$env/static/public` or name it `PUBLIC_…`
  (SvelteKit would put it into the pages), never fetch the content API from the browser. Only
  `scripts/fetch-snapshot.mjs` reads `SKETCHFRONT_CONTENT_KEY`.
- Never read `snapshot/` in a component: components run in the browser too. Everything a page needs is gathered at
  build time in `src/lib/server/view.ts` (the page's `View`, loaded by `+page.server.ts`); add what a new component
  needs there.
- Never add a server feature (another adapter than adapter-static, a `fallback` page, runtime endpoints, form
  actions) without being asked: the starter is a static site; every route is prerendered.
- Never edit or commit `snapshot/`.

## Always

- Register a new section component in `src/lib/components/sections/registry.ts` (`BY_TYPE`; for one of the website's
  layouts `BY_LAYOUT`; for a family of layouts a variant in `BY_VARIANT`, mapped in
  `src/lib/components/sections/variants.json`) **and** give it a contract under the same key in
  `src/lib/components/sections/contracts.json`: what it shows (`section`, `items`) and, for a list section,
  `requiresAny`. The build stops without one.
- A section component is a `.svelte` file (Svelte 5 runes) with
  `let { section, site }: { section: Json; site: SiteView } = $props();`. Import from `#lib/…` (SvelteKit 3).
- Use the helpers: `text`, `plain`, `image`, `has`, `shown`, `href`, `pageHref`, `safeHtml` (`src/lib/shared/content.ts`)
  and the parts `Heading`, `Rich`, `Buttons`, `Facts`, `Photo`, `Card`, `Banner`, `PhotoFrame`, `Badge`
  (`src/lib/components/parts/`). Show the owner's HTML only through `Rich` (`{@html}` with `safeHtml`).
- Pages are prerendered, hydrated, and then navigated in the browser (SvelteKit loads the next page's prerendered
  data): derive everything from props (`$derived`), so a component that stays on screen shows the new page; no
  `Date.now()` or browser-only values in the first render (`$props.id()`, `onMount` for the rest). Keep the page
  complete before the scripts run (see `TabsSection.svelte`).
- Use the theme's CSS variables, check light and dark, phone (360 px) and desktop, every item count, with and without
  photos.

## Workflow

1. Read `docs/TEMPLATE_GUIDE.md`, then the content you design for: `snapshot/<lang>/page/sections/<id>.json` and
   `snapshot/<lang>/page/section/<id>.json`.
2. List the fields the section type carries (guide, section 3) and look up Sketchfront's own design you are designing
   for: `npm run contract -- <LayoutName>`. Then decide where each field goes.
3. Write the component, register it, write its contract.
4. Check:

   ```bash
   npm run typecheck
   npm run build                       # SKETCHFRONT_SNAPSHOT=<folder> for another website
   npm run check
   npm run check:content               # --snapshot <folder> for another website
   ```

5. Look at it: `npm run dev`, phone and desktop, light and dark, and the browser console (no hydration warnings).

## Template packages

- A whole design for a business type goes in a **template package** (`templates/<name>/`), not into the starter's
  components: read `docs/TEMPLATE_PACKAGES.md`. It is selected in `sketchfront.template.json` (or `SKETCHFRONT_TEMPLATE`).
- A package section component gets a contract in the package's `section-contracts.json` under the same key as in its
  `template.ts` (layout name, variant or section type). It follows every rule above: Svelte 5 components with `let { section, site }: { section: Json; site: SiteView } = $props();`.
- A package imports only from `@sketchfront/sveltekit` (`src/lib/templates/api.ts`), never from the starter by path.
- Check with `npm run typecheck` and `npm run check:template`, plus the usual checks with the package selected.

## Page and collection layouts

- A page layout's contract (`pages`: how its entries and sub-pages are shown) and a collection family's (`collections`:
  its list design, whether entries open or show in place) are data, next to the section contracts
  (`src/lib/components/routes/contracts.json`). A new page layout or family gets its entry there; never leave a page's
  entries, sub-pages or a collection's entries out.

## Done means

- Typecheck, build, `check` and `check:content` pass with no "missing" lines, on at least two websites.
- No business text added; the contract is true; the guide's checklist (section 10) is met.
- Report what changed, which websites you checked, and the notes `check:content` gave.

## Pitfalls seen before

- `logo_clouds_stats` may carry its figures in `textGroups` (facts), not items.
- Steps, questions and projects have item subtitles; show them.
- A list section without items (testimonials) is left out by its contract (`requiresAny`), not shown empty.
- Texts for one business ("care", "pets") in a starter component.
- Svelte renders `{value}` as text: the owner's HTML needs `Rich`, not `{section.fullDesc}`.
- Context set once (`setContext`) does not follow an in-app navigation: pass getters (see `SitePage.svelte`).

## Sketchfront template design workflow

The rules above and [the template guide](docs/TEMPLATE_GUIDE.md) govern this starter; its
[complete business template review](docs/TEMPLATE_GUIDE.md#11-designing-and-reviewing-a-complete-business-template)
(section 11) is the checklist for a whole design. The [Sketchfront template guidelines](https://sketchfront.sketchfront.website/developers/template_guidelines)
are the public copy of the same rules; when that site is unavailable, the local guide is enough. The steps work
for any AI assistant.

1. **Find the source of truth.** Read the content you design for in `snapshot/` (Workflow, step 1) and Sketchfront's
   own design with `npm run contract -- <LayoutName>`. Before editing, trace each affected section through its
   selection, `src/lib/components/sections/registry.ts` (`BY_LAYOUT`, then `BY_VARIANT` through `variants.json`,
   then `BY_TYPE`), and its contract in `src/lib/components/sections/contracts.json` and
   `src/lib/components/routes/contracts.json`; pages and collections through their contracts (guide, sections 4 and
   5).
2. **Design the requested layouts.** A full template covers section designs, page layouts, collection lists with
   their categories, and entry pages. A palette or font change alone is a theme adjustment: the `theme` object in
   `sketchfront.template.json` overrides only the values it names; the rest come from the CMS. Use the parts and
   helpers in "Always" and the CSS variables (guide, section 7); show the owner's HTML only through `Rich`. Keep the
   content's order and the language prefix of links, leave empty fields out, and add no business text. Keep
   decorative SVGs out of the accessibility tree (`aria-hidden="true"`) and respect `prefers-reduced-motion`.
3. **Keep the CMS boundary.** Work in the starter or a package, never in `snapshot/` or with the content key. Use
   the website's existing layout names, variants and section types: a new layout name the CMS offers is
   Sketchfront's to add, not this starter's. A contract lists exactly what its component shows; check that `Extras`
   shows the rest. A page override keeps the page's links, order and contract markers. **Collection entry pages
   default to one full-width column within the site's content area**
   (`src/lib/components/routes/EntryRoute.svelte`). Stack the heading, media, fields, body and actions, keep the
   collection or category back link, and use a split layout or sidebar only when asked. Entries a collection shows
   in place (`opens: inline`: FAQ, testimonials) stay in their list. A whole design for a business type goes into a
   template package in `templates/<name>/` (its own `package.json` and version), selected in
   `sketchfront.template.json` or `SKETCHFRONT_TEMPLATE`. It imports only from `@sketchfront/sveltekit`, gives each
   section component a contract in its `section-contracts.json`. A component the package leaves out falls back to
   the starter's, and the starter's default must keep working when nothing is selected. `npm run template:copy`
   copies a package's source for deeper changes; it never overwrites.
4. **Verify rendered content.** Run the checks in Workflow, step 4 (`SKETCHFRONT_SNAPSHOT` and `--snapshot` for
   another website) and `npm run check:template`, on at least two websites: one with every field filled, one sparse,
   one with collections and categories, and one with two languages when you have it. For a package, build the
   default and the package from the same snapshot, each with its own port or output folder
   (`SKETCHFRONT_TEMPLATE=./templates/<name> npm run dev -- --port <port>` beside
   `SKETCHFRONT_TEMPLATE=default npm run dev -- --port <other port>`), and confirm the package is the one shown.
   Look at 360 px and desktop in light and dark: keyboard focus, sideways scrolling, empty categories, entries with
   and without photos, forms, the menu and the mobile menu. Check the browser console for hydration warnings. For a
   shared spacing change, check every route and the transitions from banner to content, between sections, and into
   the footer. For theme or navigation work, follow real links and use the appearance control
   (`src/lib/components/AppearanceSelect.svelte`): Site default, Light and Dark, remembered by the browser and
   reset. Report as in "Done means", plus the package and its version, the routes and widths you checked, and any
   check you could not run, with browser observations kept apart from the automated checks.
