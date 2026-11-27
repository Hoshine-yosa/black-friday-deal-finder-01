# DealHunt — Black Friday 2026 Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/Hoshine-yosa/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/Hoshine-yosa/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A static deal finder for Black Friday + Cyber Monday 2026, built for the
[black-friday-deal-finder-01](https://make.fun/c/black-friday-deal-finder-01)
competition on make.fun.

## What it is

**DealHunt** lists 25 real deals across 5 stores (Best Buy, Walmart, Amazon,
Target, Newegg), each with its product, store, sale price, usual price,
discount, a link to the product at that store, and when its price was checked.
Every price was read on **Nov 27, 2026** from the store's own Black Friday
page, its press release, or a deals source that names the store — the source
is named on every deal card, and the discount is computed from the two prices
shown, so the numbers always add up.

Each deal also carries an honest verdict:

- 🔥 **Rare low** — 50%+ below the usual price
- ✅ **Strong deal** — 35–49% off
- 👍 **Solid saving** — 20–34% off
- ⚠️ **Routine sale** — under 20% off, only worth it if you need it now

## How it works

- Search by product, store or category name; filter by category, store and
  minimum discount; sort by biggest discount, biggest saving, lowest price or
  name. Filter state lives in the URL hash, so a filtered view is shareable.
- `app/` is plain static files with no build step and no network requests:
  `index.html`, `style.css`, `deals.js` (the deal data) and `app.js` (render,
  filter, sort, verdicts). Open `app/index.html` in any browser, desktop or
  phone.
- `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
  to the output directory and writes `dossier.json` with the vendored
  `vendor/makefun-frontend.ts` library.

## Run it

```sh
# serve the site locally
python3 -m http.server -d app 8080
# build the hand-in (writes out/app, out/screenshots, out/dossier.json)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `app/index.html` — page shell, search + filter controls, stats strip
- `app/style.css` — layout, cards, responsive phone layout
- `app/deals.js` — the 25 verified deals with store links and sources
- `app/app.js` — rendering, filtering, sorting, verdicts, hash state
- `main.ts` — entrypoint: copies the site and builds `dossier.json`
- `screenshots/` — 3 real renders of the site (desktop, filtered, phone)
