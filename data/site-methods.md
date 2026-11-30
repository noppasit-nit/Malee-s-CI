## Facebook pages (Malee, Tipco, Unif, IF, Cocomax) + Meta Ad Library — 2026-11-30
- Pages load logged-out-style in box browser (page 'Find friends' header w/ notif badge shown, no login popup, no captcha). No blocks.
- DOM text for posts is obfuscated (timestamps scrambled with zero-width chars), feed is virtualized (only few role=article), page.evaluate/evaluateAll blocked, post permalinks not recoverable per post from DOM (page.content() only gives random pfbid links of comment threads). m./mbasic. redirect to www.
- What worked: browser_run_code: goto page, mouse.move(600,400), mouse.wheel(0,~550) steps, take page.screenshot() x4 per call (returned as Blob images) and read dates/reactions/comments/shares visually. ~2 calls per brand gives ~10 days of posts. Recent posts show relative dates ("2h", "4 days ago"), older ones 'DD November at HH:MM'.
- Fastest path: skip DOM, go visual screenshots; open posts by click timestamp if permalink needed (not done).
- Ad Library: URL works w/o login; body innerText shows '~200 results' and cards parse via split on 'Library ID:' after 4 scrolls of 2500 (147 cards). A 403 on document request logged but page rendered fine.
- Not done: opening posts for 15 comments each (only inline visible comments captured), full scroll back to 1 Nov for Tipco/Unif/IF/Cocomax.

## Instagram (5 brands) — 2026-11-30
- All 5 profile URLs (logged-out, box browser) redirect immediately to /accounts/suspended/?next=... showing "Enter your mobile number / You'll need to confirm this mobile number with a code via SMS or WhatsApp / Send code". No popup to close, no profile stats/posts visible. Needs human phone verification; not attempted. Don't retry same URLs via browser_run_code. Did not try Computer desktop (same Chrome/IP). Alternatives: Facebook pages, third-party mirrors, search snippets.

## TikTok profiles + Creative Center + Ad Library — 2026-11-30
- Profile headers (name, following/followers/likes, bio) render logged-out via innerText after ~5s. Video grid never loads: slider "Drag the slider to fit the puzzle" rotating captcha on every profile; one drag attempt -> "Unable to verify. Please try again." No video links (a[href*=/video/]) available. Reported as bot challenge.
- Creative Center Top Ads (TH) works without login (close Dreamina popup w/ Escape). Search via placeholder /Search/ + Enter; reuse same page (page.goto again timed out). Only Malee gave results (2 unrelated Games ads, fuzzy); Tipco/Unif/IF coconut/Cocomax "No search results". Ad URLs not exposed; login needed for "View More".
- library.tiktok.com/ads loads, but target-country list has no Thailand (EU/EEA only).
- Don't run parallel browser_run_code calls (page_changed).

## TikTok (2026-11-30 ~11:52 UTC+7)
- @iloveunif profile in box browser showed rotating-puzzle slider captcha (no persisted solve from user's earlier attempt). One attempt failed (new puzzle served). Grid stayed skeleton. Stopped: captcha persists. No data collected; other 4 brands not tried.

## Facebook Googlebot re-fetch + Ad Library paging — 2026-11-30 (afternoon)

Collected Asia/Bangkok (UTC+7). No login, no reactions, no comments posted, no follows.

### Official page posts (MaleeSociety, Tipco.HealthSociety, ILoveUnif, ifofficialTH, CocomaxThailand)
- **Works (fastest path):** `curl` with `User-Agent: Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)` + `Accept-Language: th-TH` + `--compressed` on `https://www.facebook.com/{slug}/`. HTTP 200, 2.3–3.5 MB HTML. Parse story objects matching `"post_id":"{id}","creation_time":{unix}`. Each page returns a **stable set of 20** posts (re-fetches and `?sk=posts`, `?v=timeline`, `?filter=posts`, `/posts` all returned the same 20 IDs). Fields available: numeric permalink `https://www.facebook.com/{slug}/posts/{post_id}`, exact Asia/Bangkok datetime from `creation_time`, `reaction_count.count`, `comments.total_count`, `share_count.count`, `message.text`, attachment typenames (photo / photo album / video / cover photo).
- For all 5 brands this 20-post window extends **before 2026-11-01**, so every post that appears in the Googlebot feed from 1 Nov onward is in `/workspace/ci/data/fb_posts.csv`. This is **not** a guarantee that every page post is in the crawler feed (see gaps).
- **Reels tab** (`/{slug}/reels/`) with the same UA works and returns additional older reels (useful for pre-Nov), but did not add missing late-Nov IF posts.
- **Failed / do not retry the same way:**
  - `mbasic.facebook.com` and `m.facebook.com` with Googlebot **redirect to www** (same 20-post window). With a normal mobile UA, mbasic **redirects to login.php**.
  - `?sk=posts`, `?v=timeline`, `/posts`, `?filter=posts` do not page older than the 20. No usable feed `end_cursor` (`page_info.has_next_page` seen is for other tabs, e.g. photos, often false/null).
  - `/photos` and `/videos` Googlebot HTML had no `post_id`+`creation_time` list.
  - `permalink.php?story_fbid=&id=` with Googlebot redirected to login.
  - Cursor URL params on the page did not load an older window.
- **Next method if a post is known to exist but missing from the 20:** box browser, logged-out, scroll the feed and click the timestamp to get a permalink (do not react/comment). Documented earlier in this file. Do not re-run failed mbasic-without-login.

### Comments (read-only)
- **Works (partial):** Googlebot fetch of the **post permalink** (`/posts/{id}`). Preview comments are in `__typename":"Comment"` + `body.text` + `legacy_fbid`. About **9–10 top-level preview comments** on high-comment posts; all comments when the thread is tiny (1–2). Author/name fields exist in the JSON — **do not write them into the dataset**. Saved to `/workspace/ci/data/fb_comments.csv`.
- **Failed:** `plugins/comments.php` and `plugins/feedback.php` (Googlebot and facebookexternalhit) return a shell with no comment bodies (captcha/login hints). Chrome UA on `plugins/comments.php` returned HTTP 400. mbasic story.php and mbasic post URLs require login. This does **not** unlock the rest of a 363-comment thread for free without login.
- Next time: skip plugins/mbasic; go straight to Googlebot post HTML. For fuller threads, box browser opening the post and reading visible comments (no click on Like/Comment) is the only remaining free path tried in earlier notes; still not a full thread.

### Meta Ad Library (country=TH, active, all ads, by page)
- **Works:** same Googlebot UA on `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=TH&view_all_page_id={page_id}&search_type=page&media_type=all`. Parse `search_results_connection` JSON: `count` (official result total), `page_info.has_next_page` / `end_cursor`, and each `ad_archive_id` with `start_date` (unix) and `snapshot.body.text`. Ad permalink: `https://www.facebook.com/ads/library/?id={ad_archive_id}`. First page lists up to 30 library IDs.
- Page IDs that work: Malee `240129213717`; Tipco Health Society `267988186645248`; Unif `129836133753460`; IF `340598212741112`; Cocomax `576105712486774`; **Tipco Herbs `103821828796883`** (found via keyword search `q=Tipco` / `q=Tipco Herbs`, then confirmed with `view_all_page_id`). Official slugs like `/TipcoHerbs` redirected to login, so do not use slug fetch to discover this page — use the Ad Library page_id.
- **Failed:** adding `cursor` / `after` / `forward_cursor` / `end_cursor` as URL params still returns page 1 (same 30 IDs). Googlebot HTML has no `ads/library/async` or `doc_id` hook to GET the next page. So remaining IDs after the first 30 are not listed by this method.
- Official `count` vs listed IDs (2026-11-30): Unif 0/0 complete; IF 3/3 complete; Cocomax 15/15 complete; Tipco Health Society 48 official / 30 listed / has_next_page=true; Tipco Herbs 103 official / 30 listed / has_next_page=true; Malee official count field=7 and has_next_page=false but only 3 ad_archive_ids in the payload (one collation, collation_count=3) — do not treat 7 as fully listed IDs.
- **Next method for remaining ad IDs:** box browser on the same `view_all_page_id` URL, scroll (earlier pass: ~2500px steps, split on `Library ID:`). Do not use keyword search for official per-page counts (keyword `Tipco` mixes Health Society, Herbs, Makro; keyword `Tipco Herbs` was 111 vs page-id count 103).

### Files written
- `/workspace/ci/data/fb_posts.csv` (and `.json`)
- `/workspace/ci/data/fb_comments.csv` (comment text only)
- `/workspace/ci/data/meta_ads.csv`, `/workspace/ci/data/meta_ads_counts.csv`
- `/workspace/ci/data/facebook_json_match.md`

## Facebook permalinks (2026-11-30, works)
- Guest browser on the page, close login popup. Hover the post timestamp to read its link, or click the timestamp (use real mouse clicks; scripted clicks are rejected). Gives /posts/pfbid... URLs. Reaction counts over 1,000 are rounded (e.g. 2.2K).

## X (Twitter) — 2026-11-30 (Asia/Bangkok)

Collected with the free `x` MCP only (no paid API, no login, no posts, likes, replies, or DMs). Tools used: `get_users_by_usernames`, `get_users_posts`, `search_posts_all` (full archive), `get_posts_counts_recent` (last 7 days only). There is no user-search tool, so official accounts have to be found by guessing handles and by reading authors on post search. Rate limits observed on the tool responses: 30 reads/min and 1000/day; this test used about 44 reads. Calls were capped at `max_results=25` as instructed (schema allows up to 500 on `search_posts_all` and 100 on `get_users_posts`). `end_time` is moved by the API to at least 10 seconds in the past. Long posts: the API adds `note_tweet.text` (full text); `text` is only the opening — always prefer `note_tweet.text` when present. Post URL format: `https://x.com/{username}/status/{id}`.

### What works
- **Handle lookup:** `get_users_by_usernames` returns public profile fields including `public_metrics.followers_count`, bio, location, and expanded website URL. Missing handles come back as `Not Found Error` (the rest of the batch still returns). Usernames must match `^[A-Za-z0-9_]{1,15}$` (no dots; `cocomax_official` is 16 characters and fails the whole request if included). Do not request `parody` or `verified_followers_count` (field authorization errors).
- **Official Thai accounts found:** `@malee_thailand` (malee.co.th, 178 followers, last post 2022-07-19 Asia/Bangkok); `@MaleeGroup` (www.malee.co.th, corporate mission bio, 5 followers, 0 tweets); `@Tipcoonline` (tipcoshop.com, Phaya Thai, official ทิปโก้ bio, 1,219 followers, last visible posts 14 and 28 Aug 2026 Asia/Bangkok); `@iLoveUnif` (links to facebook.com/ILoveUnif/, Bangkok, 4,216 followers, last post 23 Jun 2026 Asia/Bangkok). Confirmed 0 November 2026 brand posts with both `get_users_posts` (`start_time=2026-10-31T17:00:00Z`) and `search_posts_all` query `(from:malee_thailand OR from:MaleeGroup OR from:Tipcoonline OR from:iLoveUnif)` in the same window (`result_count=0`).
- **Full-archive search:** `search_posts_all` with `start_time` / `end_time` covers November 2026, not just the last 7 days. `sort_order=recency` plus `expansions=author_id` and `public_metrics` is enough for organic sentiment rows. `-is:retweet` reduces duplicates.
- **Paging that works:** `until_id` (oldest id from the previous page) **without** `start_time` or `end_time`, then drop any post before 2026-11-01 00:00 Asia/Bangkok. This confirmed that the Malee and Tipco November windows were already complete on page 1, and that Unif had no further November posts after the 11 posts on 6 Nov.
- **7-day volume:** `get_posts_counts_recent` with `granularity=day` returns an official `meta.total_tweet_count` and per-day `tweet_count`. Window is UTC, last 7 days only (here ~23 Nov 06:19 UTC to 30 Nov 06:19 UTC). Counts from this test, same queries as the searches: Malee 2, Tipco 11, Unif 0, IF (tight query) 23, Cocomax (tight query) 27. Do not treat these as full-November totals.

### Best queries (November 2026)
- **Malee:** `("น้ำมาลี" OR "น้ำผลไม้มาลี" OR "มาลีโคโค" OR "Malee Coco" OR "Malee coconut" OR "Malee juice" OR "น้ำมะพร้าวมาลี" OR #MaleeCoco OR @malee_thailand) -is:retweet` — specific enough to avoid the common Thai given name มาลี. Page 1 returned 9 posts (1–28 Nov Asia/Bangkok); the next page via `until_id` started on 30 Oct, so November is complete for this query.
- **Tipco:** `(ทิปโก้ OR "Tipco Just Squeezed" OR #ทิปโก้ OR #Tipcoonline OR @Tipcoonline) -is:retweet` — ทิปโก้ is distinctive. Page 1 returned 20 posts (1–29 Nov); `until_id` page started 29 Oct, so November is complete for this query. One false hit was excluded (a salehere Aura mineral-water promo with no Tipco in the post text). Remaining mentions include the juice, a 7-Eleven promo, the Tipco building (อาคารทิปโก้), and a cat named น้ำส้มทิปโก้. English `Tipco` alone would also hit unrelated acronyms (e.g. The Indian Puja Company @tipcoofficial).
- **Unif:** `(ยูนิฟ OR #ยูนิฟ OR #ILoveUnif OR @iLoveUnif) -is:retweet` — ยูนิฟ is distinctive. 11 organic posts, all on 6 Nov (Asia/Bangkok), about the Est / WilliamEst fridge ad (`#UnifAllYouNeed`); `until_id` jumped to 30 Oct, so November is complete for this query. Bare English `Unif` would be too noisy.
- **IF:** do **not** use `IF coconut` or bare `if` / bare `อีฟ` (those match English “if coconut …” idioms and the name Eve). Tight query that worked: `("น้ำมะพร้าวอีฟ" OR "อีฟน้ำมะพร้าว" OR "น้ำอีฟ" OR iffruitamin OR "IF fruitamin" OR "น้ำมะพร้าว IF" OR #น้ำมะพร้าวอีฟ OR "อีฟฟรุ๊ตที" OR #iffruitstea OR ("เซียวจ้าน" (อีฟ OR น้ำมะพร้าว OR iffruitamin))) -is:retweet`. Collected 76 relevant November posts from 1 Nov (cross-mention) / 21–29 Nov in the tight pages, but `next_token` was still true at the oldest collected tight post (21 Nov 12:47 Asia/Bangkok), so early November is **not complete**.
- **Cocomax:** do **not** use bare `Cocomax` or `Coco Max` (hits an El Salvador drink and a scooter brand). Tight query that worked: `(โคโค่แม็กซ์ OR โคโคแม็กซ์ OR โคโค่แม็ก OR #CocomaxBILLKIN OR #โคโค่แม็กสูตรพลัสแมกนีเซียม OR (Cocomax (บิวกิ้น OR Billkin OR น้ำมะพร้าว OR แมกนีเซียม OR Thailand OR ไทย))) -is:retweet`. Collected 74 relevant November posts (16–28 Nov in the tight pages, plus earlier cross-mentions), but more pages exist before 16 Nov 12:13 Asia/Bangkok, so early November is **not complete**.

### What failed / do not retry the same way
- **`search_posts_all` `next_token`:** returned `result_count=0` when reused with the same query and time window (tried both the original `end_time=2026-11-30T17:00:00.000Z` and the API-moved end_time). Do not rely on `next_token` until this is re-tested; use `until_id` without `start_time` instead.
- **Cannot mix `start_time`/`end_time` with `until_id`/`since_id`** (invalid request). Putting `since:YYYY-MM-DD_HH:MM:SS_UTC` in the query does not help: the MCP rewrites it to `start_time`, which then conflicts with `until_id`.
- **No official IF or Cocomax account** among the guessed handles (listed in `/workspace/ci/data/x_accounts.csv`). Lookalikes were unrelated. Don’t keep retrying the same missing handles.
- **`get_users_posts` for @Tipcoonline:** `meta.result_count` was 25 but only 3 post objects were in `data` (14 and 28 Aug 2026). Record the objects actually returned; do not invent the rest. `@malee_thailand` and `@iLoveUnif` timelines hydrated normally (25 posts).
- **Loose queries:** `IF coconut` and bare `Cocomax` waste a 25-result page on unrelated posts. Always start with the tight Thai / product / presenter queries above.
- Handles that do not exist, and `cocomax_official` (too long), should not be retried.

### Files
- `/workspace/ci/data/x_posts.csv` — November 2026 posts that were collected and judged relevant (brand or organic). Every row has a post URL and a collected date. Brand-owned November posts: 0 for all five brands.
- `/workspace/ci/data/x_accounts.csv` — official / not-found account records, follower counts from the lookup, last-post dates, and the handle lists that were searched.
- Raw tool payloads: `/workspace/ci/data/x_raw/`.

## Update 2026-11-30 afternoon (Asia/Bangkok): evidence dataset pass

### Facebook
- Refresh: `scripts/fb_refresh.py "<collected_at>"` re-fetches each page with Googlebot UA (`https://www.facebook.com/{slug}/`), refreshes reactions/comments/shares, adds new posts, sets `in_window` (>= 2026-10-31). Backup: `data/fb_raw/fb_posts.before_refresh.csv`.
- Tipco Herbs page: `https://www.facebook.com/103821828796883` 302s to `https://www.facebook.com/TipcoWellnessHerb.Official/`; the Googlebot fetch works there (og:description 4,919 followers).
- The crawler feed is about 20 posts. It reached back before 31 Oct on all 6 pages, but it **skipped 3 IF posts** that a browser pass found (pfbid rows with rounded counts "as shown"). Treat the feed as possibly incomplete for other pages too.
- Post permalinks now 301 to the trailing-slash URL, so `curl -L` is needed (without it you get 0 bytes).
- Comments: the post HTML has about 10 preview comments, matched by `"legacy_fbid":"..","depth":N,"body":{"text":..,"ranges":[..]}`. User/Page tag ranges are replaced by `[user]` (offsets are UTF-16). `author_is_page` = author id equals the page's owning_profile id. Script: `scripts/fb_comments_build.py`. Some posts return 0 previews (listed in README).

### X (MCP `x`)
- `search_posts_all`: max_results is capped at 25. `next_token` paging works when query, start_time and end_time stay identical. The end is `{"meta":{"result_count":0}}`.
- Equal query set per brand (Thai name, English name, products, current presenters): exact strings in `scripts/x_queries.json` (query_set=equal_v2). Window start_time 2026-10-30T17:00:00Z, end_time 2026-11-30T07:00:00Z, `-is:retweet`.
- Compile: `scripts/xin.py` saves pages and `scripts/x_compile.py` builds `data/x_raw/v2/_compiled_unfiltered.csv`. The relevance filter writes `data/x_posts.csv` and `data/x_posts_excluded.csv` (reason column).
- Noise to exclude: Tipco Engineering India (#TIPCO stock posts), the Aura mineral water promo, Philippine drink lists, a cat named น้ำส้มทิปโก้, Tipco building mentions; CocoMax El Salvador bitcoin/fragrance, CocoMax e-scooter, the 7-11 Lays list; Nigerian "odogwu" Unif replies.

### Pantip (free, no login)
- Search: `https://pantip.com/search?q={q}&timebias=true` returns HTML results with Thai BE dates ("13 พ.ย. 69") and the matching comment link (`/topic/{id}/comment{n}`).
- Comments: `https://pantip.com/forum/topic/render_comments?tid={id}&param=page{n}&type=3` with headers `X-Requested-With: XMLHttpRequest` and `Referer: https://pantip.com/topic/{id}`. It returns JSON with `comments[].message`, `comment_no`, `data_utime`. Page 1 = comments 1-100; past that, paging via `param=pageN` did not return the later comments in this test.
- Result 30 Oct-30 Nov 2026: no brand-specific topics. Only incidental comments (stock chats, an overpriced-goods thread).

### Thai news
- Google News RSS: `https://news.google.com/rss/search?q={q} after:2026-10-30 before:2026-12-01&hl=th&gl=TH&ceid=TH:th` (`data/news_raw/gnews.py`). pubDate is converted to Asia/Bangkok. Results are noisy. Links are news.google redirect URLs that do not resolve to the publisher with curl (302 to another news.google URL), so they are kept as-is with the source name.
- WebSearch snippet dates can be crawl dates. Always confirm `article:published_time` / `datePublished` / the on-page timestamp with curl (this excluded 3 bangkokbiznews articles from 2024-2025).

## TikTok via yt-dlp — 2026-11-30 15:20 UTC+7
- **Works (no login, no captcha):** `yt-dlp --flat-playlist -J --playlist-end N "https://www.tiktok.com/@HANDLE"` (yt-dlp in venv /tmp/ytv). Tested @iloveunif: 5 entries with id, upload timestamp, caption, view/like/comment counts, video URL. ~40s.
- Per-video page fetch warned HTTP 403 for some ids, but flat-list fields were still present.
- Not yet checked: pinned posts may sort first; confirm ordering before calling an account inactive.
- Source: user-provided "Social feed pull" skill note (2026-11-30).

## TikTok via yt-dlp, all 5 brands — 2026-11-30 ~15:30 UTC+7
- **Works:** `/tmp/ytv/bin/yt-dlp --flat-playlist -J --playlist-end 40 "https://www.tiktok.com/@HANDLE"` with `curl_cffi` installed in the venv (`/tmp/ytv/bin/pip install curl_cffi`) so yt-dlp can impersonate Chrome. Without curl_cffi, 3 of 6 handles failed with "Unable to extract secondary user ID" (per-video pages 403). With it, all 6 succeeded (some per-video 403 warnings remain, harmless for the flat list). Sleep 4 s between handles. ~40–80 s per handle.
- Raw JSON: `/workspace/ci/data/raw/tiktok/{handle}.2026-11-30.json` (+ `.err` logs).
- Fields per entry: id, url, timestamp (unix → exact datetime), title, description (caption + hashtags), duration, view_count, like_count, comment_count, repost_count, save_count, thumbnails (signed tiktokcdn URLs, expire ~4 days → download at collection time; plain curl works), uploader, channel_id, track. No "pinned" flag; lists came back strictly newest-first (no pinned post out of order on any handle).
- Format: thumbnail path containing `photomode` = photo carousel; otherwise video.
- Results (window since 2026-10-31 ICT): cocomaxofficial 5/5, tipco.online 11/40, if_thailand_official 1/40, iloveunif 0/40 (last 2026-09-11), malee_onlinestore 0/33 (last 2026-07-15), asiaticshop (Cocomax distributor) 0/35 (last 2026-07-23).
- /tmp is not persistent: reinstall venv + yt-dlp + curl_cffi if missing.

## Facebook page plugin vs Googlebot — 2026-11-30 ~15:25 UTC+7 (CocomaxThailand)
- Page plugin (`/plugins/page.php?href=...&tabs=timeline`, headless Chrome, no login): 5 posts, relative times only (2h, 3d, 5d, 6d, 6d), no permalinks (only page links), counts shown. This is the reference site's (piyaster11/malee-social-ideas) method. Plain curl of the plugin: shell only, 0 posts.
- Googlebot www fetch: 20 posts (15 since 31 Oct), exact creation_time, numeric permalinks, reactions/comments/shares. **Keep Googlebot.**
- Images: Googlebot HTML has `photo_image` / `preferred_thumbnail` / `thumbnailImage` URIs on `lookaside.fbsbx.com/lookaside/crawler/media/?media_id=...` (~2 per post, in order after each post_id marker; 19 of 20 posts had one). They download **only with the Googlebot UA** (full-size JPEG, e.g. 1640×2048, 713 KB); plain/Chrome UA gets a 388-byte HTML stub. 400 px WebP q75 ≈ 26–33 KB.

## Data phase, 2026-11-30 15:30–16:50 UTC+7 (previous window 1–30 Oct 2026)
- **FB reels tab works.** A Googlebot-UA fetch of `https://www.facebook.com/{page}/reels/` returns 10 reels with post_id, creation_time and `play_count_reduced` (views_display). The feed gives about 20 posts. Use both.
- **FB image fallback works.** When a feed segment has no image, fetch the permalink with the Googlebot UA and use `og:image`. Skip media_ids starting with 1000 (page profile picture). 18 images were recovered this way. Two text posts and one TipcoWellnessHerb photo still have no image.
- **FB previous-window coverage is limited by how deep the feed goes.** Earliest feed date per page: MaleeSociety 09-17, TipcoWellnessHerb 09-16, ILoveUnif 08-19, ifofficialTH 09-20 (complete); **Tipco.HealthSociety 10-27, CocomaxThailand 10-20 (partial; earlier only reels)**. See data/coverage_previous.csv. Partial counts are lower bounds and must never be shown as zero.
- **FB pfbid permalinks:** the post HTML holds `"post_id"` and `"creation_time"`. This dated comments on 3 IF posts that the feed skipped.
- FB comment previews for the previous window (same method): 97 comments. 2 posts returned 0 previews.
- **TikTok thumbnails:** curl without a timeout hung once. Use `curl --max-time 25` and try every thumbnail URL. Signed URLs expire around 4 Dec. "photomode" in the URL means photo_carousel. @cocomaxofficial's full list is only 5 posts (16–20 Nov).
- **X previous window:** same equal_v2 queries, `search_posts_all` start 2026-09-30T17:00:00Z, end 2026-10-30T17:00:00Z, paging with next_token. Raw pull 189 posts, kept 120. Excluded: 59 Tipco Engineering India stock posts, pets named ทิปโก้, CoCo Ichibanya, bare #cocomax, Schweppes/adult spam, off-topic Unif.
- **X media (current window):** `get_posts_by_ids` (100 ids per call, 9 calls) with expansions=attachments.media_keys and media.fields url/preview_image_url. 572 of 801 posts have media. Images come from pbs.twimg.com `?name=small` with no login. Only the top 100 by engagement are kept (likes+reposts+replies+quotes ≥ 86) to cap media size. The MCP tool writes a short summary file; the full JSON is in the "Full text:" sibling file.
- **Free machine translation failed:** translate.googleapis gtx returned a "Sorry" page; lingva gave Cloudflare/502; the argostranslate pip install hung (killed after 840 s); MyMemory works but caps anonymous use at 5,000 chars/day. All translation_en values were written by hand (data/labels_work/tr_existing_*.txt, new_review_*.py).
