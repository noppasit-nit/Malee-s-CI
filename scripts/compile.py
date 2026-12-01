#!/usr/bin/env python3
"""Compile data/*.csv and data/*.json into one site file.

Stdlib only. A missing optional file does not stop the build. The matching
section of the dashboard then has no data.

Usage:
    python3 scripts/compile.py
    python3 scripts/compile.py --data data --out docs/data.json
"""

from __future__ import annotations

import argparse
import csv
import json
import re
import sys
from datetime import datetime, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MEASUREMENT = re.compile(r"(?<![A-Za-z0-9])\d+(?![A-Za-z0-9-])")
EMPTY_WORDS = {"", "no data", "ไม่มีข้อมูล", "n/a", "na", "null", "none"}
OPTIONAL_FILES = [
    "labels.csv",
    "activities.csv",
    "pantip_items.csv",
    "news_items.csv",
    "summary.json",
    "coverage.csv",
    "prices.csv",
]
CORE_FILES = [
    "fb_posts.csv",
    "fb_comments.csv",
    "meta_ads.csv",
    "meta_ads_counts.csv",
    "x_posts.csv",
    "x_accounts.csv",
]


def as_bool(value) -> bool:
    if isinstance(value, bool):
        return value
    if isinstance(value, (int, float)):
        return bool(value)
    if isinstance(value, str):
        return value.strip().lower() in {"1", "true", "yes", "on"}
    return False


def parse_dt(value: str):
    text = (value or "").strip()
    if text.lower() in EMPTY_WORDS:
        return None
    normalised = text
    match = re.match(r"^(.*?)([+-]\d{2}):(\d{2})$", text)
    if match:
        normalised = match.group(1) + match.group(2) + match.group(3)
    for fmt in (
        "%Y-%m-%d %H:%M:%S %z",
        "%Y-%m-%d %H:%M %z",
        "%Y-%m-%dT%H:%M:%S%z",
        "%Y-%m-%d",
    ):
        try:
            return datetime.strptime(normalised, fmt)
        except ValueError:
            continue
    return None


def date_key(value: str) -> str:
    parsed = parse_dt(value)
    if not parsed:
        return ""
    return parsed.date().isoformat()


def week_start(value: str) -> str:
    parsed = parse_dt(value)
    if not parsed:
        return ""
    monday = parsed.date() - timedelta(days=parsed.date().weekday())
    return monday.isoformat()


def has_measurement(text: str) -> bool:
    return bool(MEASUREMENT.search(text or ""))


def read_csv(folder: Path, name: str, missing: list) -> list | None:
    path = folder / name
    if not path.exists():
        missing.append(name)
        return None
    with path.open(newline="", encoding="utf-8-sig") as handle:
        return list(csv.DictReader(handle))


def read_json(folder: Path, name: str, missing: list):
    path = folder / name
    if not path.exists():
        missing.append(name)
        return None
    return json.loads(path.read_text(encoding="utf-8"))


def brand_id(raw: str, config: dict) -> str:
    text = (raw or "").strip()
    if not text:
        return ""
    aliases = config.get("brand_aliases") or {}
    if text in aliases:
        return aliases[text]
    lowered = text.lower()
    if lowered in aliases:
        return aliases[lowered]
    for brand in config.get("brands") or []:
        if brand.get("id") == lowered or (brand.get("name") or "").lower() == lowered:
            return brand["id"]
    pages = config.get("page_brand") or {}
    if text in pages:
        return pages[text]
    return lowered


def clean_sources(sources: list) -> list | None:
    cleaned = []
    for source in sources:
        url = (source.get("url") or "").strip()
        collected = (source.get("collected_at") or "").strip()
        method = (source.get("method") or "").strip()
        if not url.startswith("http") or not collected or not method:
            return None
        cleaned.append(
            {
                "url": url,
                "collected_at": collected,
                "method": method,
                "label": (source.get("label") or "").strip(),
            }
        )
    return cleaned or None


def make_metric(display, sources: list) -> dict | None:
    text = "" if display is None else str(display)
    if text.strip().lower() in EMPTY_WORDS:
        return None
    cleaned = clean_sources(sources)
    if not cleaned:
        return None
    return {
        "display": text,
        "summable": bool(re.fullmatch(r"-?\d+", text.strip())),
        "sources": cleaned,
    }


def cell_metric(display, url, collected_at, method, label="") -> dict | None:
    return make_metric(
        display,
        [{"url": url, "collected_at": collected_at, "method": method, "label": label}],
    )


def as_int(value) -> int | None:
    text = ("" if value is None else str(value)).strip()
    if re.fullmatch(r"-?\d+", text):
        return int(text)
    return None


def image_rel(value: str) -> str:
    text = (value or "").strip().replace("\\", "/")
    if not text or text.lower() in EMPTY_WORDS:
        return ""
    if text.startswith("./"):
        text = text[2:]
    return text


def normalize_format(value: str) -> str:
    text = (value or "").strip().lower().replace(" ", "_")
    mapping = {
        "photo": "photo",
        "video": "video",
        "album": "album",
        "text": "text",
        "carousel": "carousel",
        "photo_carousel": "carousel",
        "reel": "video",
        "reels": "video",
        "animated_gif": "video",
        "gif": "video",
        "none": "",
        "unknown": "",
    }
    if text in mapping:
        return mapping[text]
    if text in {"photo", "video", "album", "text", "carousel"}:
        return text
    return ""


def split_tags(value: str) -> list:
    return [part.strip() for part in (value or "").split("|") if part.strip()]


def presenter_of(tags: list) -> str:
    for tag in tags:
        if tag.lower().startswith("presenter:"):
            return tag.split(":", 1)[1].strip()
    return ""


def split_list(value: str) -> list:
    if not value:
        return []
    parts = re.split(r"[|,]", value)
    return [part.strip() for part in parts if part.strip()]


def audit(node, path="$") -> None:
    if isinstance(node, dict):
        if {"display", "summable", "sources"} <= set(node):
            sources = node["sources"]
            if not sources:
                raise SystemExit(f"metric without sources at {path}")
            if str(node["display"]).strip().lower() in EMPTY_WORDS:
                raise SystemExit(f"empty metric at {path}")
            for source in sources:
                if not str(source.get("url", "")).startswith("http"):
                    raise SystemExit(f"metric source has no URL at {path}")
                if not source.get("collected_at") or not source.get("method"):
                    raise SystemExit(f"metric source missing date or method at {path}")
        for key, value in node.items():
            audit(value, f"{path}.{key}")
    elif isinstance(node, list):
        for index, value in enumerate(node):
            audit(value, f"{path}[{index}]")


def build_items(config, tables, warnings) -> list:
    items = []
    methods = config.get("dataset_methods") or {}

    for row in tables.get("fb_posts") or []:
        url = (row.get("post_url") or "").strip()
        collected = (row.get("collected_at") or "").strip()
        method = (row.get("method") or "").strip()
        if not url:
            warnings.append("fb post skipped: no post_url")
            continue
        tags = split_tags(row.get("tags") or "")
        metrics = {}
        for key, label in (
            ("reactions", "reactions"),
            ("comments", "comments shown on the post"),
            ("shares", "shares"),
        ):
            metric = cell_metric(row.get(key) or "", url, collected, method, label)
            if metric:
                metrics[key] = metric
        shown_views = (row.get("views_display") or "").strip()
        if shown_views and shown_views.lower() not in EMPTY_WORDS:
            view_metric = cell_metric(shown_views, url, collected, method, "views as shown, not converted")
            if view_metric:
                metrics["views_display"] = view_metric
        items.append(
            {
                "id": "fb:" + (row.get("post_id") or url),
                "kind": "post",
                "brand": brand_id(row.get("brand"), config),
                "channel": "facebook",
                "type": "brand",
                "official": True,
                "presenter": presenter_of(tags),
                "date": date_key(row.get("datetime")),
                "datetime": (row.get("datetime") or "").strip(),
                "week": week_start(row.get("datetime")),
                "title": (row.get("caption_first_200") or "").strip(),
                "url": url,
                "collected_at": collected,
                "method": method,
                "metrics": metrics,
                "tags": tags,
                "page": (row.get("page") or "").strip(),
                "window": (row.get("window") or "").strip(),
                "format": normalize_format(row.get("format") or row.get("type") or ""),
                "image": image_rel(row.get("image_file") or ""),
            }
        )

    for index, row in enumerate(tables.get("fb_comments") or []):
        post_url = (row.get("post_url") or "").strip()
        url = (row.get("comment_url") or "").strip() or (f"{post_url}#preview-{index}" if post_url else "")
        collected = (row.get("collected_at") or "").strip()
        method = (row.get("method") or "").strip()
        parent = next((item for item in items if item["url"] == post_url), None)
        page_author = (row.get("author_is_page") or "").strip().lower() in {"true", "yes", "1"}
        items.append(
            {
                "id": f"comment:{index}:{url}",
                "kind": "comment",
                "brand": brand_id(row.get("brand"), config),
                "channel": "facebook",
                "type": "brand" if page_author else "public",
                "presenter": "",
                "date": parent["date"] if parent else date_key(collected),
                "datetime": parent["datetime"] if parent else collected,
                "week": parent["week"] if parent else week_start(collected),
                "title": (row.get("comment_text") or "").strip(),
                "url": url,
                "collected_at": collected,
                "method": method,
                "metrics": {},
                "tags": [],
                "page": "",
                "window": (parent or {}).get("window") or "",
            }
        )

    ad_method = methods.get("meta_ads") or ""
    for row in tables.get("meta_ads") or []:
        url = (row.get("ad_library_url") or "").strip()
        collected = (row.get("collected_at") or "").strip()
        page = (row.get("page") or "").strip()
        items.append(
            {
                "id": "ad:" + (row.get("ad_id") or url),
                "kind": "ad",
                "brand": brand_id(page, config),
                "channel": "facebook",
                "type": "paid",
                "presenter": "",
                "date": date_key(row.get("start_date")),
                "datetime": (row.get("start_date") or "").strip(),
                "week": week_start(row.get("start_date")),
                "title": (row.get("text_snippet") or "").strip(),
                "url": url,
                "collected_at": collected,
                "method": ad_method,
                "metrics": {},
                "tags": [],
                "page": page,
            }
        )

    for row in tables.get("x_posts") or []:
        url = (row.get("post_url") or "").strip()
        collected = (row.get("collected_at") or "").strip()
        method = (row.get("method") or "").strip()
        metrics = {}
        for key in ("likes", "reposts", "replies", "quotes", "impressions", "author_followers"):
            metric = cell_metric(row.get(key) or "", url, collected, method, key)
            if metric:
                metrics[key] = metric
        post_type = (row.get("post_type") or "").strip().lower()
        brand = brand_id(row.get("brand"), config)
        items.append(
            {
                "id": "x:" + brand + ":" + (row.get("post_id") or url),
                "kind": "post",
                "brand": brand,
                "channel": "x",
                "type": "brand" if post_type == "brand" else "public",
                "presenter": "",
                "date": date_key(row.get("datetime")),
                "datetime": (row.get("datetime") or "").strip(),
                "week": week_start(row.get("datetime")),
                "title": (row.get("text") or "").strip(),
                "url": url,
                "collected_at": collected,
                "method": method,
                "metrics": metrics,
                "tags": [post_type] if post_type else [],
                "page": "",
                "window": (row.get("window") or "").strip(),
                "format": normalize_format(row.get("media_type") or ""),
                "image": image_rel(row.get("image_file") or ""),
                "official": post_type == "brand",
                "mention_rank": None,
            }
        )
        likes = as_int(row.get("likes"))
        reposts = as_int(row.get("reposts"))
        replies = as_int(row.get("replies"))
        quotes = as_int(row.get("quotes"))
        if None not in (likes, reposts, replies, quotes):
            items[-1]["mention_rank"] = likes + reposts + replies + quotes

    for row in tables.get("tiktok_posts") or []:
        url = (row.get("post_url") or "").strip()
        collected = (row.get("collected_at") or "").strip()
        method = (row.get("method") or "").strip()
        if not url:
            warnings.append("tiktok post skipped: no post_url")
            continue
        metrics = {}
        for key, label in (
            ("views", "views"),
            ("likes", "likes"),
            ("comments", "comments"),
            ("shares_reposts", "shares"),
            ("saves", "saves"),
        ):
            metric = cell_metric(row.get(key) or "", url, collected, method, label)
            if metric:
                stored = "shares" if key == "shares_reposts" else key
                metrics[stored] = metric
        when = (row.get("post_datetime_bkk") or "").strip()
        items.append(
            {
                "id": "tt:" + (row.get("post_id") or url),
                "kind": "post",
                "brand": brand_id(row.get("brand"), config),
                "channel": "tiktok",
                "type": "brand",
                "official": True,
                "presenter": "",
                "date": date_key(when),
                "datetime": when,
                "week": week_start(when),
                "title": (row.get("caption") or "").strip(),
                "url": url,
                "collected_at": collected,
                "method": method,
                "metrics": metrics,
                "tags": [],
                "page": (row.get("handle") or "").strip(),
                "window": (row.get("window") or "").strip(),
                "format": normalize_format(row.get("format") or ""),
                "image": image_rel(row.get("image_file") or ""),
            }
        )

    for spec in config.get("item_files") or []:
        channel = (spec.get("channel") or "").strip().lower()
        default_type = (spec.get("type") or "public").strip().lower()
        for index, row in enumerate(tables.get(spec.get("file") or "") or []):
            url = (row.get("item_url") or row.get("url") or "").strip()
            collected = (row.get("collected_at") or "").strip()
            method = (row.get("method") or "").strip()
            when = (row.get("datetime") or row.get("posted_at") or row.get("published_at") or collected).strip()
            title = (row.get("title") or row.get("topic_title") or "").strip()
            text = (row.get("text") or row.get("note") or "").strip()
            items.append(
                {
                    "id": f"{channel}:{index}:{url}",
                    "kind": "post",
                    "brand": brand_id(row.get("brand"), config),
                    "channel": channel,
                    "type": default_type,
                    "presenter": "",
                    "date": date_key(when),
                    "datetime": when,
                    "week": week_start(when),
                    "title": (text if channel == "pantip" and text else (title or text)),
                    "url": url,
                    "collected_at": collected,
                    "method": method,
                    "metrics": {},
                    "tags": [],
                    "page": (row.get("source") or row.get("source_name") or (title if channel == "pantip" else "") or "").strip(),
                }
            )
    return items


def apply_labels(items: list, labels: list | None, config: dict, warnings: list) -> bool:
    if not labels:
        return False
    known_types = {entry["id"] for entry in config.get("types") or []}
    by_url = {}
    for item in items:
        by_url.setdefault(item["url"], []).append(item)
    used = False
    for index, row in enumerate(labels):
        url = (row.get("item_url") or "").strip()
        labeled_at = (row.get("labeled_at") or "").strip()
        method = (row.get("method") or "").strip() or "human label recorded in labels.csv"
        if not url.startswith("http") or not labeled_at:
            warnings.append(f"label row {index + 1} skipped: needs item_url and labeled_at")
            continue
        raw_status = (row.get("checky_status") or "").strip().lower()
        status = raw_status if raw_status in {"agree", "disagree", "pending", "cant_open"} else "pending"
        presenter_only = (row.get("presenter_only") or "").strip().lower() in {"true", "1", "yes"}
        label_brand = brand_id(row.get("brand"), config)
        raw_channel = (row.get("channel") or "").strip().lower()
        channel = {"facebook_comment": "facebook"}.get(raw_channel, raw_channel)
        version = (row.get("label_version") or "").strip()
        if version and version not in method:
            method = method + " (" + version + ")"
        label_window = (row.get("window") or "").strip()
        label_date = date_key(row.get("item_date") or "")
        label = {
            "sentiment": (row.get("sentiment") or "").strip(),
            "topics": split_list(row.get("topics") or ""),
            "campaign": (row.get("campaign") or "").strip(),
            "evidence_quote": (row.get("evidence_quote") or "").strip(),
            "translation_en": (row.get("translation_en") or "").strip(),
            "label_version": (row.get("label_version") or "").strip(),
            "labeled_at": labeled_at,
            "checky_status": status,
            "checky_note": (row.get("checky_note") or "").strip(),
            "presenter_only": presenter_only,
            "window": label_window,
            "window_basis": (row.get("window_basis") or "").strip(),
            "method": method,
        }
        matches = [item for item in (by_url.get(url) or []) if item["brand"] == label_brand]
        if not matches:
            when = (row.get("item_date") or "").strip() or labeled_at
            item = {
                "id": f"label:{index}:{label_brand}:{url}",
                "kind": "post",
                "brand": label_brand,
                "channel": channel,
                "type": "public",
                "presenter": "",
                "date": date_key(when),
                "datetime": when,
                "week": week_start(when),
                "title": label["evidence_quote"],
                "url": url,
                "collected_at": labeled_at,
                "method": method,
                "metrics": {},
                "tags": [],
                "page": "",
                "window": label_window,
                "presenter_only": presenter_only,
                "label": label,
            }
            raw_type = (row.get("type") or "").strip().lower()
            if raw_type in known_types:
                item["type"] = raw_type
            items.append(item)
            by_url.setdefault(url, []).append(item)
            used = True
            continue
        raw_type = (row.get("type") or "").strip().lower()
        for item in matches:
            item["label"] = label
            if raw_type in known_types:
                item["type"] = raw_type
            item["presenter_only"] = presenter_only
            if item["type"] == "fan":
                item["presenter"] = item.get("presenter") or "fan"
            if label["evidence_quote"] and not item.get("title"):
                item["title"] = label["evidence_quote"]
            if label_date and not item.get("date"):
                item["date"] = label_date
                item["week"] = week_start(label_date)
            if label_window and not item.get("window"):
                item["window"] = label_window
            used = True
    return used


def mark_mention_keep(items: list) -> None:
    """X mentions stay out of the default feed. With public posts on, keep
    rows that have a local image or sit in the top 100 of their window by
    likes + reposts + replies + quotes. Missing parts are not treated as zero.
    """
    grouped: dict[str, list] = {}
    for item in items:
        if item.get("channel") != "x" or item.get("kind") != "post":
            item["mention_keep"] = bool(item.get("official"))
            continue
        item["mention_keep"] = bool(item.get("image")) or bool(item.get("official"))
        grouped.setdefault(item.get("window") or "", []).append(item)
    for rows in grouped.values():
        ranked = [row for row in rows if isinstance(row.get("mention_rank"), int)]
        ranked.sort(key=lambda row: (-row["mention_rank"], row.get("url") or ""))
        for row in ranked[:100]:
            row["mention_keep"] = True


def build_social_accounts(rows: list | None, config: dict) -> list:
    accounts = []
    for row in rows or []:
        brand = brand_id(row.get("brand"), config)
        platform = (row.get("platform") or "").strip().lower()
        account_url = (row.get("account_url") or "").strip()
        followers_url = (row.get("followers_source_url") or "").strip() or account_url
        followers_collected = (row.get("followers_collected") or "").strip()
        followers_method = (row.get("followers_method") or "").strip()
        counts_url = (row.get("counts_source_url") or "").strip() or account_url
        counts_collected = (row.get("counts_collected") or "").strip()
        counts_method = (row.get("counts_method") or "").strip()
        metrics = {}
        followers = (row.get("followers") or "").strip()
        if followers.lower() not in EMPTY_WORDS:
            metric = cell_metric(followers, followers_url, followers_collected, followers_method, "followers")
            if metric:
                metrics["followers"] = metric
        for key in ("posts_current", "posts_previous"):
            text = (row.get(key) or "").strip()
            if text.lower() in EMPTY_WORDS:
                continue
            metric = cell_metric(text, counts_url, counts_collected, counts_method, key)
            if metric:
                metrics[key] = metric
        last = (row.get("last_post_date") or "").strip()
        if last.lower() in EMPTY_WORDS:
            last = ""
        coverage = (row.get("previous_coverage") or "").strip()
        accounts.append(
            {
                "brand": brand,
                "channel": platform,
                "handle": (row.get("handle") or "").strip(),
                "account_url": account_url,
                "followers_url": followers_url,
                "counts_url": counts_url,
                "collected_at": counts_collected or followers_collected,
                "method": counts_method or followers_method,
                "followers_collected": followers_collected,
                "followers_method": followers_method,
                "counts_collected": counts_collected,
                "counts_method": counts_method,
                "last_post_date": last,
                "previous_coverage": coverage,
                "partial_previous": "partial" in coverage.lower(),
                "note": (row.get("note") or "").strip(),
                "metrics": metrics,
            }
        )
    return accounts


def build_accounts(rows: list | None, config: dict) -> list:
    accounts = []
    for row in rows or []:
        url = (row.get("profile_url") or "").strip()
        collected = (row.get("collected_at") or "").strip()
        method = (row.get("method") or "").strip()
        metrics = {}
        if url.startswith("http") and collected and method:
            for key in ("followers", "following", "tweet_count", "nov_2026_brand_posts"):
                metric = cell_metric(row.get(key) or "", url, collected, method, key)
                if metric:
                    metrics[key] = metric
        last = (row.get("last_post_at") or "").strip()
        if last.lower() in EMPTY_WORDS:
            last = ""
        accounts.append(
            {
                "brand": brand_id(row.get("brand"), config),
                "channel": "x",
                "handle": (row.get("handle") or "").strip(),
                "profile_url": url,
                "name": (row.get("name") or "").strip(),
                "role": (row.get("account_role") or "").strip(),
                "collected_at": collected,
                "method": method,
                "last_post_at": last,
                "metrics": metrics,
            }
        )
    return accounts


def build_ad_counts(rows: list | None, config: dict) -> list:
    method = (config.get("dataset_methods") or {}).get("meta_ads_counts") or ""
    counts = []
    for row in rows or []:
        url = (row.get("source_url") or "").strip()
        collected = (row.get("collected_at") or "").strip()
        page = (row.get("page") or "").strip()
        metrics = {}
        for key in ("official_count", "listed_ad_ids"):
            metric = cell_metric(row.get(key) or "", url, collected, method, f"{page} {key}")
            if metric:
                metrics[key] = metric
        complete_raw = (row.get("count_complete") or "").strip().lower()
        counts.append(
            {
                "brand": brand_id(page, config),
                "channel": "facebook",
                "page": page,
                "page_id": (row.get("page_id") or "").strip(),
                "source_url": url,
                "collected_at": collected,
                "method": method,
                "count_complete": complete_raw in {"true", "yes", "1"},
                "has_next_page": (row.get("has_next_page") or "").strip().lower() in {"true", "yes", "1"},
                "note": (row.get("note") or "").strip(),
                "metrics": metrics,
            }
        )
    return counts


def split_urls(value: str) -> list:
    return [part for part in re.split(r"[\s|,]+", value or "") if part.startswith("http")]


def build_activities(rows: list | None, warnings: list) -> list | None:
    if rows is None:
        return None
    activities = []
    fields = (
        ("fb_metrics_as_shown", "as shown on the posts"),
        ("active_meta_ads_matching", "matching active ads"),
        ("labeled_items", "labeled items"),
        ("metrics", "as recorded"),
    )
    for index, row in enumerate(rows):
        collected = (row.get("collected_at") or "").strip()
        method = (row.get("method") or "").strip()
        sources = [
            {"url": url, "collected_at": collected, "method": method, "label": "activity evidence"}
            for url in split_urls(row.get("evidence_urls") or "")
        ]
        cleaned = clean_sources(sources) or []
        metrics = {}
        for key, label in fields:
            text = (row.get(key) or "").strip()
            if not text or text.lower() in EMPTY_WORDS:
                continue
            metric = make_metric(text, cleaned)
            if metric is None:
                warnings.append(f"activity row {index + 1}: {key} dropped (no source)")
                continue
            metric["sources"] = [
                {**source, "label": label} for source in metric["sources"]
            ]
            metrics[key] = metric
        title = (row.get("title") or "").strip()
        hidden_title = ""
        if has_measurement(title) and not cleaned:
            hidden_title = title
            title = ""
        channel = (row.get("channel") or "").strip().lower()
        activities.append(
            {
                "brand": (row.get("brand") or "").strip().lower(),
                "date": date_key(row.get("date")),
                "datetime": (row.get("date") or "").strip(),
                "type": (row.get("type") or "").strip(),
                "title": title,
                "channel": channel,
                "channels": [part for part in re.split(r"[|,]", channel) if part],
                "note": (row.get("note") or "").strip(),
                "metrics": metrics,
                "sources": cleaned,
                "hidden_title": hidden_title,
                "raw_fields": {
                    key: (row.get(key) or "").strip()
                    for key, _label in fields
                    if (row.get(key) or "").strip() and (row.get(key) or "").strip().lower() not in EMPTY_WORDS
                },
            }
        )
    return activities


def attach_activity_sources(activities: list | None, items: list) -> None:
    """If a move has no URL of its own, use same-day items for that brand."""
    for activity in activities or []:
        if activity["sources"] or not activity["date"]:
            continue
        matches = [
            item for item in items
            if item["brand"] == activity["brand"] and item["date"] == activity["date"] and str(item.get("url") or "").startswith("http")
            and item.get("collected_at") and item.get("method")
        ]
        if not matches:
            continue
        activity["sources"] = [
            {
                "url": item["url"],
                "collected_at": item["collected_at"],
                "method": item["method"],
                "label": (item.get("title") or "")[:90],
            }
            for item in matches
        ]


def finish_activities(activities: list | None) -> None:
    labels = {
        "fb_metrics_as_shown": "as shown on the posts",
        "active_meta_ads_matching": "matching active ads",
        "labeled_items": "labeled items",
        "metrics": "as recorded",
    }
    for activity in activities or []:
        raw = activity.pop("raw_fields", {})
        hidden_title = activity.pop("hidden_title", "")
        if activity["sources"]:
            for key, text in raw.items():
                if key in activity["metrics"]:
                    continue
                metric = make_metric(text, activity["sources"])
                if metric:
                    activity["metrics"][key] = metric
            if hidden_title and not activity["title"]:
                activity["title"] = hidden_title


def apply_checky(items: list, rows: list | None, config: dict) -> None:
    """Attach Checky's independent verdict. Badges stay on labels.csv checky_status."""
    found = {}
    if rows:
        for row in rows:
            url = (row.get("item_url") or "").strip()
            brand = brand_id(row.get("brand"), config)
            if url:
                found[(url, brand)] = row
    for item in items:
        label = item.get("label")
        if not label:
            continue
        row = found.get((item.get("url"), item.get("brand")))
        note = (label.get("checky_note") or "").lower()
        if row:
            label["checky_verdict"] = (row.get("verdict") or "").strip().lower()
            label["checky_checked_at"] = (row.get("checked_at") or "").strip()
            label["field_disagreed"] = (row.get("field_disagreed") or "").strip()
            label["your_label"] = (row.get("your_label") or "").strip()
            label["checky_batch"] = (row.get("batch") or "").strip()
            label["ci_resolution"] = (row.get("ci_resolution") or "").strip()
            label["checky_file_note"] = (row.get("note") or "").strip()
        elif "batch-2" in note or "batch 2" in note:
            label["checky_batch"] = "2"
            label["ci_resolution"] = "added per Checky batch-2 note"
        else:
            label["checky_batch"] = ""
            label["ci_resolution"] = ""


def build_hold_snapshots(evidence, config: dict) -> list:
    if not evidence:
        return []
    collected = str(evidence.get("collected_date") or "2026-11-30")
    ig_method = (
        "Access test. Public Instagram profile fetch. "
        "Followers and the post total are the saved profile fields. "
        "Where the page text and the page data disagree, both are kept. Post text was not collected."
    )
    tt_method = (
        "Access test. Official TikTok embed. "
        "The follower figure is followerCount. The official video total was blocked, so no post total is shown."
    )
    snapshots = []
    instagram = (evidence.get("instagram") or {}).get("followers_and_post_totals") or {}
    for raw_brand, entry in instagram.items():
        url = (entry.get("source") or "").strip()
        if not url.startswith("http"):
            continue
        metrics = {}
        shown = entry.get("followers_og", entry.get("followers"))
        other = entry.get("follower_count_json")
        if shown is not None:
            metric = cell_metric(str(shown), url, collected, ig_method, "followers as shown")
            if metric:
                metrics["followers"] = metric
        if other is not None and str(other) != str(shown):
            metric = cell_metric(str(other), url, collected, ig_method, "followers in the page data")
            if metric:
                metrics["followers_json"] = metric
        if entry.get("posts") is not None:
            metric = cell_metric(str(entry["posts"]), url, collected, ig_method, "posts on the profile")
            if metric:
                metrics["posts"] = metric
        snapshots.append(
            {
                "brand": brand_id(raw_brand, config),
                "channel": "instagram",
                "hold": "followers_only",
                "collected_at": collected,
                "method": ig_method,
                "source_url": url,
                "metrics": metrics,
            }
        )
    tiktok = (evidence.get("tiktok") or {}).get("official_embed_proof") or {}
    for raw_brand, entry in tiktok.items():
        url = (entry.get("url") or "").strip()
        if not url.startswith("http") or entry.get("followerCount") is None:
            continue
        metric = cell_metric(str(entry["followerCount"]), url, collected, tt_method, "followers")
        snapshots.append(
            {
                "brand": brand_id(raw_brand, config),
                "channel": "tiktok",
                "hold": "followers_only",
                "collected_at": collected,
                "method": tt_method,
                "source_url": url,
                "metrics": {"followers": metric} if metric else {},
            }
        )
    return snapshots


def build_prices(rows: list | None, config: dict, warnings: list) -> list | None:
    if rows is None:
        return None
    prices = []
    for index, row in enumerate(rows):
        url = (row.get("source_url") or "").strip()
        collected = (row.get("collected_at") or "").strip()
        method = (row.get("method") or "").strip()
        metric = cell_metric(row.get("price_display") or "", url, collected, method, "price")
        if (row.get("price_display") or "").strip() and metric is None:
            warnings.append(f"price row {index + 1} dropped: price has no source")
            continue
        prices.append(
            {
                "brand": brand_id(row.get("brand"), config),
                "product": (row.get("product") or "").strip(),
                "category": (row.get("category") or "").strip(),
                "channel": (row.get("channel") or "").strip().lower(),
                "date": date_key(row.get("date")),
                "note": (row.get("note") or "").strip(),
                "metric": metric,
            }
        )
    return prices


def build_coverage(rows: list | None, config: dict) -> list | None:
    if rows is None:
        return None
    allowed = {"complete", "partial", "no_data", "on_hold", "parked"}
    coverage = []
    for row in rows:
        status = (row.get("status") or "").strip().lower().replace(" ", "_")
        if status == "nodata":
            status = "no_data"
        if status not in allowed:
            status = "no_data"
        coverage.append(
            {
                "brand": brand_id(row.get("brand"), config),
                "channel": (row.get("channel") or "").strip().lower(),
                "status": status,
                "reason_en": (row.get("reason_en") or "").strip(),
                "reason_th": (row.get("reason_th") or "").strip(),
                "evidence_url": (row.get("evidence_url") or "").strip(),
                "collected_at": (row.get("collected_at") or "").strip(),
                "method": (row.get("method") or "").strip(),
            }
        )
    return coverage


def count_metric(rows: list, use_label: bool = False) -> dict | None:
    if not rows:
        return None
    sources = []
    for row in rows:
        label_row = row.get("label") or {}
        if use_label and label_row:
            url = (row.get("url") or "").strip()
            collected = (label_row.get("labeled_at") or "").strip()
            method = (label_row.get("method") or "").strip()
            label = (label_row.get("evidence_quote") or row.get("title") or "")[:90]
        else:
            url = (row.get("url") or "").strip()
            collected = (row.get("collected_at") or "").strip()
            method = (row.get("method") or "").strip()
            label = (row.get("title") or "")[:90]
        if not url.startswith("http") or not collected or not method:
            return None
        sources.append(
            {"url": url, "collected_at": collected, "method": method, "label": label}
        )
    return make_metric(str(len(rows)), sources)


def matching_items(items: list, query: dict) -> list:
    kind = query.get("kind", "post")
    matched = []
    for item in items:
        if kind == "labeled":
            if not item.get("label"):
                continue
        elif item.get("kind") != kind:
            continue
        if query.get("brand") and item.get("brand") != query["brand"]:
            continue
        if query.get("channel") and item.get("channel") != query["channel"]:
            continue
        if query.get("type") and item.get("type") != query["type"]:
            continue
        label = item.get("label") or {}
        if query.get("sentiment") and label.get("sentiment") != query["sentiment"]:
            continue
        if query.get("campaign") and label.get("campaign") != query["campaign"]:
            continue
        if query.get("topic") and query["topic"] not in (label.get("topics") or []):
            continue
        if query.get("date_from") and (not item.get("date") or item["date"] < query["date_from"]):
            continue
        if query.get("date_to") and (not item.get("date") or item["date"] > query["date_to"]):
            continue
        matched.append(item)
    return matched


def resolve_figures(summary, items, accounts, ad_counts, activities, warnings):
    if not summary:
        return None
    moves = []
    for move in summary.get("moves") or []:
        figures = []
        for spec in move.get("figures") or []:
            metric = None
            if "count" in spec:
                query = spec["count"]
                matched = matching_items(items, query)
                metric = count_metric(matched, use_label=query.get("kind") == "labeled")
            elif "activity_field" in spec:
                query = spec["activity_field"]
                row = next(
                    (
                        entry for entry in (activities or [])
                        if query.get("title_contains", "") in (entry.get("title") or "")
                        and (not query.get("brand") or entry.get("brand") == query["brand"])
                    ),
                    None,
                )
                metric = (row or {}).get("metrics", {}).get(query.get("field"))
            elif "pick" in spec:
                query = spec["pick"]
                item = next((entry for entry in items if entry["url"] == query.get("url")), None)
                metric = (item or {}).get("metrics", {}).get(query.get("metric"))
            elif "ad_field" in spec:
                query = spec["ad_field"]
                row = next((entry for entry in ad_counts if entry["page"] == query.get("page")), None)
                metric = (row or {}).get("metrics", {}).get(query.get("field"))
            elif "account_field" in spec:
                query = spec["account_field"]
                handle = (query.get("handle") or "").lower()
                row = next(
                    (entry for entry in accounts if entry["handle"].lower() == handle),
                    None,
                )
                metric = (row or {}).get("metrics", {}).get(query.get("field"))
            if not metric:
                raise SystemExit(
                    "summary figure did not resolve: "
                    + (spec.get("label_en") or move.get("id") or "figure")
                )
            figures.append(
                {
                    "label_en": spec.get("label_en") or "",
                    "label_th": spec.get("label_th") or "",
                    "brands": spec.get("brands") or [],
                    "metric": metric,
                }
            )
        evidence = []
        for url in move.get("evidence_urls") or []:
            item = next((entry for entry in items if entry["url"] == url), None)
            account = next((entry for entry in accounts if entry["profile_url"] == url), None)
            ad = next((entry for entry in ad_counts if entry["source_url"] == url), None)
            source_row = item or account or ad
            if not source_row:
                warnings.append(f"summary evidence URL not in the files: {url}")
                continue
            evidence.append(
                {
                    "url": url,
                    "collected_at": source_row.get("collected_at") or "",
                    "method": source_row.get("method") or "",
                    "label": (source_row.get("title") or source_row.get("name") or source_row.get("page") or "")[:120],
                }
            )
        moves.append(
            {
                "id": move.get("id"),
                "date": move.get("date") or "",
                "brands": move.get("brands") or [],
                "channels": move.get("channels") or [],
                "title_en": move.get("title_en") or "",
                "title_th": move.get("title_th") or "",
                "so_what_en": move.get("so_what_en") or "",
                "so_what_th": move.get("so_what_th") or "",
                "then_what_en": move.get("then_what_en") or "",
                "then_what_th": move.get("then_what_th") or "",
                "figures": figures,
                "evidence": evidence,
            }
        )
    window = summary.get("window") or {}
    return {"window": window, "moves": moves}


TRACKED_SOURCES = [
    "fb_posts.csv",
    "fb_comments.csv",
    "meta_ads.csv",
    "meta_ads_counts.csv",
    "x_posts.csv",
    "x_accounts.csv",
    "labels.csv",
    "activities.csv",
    "pantip.csv",
    "news.csv",
    "tiktok_posts.csv",
    "accounts.csv",
    "coverage.csv",
    "coverage_previous.csv",
    "checky_results.csv",
    "checky_results_all.csv",
    "alerts.json",
    "recommendations.json",
    "history.json",
]


def source_row_count(folder: Path, name: str) -> int:
    path = folder / name
    if not path.exists():
        return 0
    if name.endswith(".csv"):
        with path.open(newline="", encoding="utf-8-sig") as handle:
            return sum(1 for _ in csv.DictReader(handle))
    data = json.loads(path.read_text(encoding="utf-8"))
    if isinstance(data, list):
        return len(data)
    if isinstance(data, dict):
        for key in ("alerts", "recommendations", "moves", "snapshots"):
            value = data.get(key)
            if isinstance(value, list):
                return len(value)
        return 1 if data else 0
    return 0


def refuse_empty_refresh(out_path: Path, counts: dict, present: dict) -> None:
    """Keep the previous published file when a refresh file comes back empty.

    A source file that exists, had rows last time, and now has 0 rows stops
    the build. A file that is absent stays the existing no-data path, so a
    section can still be removed on purpose. The previous data file is left
    as it was.
    """
    if not out_path.exists():
        return
    try:
        previous = json.loads(out_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return
    prior = (previous.get("meta") or {}).get("source_rows") or {}
    if not isinstance(prior, dict) or not prior:
        return
    problems = []
    for name, count in counts.items():
        if not present.get(name):
            continue
        old = prior.get(name)
        if isinstance(old, int) and old > 0 and count == 0:
            problems.append(f"  {name}: previous build had {old} rows, this refresh has 0")
    if problems:
        raise SystemExit(
            "REFUSING TO PUBLISH. A source that had rows in the previous build is now empty.\n"
            "Nothing was estimated and the previous data file was not overwritten.\n"
            + "\n".join(problems)
        )


def compile_data(data_dir: Path, out_path: Path) -> dict:
    config = json.loads((data_dir / "config.json").read_text(encoding="utf-8"))
    missing: list[str] = []
    warnings: list[str] = []
    tables = {
        "fb_posts": read_csv(data_dir, "fb_posts.csv", missing),
        "fb_comments": read_csv(data_dir, "fb_comments.csv", missing),
        "meta_ads": read_csv(data_dir, "meta_ads.csv", missing),
        "meta_ads_counts": read_csv(data_dir, "meta_ads_counts.csv", missing),
        "x_posts": read_csv(data_dir, "x_posts.csv", missing),
        "x_accounts": read_csv(data_dir, "x_accounts.csv", missing),
        "tiktok_posts": read_csv(data_dir, "tiktok_posts.csv", missing),
        "accounts": read_csv(data_dir, "accounts.csv", missing),
        "coverage_previous": read_csv(data_dir, "coverage_previous.csv", missing),
        }
    for spec in config.get("item_files") or []:
        filename = spec.get("file") or ""
        if filename:
            tables[filename] = read_csv(data_dir, filename, missing)
    labels = read_csv(data_dir, "labels.csv", missing)
    checky_legacy = read_csv(data_dir, "checky_results.csv", missing)
    checky_all = read_csv(data_dir, "checky_results_all.csv", missing)
    checky = checky_all if checky_all is not None else checky_legacy
    activities = build_activities(read_csv(data_dir, "activities.csv", missing), warnings)
    prices = build_prices(read_csv(data_dir, "prices.csv", missing), config, warnings)
    coverage = build_coverage(read_csv(data_dir, "coverage.csv", missing), config)
    summary_raw = read_json(data_dir, "summary.json", missing)
    evidence = read_json(data_dir, "evidence.json", missing)
    alerts = read_json(data_dir, "alerts.json", missing)
    recommendations = read_json(data_dir, "recommendations.json", missing)
    # history.json is appended by a refresh. This build only copies it. It does not invent months.
    history = read_json(data_dir, "history.json", missing)

    items = build_items(config, tables, warnings)
    labels_on = apply_labels(items, labels, config, warnings)
    apply_checky(items, checky, config)
    mark_mention_keep(items)
    docs_media = ROOT / "docs"
    for item in items:
        image = item.get("image") or ""
        if image and not (docs_media / image).is_file():
            warnings.append(f"image missing under docs/: {image}")
            item["image"] = ""
    accounts = build_accounts(tables.get("x_accounts"), config)
    social_accounts = build_social_accounts(tables.get("accounts"), config)
    coverage_previous = []
    for row in tables.get("coverage_previous") or []:
        coverage_previous.append(
            {
                "brand": brand_id(row.get("brand"), config) if (row.get("brand") or "").strip().lower() != "all" else "all",
                "channel": (row.get("platform") or "").strip().lower(),
                "handle": (row.get("handle") or "").strip(),
                "window": (row.get("window") or "").strip(),
                "status": (row.get("status") or "").strip().lower(),
                "note": (row.get("note") or "").strip(),
                "source_url": (row.get("source_url") or "").strip(),
                "collected_at": (row.get("collected") or row.get("collected_at") or "").strip(),
            }
        )
    ad_counts = build_ad_counts(tables.get("meta_ads_counts"), config)
    hold_snapshots = build_hold_snapshots(evidence, config)

    for activity in activities or []:
        activity["brand"] = brand_id(activity["brand"], config)
    attach_activity_sources(activities, items)
    finish_activities(activities)
    summary = resolve_figures(summary_raw, items, accounts, ad_counts, activities, warnings)

    items.sort(key=lambda item: (item.get("date") or "", item.get("url") or ""), reverse=True)
    source_rows = {}
    source_present = {}
    for name in TRACKED_SOURCES:
        source_present[name] = (data_dir / name).exists()
        source_rows[name] = source_row_count(data_dir, name)
    refuse_empty_refresh(out_path, source_rows, source_present)
    checky_checked = ""
    for item in items:
        label = item.get("label") or {}
        stamp = label.get("checky_checked_at") or ""
        if stamp > checky_checked:
            checky_checked = stamp

    payload = {
        "meta": {
            "project": config.get("project") or "",
            "timezone": config.get("timezone") or "",
            "collected_date": config.get("collected_date") or "",
            "pilot_mode": as_bool(config.get("pilot_mode")),
            "feedback_url": ((config.get("feedback") or {}).get("url") or "").strip(),
            "defaults": config.get("defaults") or {},
            "windows": {
                "current": {"start": "2026-10-31", "end": "2026-11-30", "label_en": "31 Oct–30 Nov 2026", "label_th": "31 ต.ค.–30 พ.ย. 2026"},
                "previous": {"start": "2026-10-01", "end": "2026-10-30", "label_en": "1–30 Oct 2026", "label_th": "1–30 ต.ค. 2026"},
            },
            "checky_file": "checky_results_all.csv" if checky_all is not None else "checky_results.csv",
            "checky_url": "https://github.com/noppasit-nit/Malee-s-CI/blob/main/data/checky_results_all.csv",
            "checky_checked_at": checky_checked or "2026-11-30T16:43:27+07:00",
            "missing_files": missing,
            "warnings": warnings,
            "source_rows": source_rows,
        },
        "brands": config.get("brands") or [],
        "channels": [
            {
                "id": key,
                "status": value.get("status") or "parked",
                "label_en": value.get("label_en") or key,
                "label_th": value.get("label_th") or key,
                "note": value.get("note") or "",
                "urls": value.get("urls") or {},
            }
            for key, value in (config.get("channels") or {}).items()
        ],
        "types": config.get("types") or [],
        "topics": config.get("topics") or [],
        "products": config.get("products") or [],
        "role_labels": config.get("role_labels") or {},
        "items": items,
        "accounts": accounts,
        "social_accounts": social_accounts,
        "ad_counts": ad_counts,
        "hold_snapshots": hold_snapshots,
        "summary": summary,
        "activities": activities,
        "prices": prices,
        "coverage": coverage,
        "coverage_previous": coverage_previous,
        "alerts": alerts,
        "recommendations": recommendations,
        "history": history,
        "sections": {
            "summary": bool(summary and summary.get("moves")),
            "activities": bool(activities),
            "prices": bool(prices),
            "sentiment": labels_on,
            "coverage": bool(coverage),
            "posts": any(item["kind"] == "post" for item in items),
            "hold": bool(hold_snapshots),
        },
    }
    audit(payload)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {out_path}")
    print(f"items {len(items)} accounts {len(accounts)} social {len(social_accounts)} ad_counts {len(ad_counts)}")
    print(f"missing {', '.join(missing) if missing else '(none)'}")
    for warning in warnings:
        print(f"warning: {warning}")
    return payload


def main() -> None:
    parser = argparse.ArgumentParser(description="Compile Malee's CI evidence into docs/data.json")
    parser.add_argument("--data", default=str(ROOT / "data"))
    parser.add_argument("--out", default=str(ROOT / "docs" / "data.json"))
    args = parser.parse_args()
    compile_data(Path(args.data), Path(args.out))


if __name__ == "__main__":
    try:
        main()
    except BrokenPipeError:
        sys.exit(0)
