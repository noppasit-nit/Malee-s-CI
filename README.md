# Malee's CI

Competitor-intelligence dashboard for Malee Group. It is a static site for a business analyst, their manager, and the marketing team to brief management.

The live pages are in `docs/`. Every figure on the page opens the source URL, the collected date, and the method. A gap says **no data** (Thai: **ไม่มีข้อมูล**). The site does not estimate, and it does not ship sample numbers.

## GitHub Pages

After this branch is merged, set Pages once:

- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/docs**

The site is then at `https://noppasit-nit.github.io/Malee-s-CI/`.

`docs/.nojekyll` is included so GitHub Pages serves the files as they are. There is no build step on GitHub. Chart.js is loaded from a CDN.

## Refresh the numbers

From the repository root, after editing anything in `data/`:

```bash
python3 scripts/compile.py
```

That writes `docs/data.json`. Commit the data files and `docs/data.json` together. The compiler uses only the Python standard library. A missing optional file does not stop the build. That section shows **no data**. Schemas are in [data/README.md](data/README.md).

## What is configurable

`data/config.json` lists the brands (Malee is us, then Cocomax, IF, Unif, Tipco), each channel URL, and the channel status:

- **active** — Facebook and X, the channels with evidence files
- **on hold** — Instagram and TikTok. Follower totals (and Instagram post totals) come from the access test. The post feed was not collected. TikTok has no official video total, so its post count says no data
- **parked** — Shopee, Lazada, LINE, and YouTube

Pantip and news are active. Pantip in this window is three incidental mentions, not brand topics. `data/checky_results.csv` is optional: when it arrives, badges and the agreement rate read it. Until then every label stays pending.

`pilot_mode` turns the second-check UI on or off. Set it to `false` and recompile to remove the badges, the agreement rate, and the feedback button. `feedback.url` is the Google Apps Script web-app URL. Leave it empty and the **Is this right?** button stays hidden.

To add a brand, add it under `brands`, add its URLs under each channel, and add rows to the CSVs. To add a channel that uses the same columns as Pantip or news, add the channel and an `item_files` row. To add a product, add it under `products` and, when prices are in scope, add `prices.csv`. Then recompile.

## The page

The language switch is EN / TH. Filters are brand, channel, date, and type (public, fan, brand, paid, news). Fan posts and presenter posts start included and can be switched off.

1. Executive summary, from `data/summary.json`, with a So what and a Then what on each move
2. Posts per brand, per channel, per week, and Meta active-ad counts (official total and listed ids)
3. Launches, presenters, and activities, from `activities.csv` when that file exists
4. Products and prices. The table is in place. Prices are out of scope, so the cells say no data
5. Sentiment, topics, and a labeled feed, from `labels.csv` when that file exists
6. Malee next to the other brands
7. Coverage by brand and channel

How the rows were collected is on the Methods page.

## Check

```bash
python3 tests/check_site.py
```

The check compiles the site, opens it in Chrome, and confirms that every rendered number has a source, that Thai and English both render, that a missing data file shows no data, that `pilot_mode` false removes the pilot UI, and that the page does not scroll sideways at 390px.
