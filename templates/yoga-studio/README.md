# Yoga Studio for Sketchfront SvelteKit

An editorial yoga and wellness design for the Sketchfront SvelteKit starter (template API 1), the SvelteKit version of the
Astro starter's Yoga Studio. It takes every text, photo, link and setting from the website's snapshot. The package adds
layout, neutral decoration and styles only.

| Part | Design |
| --- | --- |
| `headers` | The main heading beside an arched photo, the facts in a ruled row below |
| `features_or_services` | An introduction beside the section photo (or a decorative orbit), then one wide row per service, photos alternating sides |
| `how_does_works` | The introduction and photo beside numbered steps in ruled rows |
| `testimonials_or_reviews` | A wide section photo, the first quote large, the others beside it |
| `logo_clouds_stats` | The section photo, then figures and logos |
| `teams` | Portrait cards |
| `blog`, `services` collections | An editorial index: the first entry wide, each card with photo, category, subtitle, title and a line |

Other section types, the menu, footer, page and entry routes, inline FAQ and testimonial collections stay with the
starter and get this package's styles. The header gets the appearance control (Site default, Light, Dark). The menu shows as one row only when the whole menu fits beside the brand; otherwise it uses the menu button (the phone menu), measured in the browser so every menu length, translated label and logo counts. Before the script runs (or without scripts) the button is used up to 1100px.

Select it in the starter's `sketchfront.template.json`:

```json
{ "template": "./templates/yoga-studio" }
```

`section-contracts.json` lists what each component shows. See the starter's `docs/TEMPLATE_PACKAGES.md` for previews,
palette overrides, copying and checks.
