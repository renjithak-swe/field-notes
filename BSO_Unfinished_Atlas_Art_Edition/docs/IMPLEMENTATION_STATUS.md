# Implementation status

| Evidence | What it is | Live? |
|---|---|---|
| `bso/prototype/` | HTML concept prototype; synthetic data, simulated sign-in, AI and submissions; no network or storage calls | Client-side demonstration only |
| Interactive study and sampling experiment | Synthetic illustrations in the browser | Client-side only |
| Implementation repository | React, FastAPI, PostGIS application | Not part of this site |
| Published articles | Three linked studies (links not re-fetched in this pass) | External |

## Repository notes (not published on the site)
- Local checkout at commit `361d693`; its README lists React 18, MapLibre GL 5, FastAPI, PostGIS, a rasterio worker and TiTiler. Read only; not run or tested in this pass.
- `https://github.com/renjithak-swe/blind-spot-observatory` returned 404 without sign-in, so no public link or capability claim was added.

## Static React demo: deferred
The web app has about 19 feature areas whose data calls assume a live API and session endpoints. A fixture build would need a second data layer with recorded responses for each. That is significant work with a risk of presenting replayed data as live, so the HTML prototype remains the reviewer experience.

## Prototype choice
Used `BSO_Fellowship_Interactive.html` from this folder. A different file, `BSO_Post_Review_V3/bso-interactive-prototype-v3.html`, also exists; swap it into `bso/prototype/index.html` (and re-add the back link) if that is the intended one.
