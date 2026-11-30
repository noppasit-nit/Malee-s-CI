# Evidence files

`python3 scripts/compile.py` reads this folder and writes `docs/data.json`. The script uses the Python standard library only. Run it again after any edit here, then commit `docs/data.json` with the change.

If an optional file is missing, the build still finishes. The matching section of the site says **no data** (Thai: **ไม่มีข้อมูล**). The compiler does not invent a zero and does not fill a gap.

A figure is shown only when it has a source URL, a collected date, and a method. Reaction text such as `2.2K (as shown)` is kept exactly as written. It is not converted into an exact number and it is not added into a total.

`no data` in a cell is not the same as `0`. A zero is shown only when a source row records zero.

## config.json

Drives the site. Adding a brand, a channel, or a product is a change here plus a data file, then a recompile. No application code change is required.

- `brands` — id, name, company, `us`, colour. Malee is `us`.
- `channels` — id, status (`active`, `on_hold`, `parked`), labels, and a URL per brand. Instagram and TikTok are `on_hold` (a later follower figure can be added as data). Shopee, Lazada, LINE, YouTube, Pantip, and news are `parked`.
- `types` — `public`, `fan`, `brand`, `paid`, `news`.
- `topics` — optional display names. The site also shows topic ids that arrive in `labels.csv`.
- `products` — optional names and categories. Prices still come from `prices.csv`. An empty list leaves the price table on **no data**.
- `item_files` — extra post files that share the Pantip / news columns. Add a row here and a channel in `channels` to bring in a new source.
- `pilot_mode` — `true` or `false`. `false` removes the second-check box, the badges, and the feedback button.
- `feedback.url` — Google Apps Script web-app URL. Empty hides the **Is this right?** button even when pilot mode is on. The button POSTs `item_url`, `brand`, `channel`, `note`, `page`, and `submitted_at`.
- `defaults` — opening date range, and whether fan posts and presenter posts start included.
- `page_brand` and `brand_aliases` — map names in the CSVs onto brand ids.
- `dataset_methods` — method text for files that do not carry their own method column.
- `role_labels` — bilingual names for X account roles.

## Files in this folder now

### fb_posts.csv

Facebook page posts from the public page fetch.

`brand, post_url, post_id, datetime, type, caption_first_200, reactions, comments, shares, tags, source_url, collected_at, method`

`tags` are separated with `|`. A presenter is `presenter:Name`. `reactions` may be a plain integer or a rounded string such as `2.2K (as shown)`. An empty reactions cell is **no data**, not zero.

### fb_comments.csv

Preview comments from the post page. There is no commenter name column. Do not add one.

`brand, post_url, comment_text, collected_at, method`

### meta_ads.csv

One row per ad id on the first page of the Meta Ad Library.

`page, ad_id, ad_library_url, start_date, text_snippet, page_id, source_url, collected_at, is_active, collation_id, collation_count`

### meta_ads_counts.csv

Official active-ad total beside how many ids were actually listed.

`page, page_id, official_count, listed_ad_ids, has_next_page, count_complete, source_url, collected_at, note`

Keep both numbers. Do not treat the official total as a full list of ids when `count_complete` is false.

### x_posts.csv

Public posts collected for listening. `post_type` is `organic` for this file. These are not posts by the brand account.

`brand, post_type, post_url, datetime, text, likes, reposts, replies, quotes, query_used, collected_at, method`

### x_accounts.csv

Account lookup. `followers`, `following`, `tweet_count`, or `nov_2026_brand_posts` may be the words `no data`. A profile with no URL cannot support a figure, so a zero in that row is not shown.

`brand, handle, user_id, profile_url, name, followers, following, tweet_count, verified, location, website, description, account_role, last_post_at, nov_2026_brand_posts, handles_searched, collected_at, method, notes`

## Optional files

The site works without these. Each one turns a section on when the file has rows.

### labels.csv

Human labels. This is also the second-check file.

`item_url, brand, channel, type, sentiment, topics, campaign, evidence_quote, label_version, labeled_at, checky_status, checky_note, method`

- `type` is `public`, `fan`, `brand`, `paid`, or `news`.
- `sentiment` is free text. Use `positive`, `neutral`, or `negative`.
- `topics` are separated with `|`.
- `checky_status` is `pending`, `agree`, or `disagree`.
- `checky_note` is optional.
- `labeled_at` and `item_url` are required. Without them the row is skipped.
- `method` is optional. If it is empty, the compiler records `human label recorded in labels.csv`.

Badges: `agree` shows **Checked**, `disagree` shows **Needs review**, `pending` shows **Pending**. The agreement rate is the agree count among rows marked agree or disagree. Pending rows stay out of that rate.

Fan posts and presenter posts are included until a reader turns them off. Presenter posts are the ones whose tag starts with `presenter:`.

### activities.csv

Launches, presenters, and other activities for the timeline.

`brand, date, type, title, channel, evidence_urls, metrics, collected_at, method, note`

`evidence_urls` are separated with `|`. `metrics` is shown as written, and only when at least one evidence URL, a collected date, and a method are present. A metric with no source is dropped.

### pantip_items.csv and news_items.csv

Wired by `item_files` in the config. Same columns for any later file of this shape:

`brand, item_url, datetime, title, text, collected_at, method, source_name`

`source_name` is optional. Set `channel` and `type` in the `item_files` row.

### summary.json

The executive-summary text. Edit the words here. Do not put a measured number in the sentences. Put each number in `figures` so the compiler can attach the source.

A move has `id`, `date`, `brands`, `channels`, `title_en`, `title_th`, `so_what_en`, `so_what_th`, `then_what_en`, `then_what_th`, `evidence_urls`, and `figures`.

A figure is one of:

- `count` — `{kind, brand, channel, date_from, date_to}`. Kind is `post`, `comment`, or `ad`. Zero matching rows do not become a zero. The figure must match at least one row or the build stops.
- `pick` — `{url, metric}` reads `reactions`, `comments`, `shares`, `likes`, `reposts`, `replies`, or `quotes` from that URL.
- `ad_field` — `{page, field}` reads `official_count` or `listed_ad_ids`.
- `account_field` — `{handle, field}` reads `followers`, `following`, `tweet_count`, or `nov_2026_brand_posts`.

`window.label_en` and `window.label_th` are the name of the briefing window.

### coverage.csv

Brand by channel status for the coverage panel.

`brand, channel, status, reason_en, reason_th, evidence_url, collected_at, method`

`status` is `complete`, `partial`, `no_data`, `on_hold`, or `parked`. Keep measured numbers out of the reason text. The figures live in the other sections.

### prices.csv

Not in use yet. The price table renders its columns and says prices are out of scope.

`brand, product, category, price_display, channel, date, source_url, collected_at, method, note`

`price_display` is kept as written. A price with no source URL is dropped.

## Dates

Datetimes are Asia/Bangkok. The compiler accepts `YYYY-MM-DD HH:MM:SS +07:00`, `YYYY-MM-DD HH:MM +07:00`, and `YYYY-MM-DDTHH:MM:SS+07:00`. Weeks on the dashboard start on Monday.
