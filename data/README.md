# Evidence files

Window: **2026-10-31 to 2026-11-30 (Asia/Bangkok)**. Collected 2026-11-30 with free methods only. No one posted, liked, commented, or followed. Every number on the site comes from a source URL plus a collected date and a method. Missing values stay blank or `no data`. Nothing is estimated. Commenter names are not stored.

`python3 scripts/compile.py` reads this folder and writes `docs/data.json`. It uses the Python standard library only. Run it again after any edit here. If an optional file is missing, that section says **no data** (ไม่มีข้อมูล).

Full collection notes: [site-methods.md](site-methods.md). Profile totals for Instagram and TikTok are in [evidence.json](evidence.json).

## Files

| File | What it is |
|---|---|
| `fb_posts.csv` | Official Facebook page posts, including Tipco Herbs. `in_window` marks the briefing window. |
| `fb_comments.csv` | Preview comments (about 10 per post) on in-window posts that show comments. |
| `meta_ads.csv`, `meta_ads_counts.csv` | Active Meta ads. The counts file is the official total versus the IDs actually listed. `count_complete` flags a partial list. |
| `x_posts.csv` | X posts from the equal query set after the relevance filter. |
| `x_accounts.csv` | Official X handles that were checked. No official IF or Cocomax account was found. |
| `pantip.csv` | Pantip items in the window. Incidental mentions only. |
| `news.csv` | Thai news in the window. |
| `labels.csv` | One opinion label per item. Key is `item_url` + `brand`. |
| `activities.csv` | One row per brand move. |
| `summary.json` | Executive-summary wording. Figures are resolved from the files at compile time. |
| `coverage.csv` | Brand by channel status for the coverage panel. |
| `evidence.json` | Access-test profile totals. The site uses Instagram follower and post totals, and TikTok follower totals. |
| `config.json` | Brands, channels, topics, and `pilot_mode`. |
| `checky_results.csv` | Optional. Not in the folder yet. |
| `prices.csv` | Optional. Prices are out of scope. |

## Column reference

### fb_posts.csv

`brand, page, post_url, post_id, datetime, type, caption_first_200, reactions, comments, shares, tags, source_url, collected_at, method, in_window`

`reactions` may be a plain integer or a rounded string such as `2.2K (as shown)`. An empty cell is **no data**, not zero. `tags` are separated with `|`. A presenter tag looks like `presenter:Name`.

### fb_comments.csv

`brand, post_url, comment_id, comment_url, depth, author_is_page, comment_text, collected_at, method`

Rows with no comment id use `post_url#preview-{row}` as the label key. No commenter names.

### meta_ads.csv

`page, ad_id, ad_library_url, start_date, text_snippet, page_id, source_url, collected_at, is_active, collation_id, collation_count`

### meta_ads_counts.csv

`page, page_id, official_count, listed_ad_ids, has_next_page, count_complete, source_url, collected_at, note`

Keep both numbers. Do not treat the official total as a full ID list when `count_complete` is false. Tipco pages are the first page only.

### x_posts.csv

`brand, post_type, post_id, post_url, datetime, lang, is_reply, text, likes, reposts, replies, quotes, impressions, matched_components, author_followers, query_set, query_used, raw_file, collected_at, method`

`post_type` is `organic` in this file. These are not posts by the brand account. One post mentions both Malee and Cocomax, so it has one row per brand.

### x_accounts.csv

`brand, handle, user_id, profile_url, name, followers, following, tweet_count, verified, location, website, description, account_role, last_post_at, nov_2026_brand_posts, handles_searched, collected_at, method, notes`

A profile with no URL cannot support a figure.

### pantip.csv

`brand, posted_at, url, topic_title, text, item_kind, query, collected_at, method`

### news.csv

`brand, published_at, source, title, url, url_type, query, topic, collected_at, method, note`

`url_type` is `direct` or `google_news_redirect`.

### labels.csv

`item_url, brand, channel, item_date, source_file, type, sentiment, topics, campaign, presenter_only, evidence_quote, label_version, labeled_at, override_note, checky_status, checky_note`

Current file is `label_version=v2`, labeled 2026-11-30.

- Key: `item_url` + `brand`.
- `channel`: `x`, `facebook_comment`, `pantip`, `news`.
- `type`: `brand` (official handle or a comment by the page), `paid` (reseller or affiliate), `fan` (mainly about a presenter), `news`, `public`.
- Fan items stay in until the reader turns off **Include presenter posts**.
- `presenter_only`: `true` or `false`. Praise that is only about the presenter, with nothing about the drink, counts as **positive**, and is tagged `true` so it can be excluded. The **Include presenter-only praise** toggle does that. Wanting to buy, or praising the product or the pairing, is positive with `presenter_only=false`. Update notices stay neutral.
- `sentiment`: `positive`, `neutral`, `negative`, `mixed`. A giveaway "didn't win" is neutral. Fan squeals are not negative.
- `topics`: taste, price, availability, packaging, health, presenter, promo/giveaway, quality complaint, other. Separated with `|`.
- `checky_status`: `agree` or `disagree`, from comparing the v2 label with Checky's verdict. `checky_note` explains a remaining disagreement. The badge on the site reads this column. Most disagreements are the presenter-praise rule: Checky had marked that praise neutral, and the working label keeps it positive.

### checky_results.csv

Checky's independent review. Joined on `item_url` + `brand`. This file is the record of Checky's own verdict. It does not replace `checky_status` on the label. The agreement rate on the site is the label's `checky_status`, and the page links this file as the independent check.

`item_url, brand, verdict, field_disagreed, your_label, note, checked_at`

`verdict` is `agree`, `disagree`, or `cant_open`.

### activities.csv

`brand, date, type, title, channel, evidence_urls, fb_metrics_as_shown, active_meta_ads_matching, labeled_items, collected_at, method`

`evidence_urls` are separated by spaces. `fb_metrics_as_shown` is kept as written (`R` reactions, `C` comments, `S` shares, including rounded text). It is not turned into a new total. An empty metric cell is **no data**.

### summary.json

Edit the words here. Do not put a measured number in the sentences. Each figure is a `count`, `pick`, `ad_field`, `account_field`, or `activity_field` so the compiler attaches the source. A count that matches nothing does not become zero. The build stops if a figure cannot be resolved.

### prices.csv

Not in use. `brand, product, category, price_display, channel, date, source_url, collected_at, method, note`

### evidence.json

Access test on 2026-11-30. The dashboard shows:

- Instagram: follower total and post total per profile. If the page text and the page JSON disagree, both are shown.
- TikTok: follower total from the official embed. The official video total was blocked, so the post total is **no data**.

Socialblade figures in that file are third-party and are not shown.

## Coverage: brand × channel

"Complete" means every result the free method returned for the window was collected. It does not mean every post on the platform.

| Brand | FB posts | FB comments | Meta ads | X | Pantip | News |
|---|---|---|---|---|---|---|
| Malee | complete for the crawler feed (the feed can still skip posts) | partial: previews of the comment total | partial: listed IDs are not the official field | complete for the equal queries. No official X posts in the window | incidental stock-chat repost only | partial. Some links are still search redirects |
| Cocomax | complete for the feed | partial: previews only | complete | complete. No official account | no item in the window | partial |
| IF | partial: the feed skipped posts that a browser pass found | partial: previews only | complete | complete. No official account | no item in the window | partial |
| Unif | complete for the feed | partial: the one comment was saved | complete (official active count is zero) | complete. The volume is one fan day. No official posts in the window | no item in the window | partial |
| Tipco (Health Society + Herbs) | complete for the feed | partial: some Herbs posts returned no preview | partial: first page only on both pages | complete after the relevance filter | partial: incidental comments | partial |

Instagram and TikTok are on hold (followers only). Shopee, Lazada, LINE, and YouTube are parked.

## Adding something

- A brand: add it under `brands` in `config.json`, add its URLs, add rows to the CSVs, recompile.
- A channel with the same columns as Pantip or news: add the channel and an `item_files` row, recompile.
- A product: add it under `products`, and add `prices.csv` when prices are in scope.
