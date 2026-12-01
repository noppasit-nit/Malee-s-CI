# CI evidence dataset: Malee, Cocomax, IF, Unif, Tipco

Window: **2026-10-31 to 2026-11-30 (Asia/Bangkok)**. Built 2026-11-30 with free methods only and no interaction with any account. Every number comes from a source URL plus `collected_at` and `method` in the same row. Missing values are "no data" or blank; nothing is estimated. No commenter names are stored (tagged names are replaced by `[user]`). Methods and walls are in `site-methods.md`.

## Files

| File | Rows | What it is | Columns |
|---|---|---|---|
| `fb_posts.csv` | 125 (60 in window) | Official FB page posts: MaleeSociety, CocomaxThailand, ifofficialTH, ILoveUnif, Tipco.HealthSociety, TipcoWellnessHerb.Official (Tipco Herbs) | brand, page, post_url, post_id, datetime, type, caption_first_200, reactions, comments, shares, tags (auto keyword), source_url, collected_at, method, in_window |
| `fb_comments.csv` | 157 | Preview comments (about 10 per post) on in-window posts with comments > 0 | brand, post_url, comment_id, comment_url, depth, author_is_page, comment_text, collected_at, method |
| `meta_ads.csv` / `meta_ads_counts.csv` | 81 / 6 | Active Meta Ad Library ads per page; the counts file has the official count vs the IDs listed | see headers; `count_complete` flags partial lists |
| `x_posts.csv` | 802 | X posts matching the equal query set (`query_set=equal_v2`) after the relevance filter. Every legacy row was also found by v2 | brand, post_type (brand/organic), post_id, post_url, datetime, lang, is_reply, text, likes, reposts, replies, quotes, impressions, matched_components, author_followers, query_set, query_used, raw_file, collected_at, method |
| `x_posts_excluded.csv` | 39 (Cocomax 8, Tipco 29, Unif 2) | Off-topic matches removed, with `exclude_reason` | as x_posts + exclude_reason |
| `x_accounts.csv` | 6 | Official X handles checked (Malee, MaleeGroup, Tipcoonline, iLoveUnif; none found for IF or Cocomax) | see header |
| `pantip.csv` | 3 | Pantip items in the window (incidental mentions only) | brand, posted_at, url, topic_title, text, item_kind, query, collected_at, method |
| `news.csv` | 13 | Thai news in the window | brand, published_at, source, title, url, url_type (direct / google_news_redirect), query, topic, collected_at, method, note |
| `labels.csv` | 975 | One row per opinion item (FB comment, X post, Pantip item, news item). Current version is `v2` (Checky review + user rule, labeled 2026-11-30 15:03 Asia/Bangkok) | item_url, brand, channel, item_date, source_file, type, sentiment, topics, campaign, presenter_only, evidence_quote, label_version, labeled_at, override_note, checky_status, checky_note |
| `labels_v1.csv` | 975 | Backup of `labels.csv` before the v2 Checky/user-rule pass (`label_version` was `rules-v1` / `rules-v1+manual`) | same as v1, without `presenter_only` or `checky_note`; `checky_status` was `pending` |
| `label_overrides.csv` | 28 (19 items) | Manual corrections applied on top of the rules (already baked into v1, then carried into v2) | url, field, value, note |
| `activities.csv` | 33 | One row per brand move (launch, promo, giveaway, presenter, event, award, financial) | brand, date, type, title, channel, evidence_urls, fb_metrics_as_shown (R/C/S per post), active_meta_ads_matching, labeled_items, collected_at, method |
| `site-methods.md` | | What works and what is walled, per site | |
| `fb_raw/`, `x_raw/`, `news_raw/` | | Raw HTML/JSON snapshots behind every row | |

## labels.csv notes
- **Key:** `item_url` + `brand`. One X post mentions both Malee and Cocomax, so it has one row per brand. FB comments use `comment_url`; the 3 rows with no comment id use `post_url#preview-{row}`.
- **type:**
  - `brand` = official handle or FB comment by the page.
  - `paid` = reseller or affiliate selling (pre-order, DM to buy, Shopee affiliate links, merch prices) or retailer promo copy.
  - `fan` = mainly about a presenter: Billkin; Xiao Zhan; Fruits Tea pairs BounPrem, MilkLove, FirstKhaotung, ViewMim; Chen Zhe Yuan / Zhang Linghe; Est/William; Phep (celebrity seen drinking Tipco).
  - `news` = news article or news repost.
  - `public` = everything else.
- **Fan switch:** fan items are counted by default. To exclude every presenter-focused item, filter `type != 'fan'`.
- **presenter_only:** `true` or `false`. User rule (decided 2026-11-30): praise only for the presenter or celebrity, with nothing about the drink, counts as **positive** for the brand, but must have `presenter_only=true` so it can be excluded to show real product sentiment. Wanting to buy or try, or praising the product or the brand-presenter pairing, is positive with `presenter_only=false`. Update notices and like/share pushes stay **neutral** (`presenter_only=false`). To keep fan posts that talk about the product but drop celebrity-only praise, filter `presenter_only != 'true'`.
- **sentiment:** toward the brand or product, including presenter-only praise (see above). Giveaway "didn't win" sadness is neutral. Fan squeals (😭) are not counted as negative. Jokes and fan pleas about a presenter are not negative.
- **topics:** taste, price, availability, packaging, health, presenter, promo/giveaway, quality complaint, other. Pipe-separated. Assigned by keyword, then corrected where Checky disagreed or a "taste" tag was only about the presenter's sweetness.
- **Label versions:** `label_version=v2` is the current file (Checky's independent check plus the presenter-only rule). `labels_v1.csv` is the pre-v2 snapshot: `rules-v1` is the keyword pass (`../scripts/label.py`); `rules-v1+manual` rows were corrected in `label_overrides.csv`.
- **Manual review covered (v1):** all Tipco and Malee items, all non-fan Cocomax/Unif items, every negative/mixed item, and a 30-item IF sample. The other fan items were rule-labelled only, then reviewed by Checky for v2.
- **Checky (pilot):** `checky_status` is `agree` when the v2 type, sentiment, topics, campaign and brand match Checky's verdict/label, and `disagree` when they still differ. `checky_note` explains a remaining disagreement (almost all are `user rule: presenter praise positive`, because Checky had treated presenter-only praise as neutral). To remove the pilot later, drop `checky_status` and `checky_note` only; leave `presenter_only` in place. Command: `python3 -c "import pandas as p;d=p.read_csv('data/labels.csv');d.drop(columns=['checky_status','checky_note']).to_csv('data/labels.csv',index=False)"`.

## Coverage: brand × channel

| Brand | FB posts | FB comments | Meta ads | X | Pantip | News |
|---|---|---|---|---|---|---|
| Malee | complete for crawler feed (6). Feed may skip posts (IF case) | partial: 21 previews of 60 total comments | partial: 3 IDs listed of official 7 | complete for equal_v2 queries (16). No official X posts in window | no data (no Malee topics; 1 stock-chat repost) | partial (7, RSS links not resolved to publisher) |
| Cocomax | complete for feed (15) | partial: 52 previews of 309 | complete (15) | complete (136). No official account | no data (none in window) | partial (1) |
| IF | partial: 12, of which 3 were found only by the browser | partial: 82 previews of 757 (next-flavour post 10/371) | complete (3) | complete (457). No official account | no data | partial (1) |
| Unif | complete for feed (1 in window) | partial: 1 of 1 | complete (0 active) | complete (176; 160 on 6 Nov). No official posts in window | no data | partial (1) |
| Tipco (Health Society + Herbs) | complete for feed (14 + 12) | partial: 1 of 3 (2 Herbs posts returned 0 previews) | partial: 30 of 48 (Health) and 30 of 103 (Herbs), first page only | complete (17 after filter) | partial (2 incidental comments) | partial (3) |

"complete" means every result the free method returned for the window was collected. It does not mean every post on the platform. Instagram and TikTok are on hold, and Shopee is parked (login wall).

## Known gaps
- **FB feed:** the Googlebot feed shows about 20 posts per page and skipped 3 IF posts. Engagement on those 3 is rounded "as shown" (1.3K, 2.2K).
- **FB comments:** only about 10 preview comments per post. These posts returned 0 previews: Cocomax 1633329995502000, Malee 1545540860942596 (cover photo), Tipco Herbs 1160320483169454 and 1149868280881341.
- **Meta ads:** Tipco pages are listed on the first page only (pagination did not work with a free fetch).
- **X:**
  - Reach and impressions are as returned by the API.
  - The IF presenter component in the query set named Xiao Zhan/BounPrem only. The other Fruits Tea pairs entered through hashtags.
  - Unif volume is dominated by one fan push on 6 Nov (160 of 176).
- **News:** the 7 Malee items use Google News redirect URLs (publisher URL not resolved). Hooninside time zone is not stated.

## history.json

One snapshot per refresh. The file is seeded only with the two labelled windows already collected (1–30 Oct 2026 and 31 Oct–30 Nov 2026), both with collected date 2026-11-30. Each later refresh appends a new snapshot. Do not backfill a month that was not collected. After a year of monthly refreshes the sentiment line has about 12 real points, and any month without a snapshot stays empty.
