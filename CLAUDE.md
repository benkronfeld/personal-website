# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
npm run dev       # dev server
npm run check     # astro check (type diagnostics)
npm run build     # static build into dist/
npm run preview   # serve dist/ (port 4321); rebuild to pick up changes
```

There are no tests or linter. Verify changes with `check`, `build`, and a look in a browser on both sides of the 900px breakpoint (320px up, no horizontal page scroll).

`package.json` pins Node 22.x for Vercel; a newer local Node also builds.

## SPEC.md

`SPEC.md` is the source of truth for copy, links, design values and deployment rules; read its section 0 first. Update it in the same change whenever copy or design changes. `Personal Website Design Prototype.html` is an outdated visual reference: the design has since moved well away from it, and its code is not to be copied.

Constraints that are easy to break: the only client JavaScript is the timeline script; no UI kit, CMS or analytics; don't invent copy, links or facts; don't deploy to production or change the domain without Ben's approval.

## Architecture

One static Astro page: `src/pages/index.astro` stacks Header, Intro, Timeline, Media, Writing and Footer inside `layouts/Base.astro` (head/SEO tags; the Akt font is configured in `astro.config.mjs`).

- **Content:** links, timeline entries and media live in `src/data/`, which also imports their images. The intro paragraphs are the exception, written directly in `Intro.astro`. Header and footer both render `navLinks` through `IconLinks.astro`, which uses each PNG as a CSS mask so the icon takes the link colour.
- **Links:** every `<a>` has `target="_blank" rel="noopener"`.
- **Layout:** `styles/global.css` holds the colour, type and spacing variables; components use scoped styles. There are two layouts, split at `899.98px`. That number is repeated literally in component media queries and in the timeline script's `matchMedia`.
- **Section spacing:** Intro and Footer use `--section-space` (Header uses it with half at the bottom). Experience, Media and Writing instead pad with `--content-space` top and bottom, with the `h2` absolutely positioned inside the top padding, so the content stays centred between the section rules. On desktop, Timeline takes one text line off its bottom padding on purpose (see the comment there).
- **Timeline:** horizontal drag/keyboard scroller on desktop, vertical list below 900px. The connector lines and the vertical grid use pixel offsets derived from the 54px image box, so changing the box size means updating them too. The size is also set as `BOX` in the frontmatter, which picks the image source widths.
- **Media text fitting:** image and description sizes are tuned to the current text. Below 900px each description is as tall as its image (6 lines beside both the cover and the film image, at the body line height) and everything scales by `--u`; on desktop the images are 144px tall and the descriptions have fixed widths. After changing a description in `data/media.ts`, recheck the wrapping on both layouts. After changing image widths, update the `sizes` attributes too.

## Assets and privacy

Original files (in `Images/` and the project root) are gitignored; only processed copies in `src/assets/` and `public/` are committed. Strip metadata when adding an image, since some originals carry location data. `public/resume.pdf` is a redacted copy (no phone number or ZIP): never overwrite it with the original PDF.
