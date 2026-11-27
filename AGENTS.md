# Instructions for AI agents: the Sketchfront SvelteKit starter

This project builds a Sketchfront website as a static SvelteKit site (Svelte 5) from its content (Sketchfront is the headless CMS).
You will most often be asked to **design templates**: a section design, a page or collection layout. Read
`docs/TEMPLATE_GUIDE.md` before you start; it is the rulebook. `README.md` explains the project.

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
