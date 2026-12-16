# Change log
- New `bso/` deploy folder; original files untouched (they are the "before").
- Added `assets/motion.css`, `assets/motion.js`; inlined the logo and four card symbols on the home page so they can move.
- Atlas overlay: arriving tiles, one orbit pass, outline of the missing cell.
- Diagram sequences on Experiments, Built, Co-design and Roadmap.
- Study: visible percentage and Reset button.
- Built page: prototype card, three-part evidence index, preview image.
- Prototype: one "Back to independent work" bar.
- 10px labels raised to 11px.

## Revision after review: continuous motion
One-time and hover-only effects were too easy to miss. They are now loops on all five pages, with a Pause button. This replaces the "play once" and "nothing loops" behaviour described in the original brief and above.
Checked in Chromium: hero, logo, four symbols, diagrams and study move; Pause stops everything and survives reload; the study stops on user input; no console errors.
The before/after screenshots and recording are refreshed by `verify.js` except `screenshots/before`.

## Co-design page rewrite (requested by author)
The 16 questions are replaced with research-grounded ones in four discussion cards that open a panel; added the five-step flow and a responsibility table. At the author's request the participation note and validation statement are not shown. New page heading. The process paragraph and change table are unchanged. The previous wording remains in the original `discussions.html`.

## Wording rewrite in the author's voice (requested by author)
All prose on the five pages was rewritten, modelled on the three published articles; main headline kept; prototype and architecture reference untouched. The earlier text is in `wording-before-rewrite/`. Text-preservation is therefore no longer checked; links still are.

# Validation (Chromium, local HTTP server under `/bso/`)
`docs/verify.js` finished with 0 failures:
- every original text node and link still present (JavaScript off);
- five pages load and reload at 1440, 834 and 390px with no horizontal overflow, console errors, 4xx or external requests;
- local links resolve; four cards reachable by Tab; focus moves the symbol;
- prototype link, back/forward, all 25 prototype workspaces in its menu, return link;
- slider by keyboard, Reset, sampling experiment;
- reduced motion: no running animations.

Screenshots: `screenshots/before`, `screenshots/after`. Recording: `motion/`.

## Not covered
- Firefox, Safari, real touch devices, screen readers.
- External article and source links.
- Implementation repository tests (nothing there was changed).
- Not deployed.

## Design review
Ran: reading Impeccable's craft-floor and animate guidance; its `detect` command on all five pages; raising 10px labels to 11px.
Not run: Impeccable `context`, `motion-capture`, the motion-reviewer pass, a scored critique.

`detect` notes left unchanged: uppercase labels above headings, cream background, heading line height, 11px captions, flush padding on the artwork, tables and lifecycle steps, the study SVG built from many shapes, and an h1→h3 step on Co-design. All come from the original design.
