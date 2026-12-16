# Blind Spot Observatory — reviewer microsite

> **Deploy only the `bso/` folder; see `docs/DEPLOYMENT.md`.** The GitHub Pages steps below are superseded: this folder also holds a saved chat session that must not be published.

Open `index.html`. The four pages use relative links and shared CSS; no build, backend, API keys, or external scripts are required. The illustrative experiment uses vanilla JavaScript.

## Before publishing
- In `explored.html`, replace the `repo-summary`, `repo-link`, and `repo-evidence` elements with a concise verified implementation description, public repository link, commit/test evidence and reproducible run instructions. Confirm technology labels against the final code.
- Add new articles in the marked article list only when their published URLs are live.
- Review the optional `reference/architecture.html` for private details, old design assumptions and licensing of any embedded assets before public release. It is retained as an extended design reference, not verified current implementation. Remove that link and file if not cleared.
- Review and personalise all text before publication; the site is portfolio support, not a generated fellowship application response. No partnership or community validation is claimed.

## GitHub Pages
Option A: copy these files (including `reference/`) into `bso/` under the **actual published source** of the existing portfolio repository. Keep current portfolio configuration intact. Expected URL after successful deployment: `https://renjithak-swe.github.io/bso/`.

Option B: create a separate public repository, e.g. `bso-portfolio`, put these files in its root, then enable Settings → Pages → Deploy from a branch → main / (root). Expected URL: `https://renjithak-swe.github.io/bso-portfolio/` if that repository name is used. The `.nojekyll` file is for a standalone static Pages site; do not add it to the root of an existing Jekyll site.

Confirm deployment and all links in an anonymous browser before adding the single landing-page URL to the portfolio. No repository has been changed or site deployed by this package.

## Research landscape update (9 December 2026)
The Experiments page now groups existing initiatives, maps candidate cross-cutting research questions, surveys six technical layers and illustrates five observation boundaries. Sources are inline. The research gaps are hypotheses, not an exhaustive market or novelty audit. Other pages and the original detailed reference are retained.

## Artistic identity update (10 December 2026)
The Unfinished Atlas uses an original vector contour mark and four related section symbols, plus an AI-assisted conceptual hero artwork cropped from the approved design study. All assets are local. The optional interactive Act of Observing study uses synthetic contours and pixels; it does not depict a real place or a sensor simulation. Scientific content and the existing sampling experiment remain unchanged. Review the artwork and author wording before publication. The optional detailed architecture is retained as before and still requires a privacy/licensing check.

## Visual edition 03 — verified archive
Extract into a new folder and open this edition’s index.html. The landing page metadata and footer display Visual edition 03. The artwork and icons are in assets/.
