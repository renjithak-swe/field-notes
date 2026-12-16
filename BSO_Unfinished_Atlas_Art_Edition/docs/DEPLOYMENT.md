# Deployment

## Static site (GitHub Pages)
Publish **only the `bso/` folder**. Do not upload the parent folder: it holds `Create Gemini Review Prompt.html` and its `_files/`, a saved chat session that must stay private.

1. Check the list below.
2. Copy `bso/` into the published source of the portfolio repository, giving `/bso/`. Leave the portfolio's own configuration as it is.
3. Open `https://renjithak-swe.github.io/bso/` in a private window and follow every link.
4. Add one portfolio entry linking to `/bso/`.

`.nojekyll` only matters if `bso/` content becomes the root of a standalone Pages repository.

Local preview: `python3 -m http.server` from the folder that contains `bso/`, then open `http://localhost:8000/bso/`.

## Before publishing
- [ ] `explored.html`: the GitHub panel still says verification is pending (`#repo-summary`, `#repo-link`, `#repo-evidence`). Fill it only once the repository is public.
- [ ] `reference/architecture.html`: review for private details, old assumptions and rights to embedded images.
- [ ] `prototype/index.html` and `assets/prototype-preview.jpg`: **confirm rights to the embedded aerial imagery of Agara Lake** and other images. Its source is not recorded here.
- [ ] Confirm rights for the atlas artwork. The page no longer shows the "AI-assisted · not satellite data" caption (removed at the author's request).
- [ ] Review author name and wording.

## Full-stack application (optional, separate)
Not needed by this site. It requires the web app, API, worker, TiTiler, PostgreSQL/PostGIS and object storage; see the implementation repository's README and `infra/`. GitHub Pages cannot host it.
