#!/usr/bin/env python3
"""Checks for Malee's CI.

Confirms source links on every rendered number, Thai and English,
a missing data file, pilot_mode off, and no horizontal overflow at 390px.
Also writes the review screenshots.
"""

from __future__ import annotations

import json
import re
import shutil
import urllib.parse
import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
DATA = ROOT / "data"
ART = Path("/opt/cursor/artifacts")
PORT = 8765
BASE = f"http://127.0.0.1:{PORT}"
CHROME = "/usr/local/bin/google-chrome"

SCAN = r"""
() => {
  const re = /(?<![A-Za-z0-9])\d+(?![A-Za-z0-9-])/;
  const bad = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const text = node.textContent || "";
    if (!re.test(text)) continue;
    const el = node.parentElement;
    if (!el) continue;
    if (el.closest("script, style, noscript")) continue;
    if (el.closest(".ev, .when, .literal, .caveat, .formula, #pop, .src-pop, input, textarea, select, option")) continue;
    if (el.closest("[hidden]")) continue;
    bad.push(text.trim().slice(0, 160));
  }
  const problems = [];
  document.querySelectorAll(".ev").forEach((el) => {
    let sources;
    try { sources = JSON.parse(decodeURIComponent(el.dataset.evidence || "")); }
    catch (error) { problems.push("parse"); return; }
    if (!sources || !sources.length) { problems.push("empty"); return; }
    sources.forEach((source) => {
      if (!source.url || !String(source.url).startsWith("http")) problems.push("url");
      if (!source.collected_at) problems.push("date");
      if (!source.method) problems.push("method");
    });
  });
  return {
    bad,
    problems,
    metrics: document.querySelectorAll(".metric").length,
    pilot: document.querySelectorAll(".pilot, [data-pilot], .feedback").length,
    literals: [...document.querySelectorAll(".literal")].map((el) => el.textContent.trim()),
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    ready: document.body.dataset.ready || "",
    lang: document.documentElement.lang,
    pilotFlag: document.body.dataset.pilotFlag || "",
    summary: (document.querySelector("#summary") || document.body).innerText.slice(0, 400),
    timeline: (document.querySelector("#timeline") || {textContent: ""}).textContent.slice(0, 240),
    sentiment: (document.querySelector("#sentiment") || {innerText: ""}).innerText.slice(0, 500),
    coverage: (document.querySelector("#coverage") || {innerText: ""}).innerText.slice(0, 400),
    prices: (document.querySelector("#prices") || {textContent: ""}).textContent.slice(0, 400)
  };
}
"""


def js_round(value: float) -> int:
    import math
    return math.floor(value + 0.5) if value >= 0 else math.ceil(value - 0.5)


def window_scores(payload: dict) -> dict:
    """Same sentiment formula as the page, for the two labelled windows only."""
    from datetime import date
    as_of = date(2026, 11, 30)
    weights = {"new": 1, "recent": 0.75, "year": 0.4, "old": 0.1, "unk": 0.1}

    def age_of(iso: str):
        if not iso or len(iso) < 10:
            return None
        year, month, day = [int(part) for part in iso[:10].split("-")]
        return (as_of - date(year, month, day)).days

    def bucket(age):
        if age is None or age < 0:
            return "unk"
        if age <= 7:
            return "new"
        if age <= 30:
            return "recent"
        if age <= 365:
            return "year"
        return "old"

    def value_of(item):
        label = item.get("label") or {}
        sentiment = label.get("sentiment")
        topics = label.get("topics") or []
        if sentiment == "positive":
            return 1, 1
        if sentiment == "negative":
            return (-2, 2) if "quality complaint" in topics else (-1, 1)
        if sentiment in ("neutral", "mixed"):
            return 0, 1
        return None

    def score(rows):
        num = den = 0
        used = 0
        for item in rows:
            value = value_of(item)
            if not value:
                continue
            weight = weights[bucket(age_of(item.get("date") or ""))]
            num += weight * value[0]
            den += weight * value[1]
            used += 1
        if not den:
            return None, 0
        return js_round(50 + 50 * num / den), used

    labelled = [item for item in payload["items"] if item.get("label")]
    out = {}
    for window in ("previous", "current"):
        out[window] = {}
        for brand in payload["brands"]:
            rows = [
                item for item in labelled
                if ((item.get("label") or {}).get("window") or item.get("window")) == window
                and item.get("brand") == brand["id"]
            ]
            without = [
                item for item in rows
                if item.get("type") != "fan" and not item.get("presenter")
                and not item.get("presenter_only") and not (item.get("label") or {}).get("presenter_only")
            ]
            out[window][brand["id"]] = {
                "with_presenter": score(rows),
                "without_presenter": score(without),
            }
    return out


def fail(message: str) -> None:
    print("FAIL:", message)
    raise SystemExit(1)


def compile_site() -> None:
    subprocess.run([sys.executable, str(ROOT / "scripts" / "compile.py")], cwd=ROOT, check=True)


def start_server() -> subprocess.Popen:
    return subprocess.Popen(
        [sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1"],
        cwd=DOCS,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def open_page(browser, path: str, lang: str, width: int, height: int):
    context = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=1)
    page = context.new_page()
    page.goto(f"{BASE}/{path}?lang={lang}", wait_until="networkidle")
    page.wait_for_function("() => document.body.dataset.ready === '1'")
    page.evaluate("() => document.fonts ? document.fonts.ready : Promise.resolve()")
    return context, page


def _shift_month(ym: str, delta: int) -> str:
    year, month = int(ym[:4]), int(ym[5:7])
    month += delta
    while month < 1:
        month += 12
        year -= 1
    while month > 12:
        month -= 12
        year += 1
    return f"{year:04d}-{month:02d}"


def _month_end(ym: str) -> str:
    import calendar
    year, month = int(ym[:4]), int(ym[5:7])
    return f"{ym}-{calendar.monthrange(year, month)[1]:02d}"


def _focus_month(payload: dict) -> str:
    return str(((payload.get("meta") or {}).get("windows") or {}).get("current", {}).get("end") or "2026-11-30")[:7]


def month_model(payload: dict) -> tuple[dict, list]:
    """Mirror the page's month status rules. Counts come from the compiled file rows."""
    import re
    items = [
        item for item in payload["items"]
        if item.get("kind") == "post" and item.get("date") and not str(item.get("id") or "").startswith("label:")
    ]
    accounts = payload.get("social_accounts") or []
    coverage = {(row.get("brand"), row.get("channel")): row for row in payload.get("coverage") or []}
    focus = _focus_month(payload)

    def posts(channel, brand=None, ym=None, official=None):
        rows = []
        for item in items:
            if item.get("channel") != channel:
                continue
            if brand and item.get("brand") != brand:
                continue
            if ym and str(item.get("date"))[:7] != ym:
                continue
            if channel == "x" and official is not None:
                is_official = item.get("official") is True
                if official != is_official:
                    continue
            rows.append(item)
        return rows

    def reach(text: str) -> tuple[str, str]:
        feed_back = re.search(r"feed back to (\d{4}-\d{2}-\d{2})", text or "")
        only_to = re.search(r"reaches back only to (\d{4}-\d{2}-\d{2})", text or "")
        reels = re.search(r"reels(?: tab)? back to (\d{4}-\d{2}-\d{2})", text or "")
        feed = (only_to or feed_back).group(1) if (only_to or feed_back) else ""
        return feed, (reels.group(1) if reels else "")

    def page_status(account: dict, ym: str) -> str:
        feed, reels = reach(account.get("previous_coverage") or "")
        start, end = ym + "-01", _month_end(ym)
        if feed and feed <= start:
            return "complete"
        if feed and feed <= end:
            return "partial"
        if reels and reels <= end:
            return "partial"
        return "nodata"

    def combine(statuses: list[str]) -> str:
        if not statuses:
            return "nodata"
        if "partial" in statuses:
            return "partial"
        if all(status == "complete" for status in statuses):
            return "complete"
        if "complete" in statuses:
            return "partial"
        return "nodata"

    def own_status(channel: str, brand: str, ym: str) -> str:
        owned = [row for row in accounts if row.get("brand") == brand and row.get("channel") == channel]
        if channel == "facebook":
            return combine([page_status(row, ym) for row in owned])
        if channel == "tiktok":
            dated = sorted(item["date"] for item in posts("tiktok", brand))
            oldest = dated[0][:7] if dated else ""
            note = " ".join([(owned[0].get("previous_coverage") if owned else "") or "", (owned[0].get("note") if owned else "") or ""])
            if ym > focus:
                return "nodata"
            if not oldest:
                cov = (owned[0].get("previous_coverage") if owned else "") or ""
                if ym in ("2026-10", focus) and cov.lower().startswith("complete"):
                    return "complete"
                return "nodata"
            if ym < oldest:
                if ym == "2026-10" and re.search(r"no posts exist in oct", note, re.I):
                    return "complete"
                return "nodata"
            if ym == oldest and len(dated) >= 40:
                return "partial"
            return "complete"
        if channel == "x":
            account = owned[0] if owned else {}
            url = account.get("counts_url") or account.get("account_url") or ""
            if not url.startswith("http") or re.search(r"no official", account.get("note") or "", re.I):
                return "nodata"
            if ym in ("2026-10", focus):
                return "complete"
            return "nodata"
        return "nodata"

    def public_status(channel: str, brand: str, ym: str) -> str:
        if channel == "x":
            row = coverage.get((brand, "x")) or {}
            if row.get("status") != "complete":
                return "nodata"
            if ym in ("2026-10", focus):
                return "complete"
            return "nodata"
        if not posts(channel, ym=ym):
            return "nodata"
        row = coverage.get((brand, channel)) or {}
        if row.get("status") == "partial":
            return "partial"
        if row.get("status") == "complete":
            return "complete"
        return "nodata"

    cells = {}
    for table, channels in (("own", ("facebook", "tiktok", "x", "instagram")), ("public", ("x", "pantip", "news"))):
        for channel in channels:
            for brand in [row["id"] for row in payload["brands"]]:
                for ym in [_shift_month(focus, -i) for i in range(6)]:
                    status = own_status(channel, brand, ym) if table == "own" else public_status(channel, brand, ym)
                    if status == "nodata":
                        cells[(table, brand, channel, ym)] = {"status": "nodata", "count": None, "delta": None}
                        continue
                    found = posts(channel, brand, ym, official=(table == "own") if channel == "x" else None)
                    prev_ym = _shift_month(ym, -1)
                    prev_status = own_status(channel, brand, prev_ym) if table == "own" else public_status(channel, brand, prev_ym)
                    delta = None
                    if status == "complete" and prev_status == "complete":
                        previous = posts(channel, brand, prev_ym, official=(table == "own") if channel == "x" else None)
                        delta = len(found) - len(previous)
                    cells[(table, brand, channel, ym)] = {"status": status, "count": len(found), "delta": delta}
    alerts = []
    current, previous = focus, _shift_month(focus, -1)
    for brand in [row["id"] for row in payload["brands"]]:
        for table, channel, floor in (
            ("own", "facebook", 3), ("own", "tiktok", 3), ("own", "x", 3),
            ("public", "x", 10), ("public", "pantip", 10), ("public", "news", 10),
        ):
            cur = cells.get((table, brand, channel, current))
            prev = cells.get((table, brand, channel, previous))
            if not cur or not prev or cur["status"] != "complete" or prev["status"] != "complete" or not (prev["count"] or 0) > 0:
                continue
            diff = cur["count"] - prev["count"]
            if diff >= floor and diff * 2 >= prev["count"]:
                alerts.append({"kind": "boost", "table": table, "brand": brand, "channel": channel, "current": cur["count"], "previous": prev["count"], "diff": diff})
            if table == "own" and brand == "malee" and -diff >= 3 and (-diff) * 2 >= prev["count"]:
                alerts.append({"kind": "quiet", "table": table, "brand": brand, "channel": channel, "current": cur["count"], "previous": prev["count"], "diff": diff})
    alerts.sort(key=lambda row: (-abs(row["diff"]), row["brand"], row["channel"]))
    return cells, alerts


MONTH_ALIGN = r"""
() => {
  const tables = [...document.querySelectorAll("#month-board table.month-table")];
  const clean = (value) => String(value || "").replace(/\s+/g, " ").trim();
  function shape(table) {
    const row1 = [...table.tHead.rows[0].cells];
    const total = row1.reduce((sum, cell) => sum + cell.colSpan, 0);
    const bodies = [...table.tBodies[0].rows].map((row) => row.cells.length);
    return { total, bodies, row2: table.tHead.rows[1].cells.length };
  }
  function under(table, groupText, monthText, brandText) {
    const group = [...table.tHead.rows[0].cells].find((cell) => clean(cell.innerText) === groupText);
    if (!group) return { error: "missing group " + groupText };
    const box = group.getBoundingClientRect();
    const header = [...table.tHead.rows[1].cells].find((cell) => {
      if (clean(cell.innerText) !== monthText) return false;
      const b = cell.getBoundingClientRect();
      const mid = (b.left + b.right) / 2;
      return mid >= box.left - 1 && mid <= box.right + 1;
    });
    if (!header) return { error: "missing " + monthText + " under " + groupText };
    const mid = (header.getBoundingClientRect().left + header.getBoundingClientRect().right) / 2;
    const row = [...table.tBodies[0].rows].find((entry) => clean(entry.cells[0].innerText).includes(brandText));
    if (!row) return { error: "missing brand " + brandText };
    const cell = [...row.cells].find((entry) => {
      const b = entry.getBoundingClientRect();
      return mid >= b.left - 1 && mid <= b.right + 1;
    });
    if (!cell) return { error: monthText + " is not over a " + brandText + " cell" };
    return {
      count: cell.dataset.count || "",
      month: cell.dataset.month || "",
      brand: cell.dataset.brand || "",
      channel: cell.dataset.channel || "",
      label: clean(header.innerText)
    };
  }
  return {
    tables: tables.map(shape),
    checks: [
      under(tables[0], "Facebook", "Oct 26", "Malee"),
      under(tables[0], "Facebook", "Nov 26", "Malee"),
      under(tables[0], "TikTok", "Nov 26", "Tipco"),
      under(tables[1], "Public X", "Nov 26", "IF"),
      under(tables[1], "Public X", "Oct 26", "IF")
    ],
    alerts: [...document.querySelectorAll("#month-board [data-alert]")].map((el) => ({
      text: clean(el.innerText),
      month: el.dataset.month || ""
    })),
    labels: Object.fromEntries([...document.querySelectorAll("#month-board [data-col-month]")].map((el) => [el.dataset.colMonth, clean(el.innerText)]))
  };
}
"""

SPOT_MONTHS = (
    ("own", "malee", "facebook", "2026-10", 13),
    ("own", "malee", "facebook", "2026-11", 5),
    ("own", "tipco", "tiktok", "2026-11", 11),
    ("public", "if", "x", "2026-11", 457),
    ("public", "if", "x", "2026-10", 59),
)


def vs_band(cells: dict, table: str, brand: str, channel: str, ym: str) -> dict:
    """Same provisional gap rule as COMPARE in docs/app.js."""
    ratio_num, ratio_den = 3, 2
    floor = 10 if table == "public" else 3
    cell = cells[(table, brand, channel, ym)]
    malee = cells[(table, "malee", channel, ym)]
    if brand == "malee":
        return {"band": "self", "shade": "", "ratio": "", "malee": ""}
    if cell["status"] != "complete" or malee["status"] != "complete":
        return {"band": "none", "shade": "", "ratio": "", "malee": "" if malee["count"] is None else str(malee["count"])}

    def meets(bigger: int, smaller: int) -> bool:
        if smaller == 0:
            return bigger > 0
        return bigger * ratio_den >= smaller * ratio_num

    def shade(bigger: int, smaller: int) -> str:
        if smaller == 0:
            return "3"
        ratio = bigger / smaller
        if ratio >= 6:
            return "3"
        if ratio >= 3:
            return "2"
        return "1"

    def ratio_text(bigger: int, smaller: int) -> str:
        if not smaller:
            return ""
        tenths = int(round(bigger * 10 / smaller))
        return f"{tenths // 10}.{tenths % 10}"

    us, them = malee["count"], cell["count"]
    if them - us >= floor and meets(them, us):
        return {"band": "them", "shade": shade(them, us), "ratio": ratio_text(them, us), "malee": str(us)}
    if us - them >= floor and meets(us, them):
        return {"band": "us", "shade": shade(us, them), "ratio": ratio_text(us, them), "malee": str(us)}
    return {"band": "level", "shade": "", "ratio": "", "malee": str(us)}


def rgb_of(value: str):
    nums = re.findall(r"[\d.]+", value or "")
    if not nums:
        return None
    if str(value).strip().startswith("rgba") and len(nums) >= 4 and float(nums[3]) == 0:
        return None
    return tuple(int(float(part)) for part in nums[:3])


COLOUR_JS = r"""
() => [...document.querySelectorAll('#month-board [data-month-cell]')].map((el) => {
  const probe = el.querySelector('.month-n, .month-vs, .month-delta');
  return {
    table: el.dataset.table, brand: el.dataset.brand, channel: el.dataset.channel,
    month: el.dataset.month, band: el.dataset.band, shade: el.dataset.shade || '',
    status: el.dataset.status, bg: getComputedStyle(el).backgroundColor,
    text: getComputedStyle(probe || el).color, cls: el.className
  };
})
"""

MUST_COLOUR = (
    ("own", "tipco", "facebook", "2026-11", "them"),
    ("own", "if", "facebook", "2026-11", "them"),
    ("own", "cocomax", "facebook", "2026-11", "them"),
    ("public", "if", "x", "2026-11", "them"),
    ("public", "unif", "x", "2026-11", "them"),
    ("public", "cocomax", "x", "2026-11", "them"),
    ("own", "tipco", "tiktok", "2026-11", "them"),
    ("own", "unif", "facebook", "2026-11", "us"),
)


def assert_rendered_colours(page, where: str, require_all: bool = True) -> None:
    rows = page.evaluate(COLOUR_JS)
    found = {(row["table"], row["brand"], row["channel"], row["month"]): row for row in rows}
    for row in rows:
        rgb = rgb_of(row["bg"])
        band = row["band"]
        if band in ("them", "us", "level"):
            if rgb is None:
                fail(f"compared cell is transparent on {where}: {row['brand']} {row['channel']} {row['month']}")
            red, green, blue = rgb
            if band == "them" and not (red > green and red > blue):
                fail(f"them cell is not red on {where}: {row}")
            if band == "us" and not (green > red):
                fail(f"us cell is not green on {where}: {row}")
            if band == "level" and max(red, green, blue) - min(red, green, blue) > 30:
                fail(f"level cell is not grey on {where}: {row}")
            if band in ("them", "us") and f"vs-{band}-{row['shade']}" not in row["cls"]:
                fail(f"colour class missing on {where}: {row['cls']}")
            if row["shade"] == "3":
                text = rgb_of(row["text"])
                if not text or sum(text) / 3 < 200:
                    fail(f"dark shade text is not light on {where}: {row}")
        elif rgb and ((rgb[0] > rgb[1] + 25 and rgb[0] > rgb[2] + 25) or (rgb[1] > rgb[0] + 25)):
            fail(f"partial or empty cell is coloured on {where}: {row}")
    for table, brand, channel, month, band in MUST_COLOUR:
        row = found.get((table, brand, channel, month))
        if row is None:
            if require_all:
                fail(f"required coloured cell is missing on {where}: {table} {brand} {channel} {month}")
            continue
        if row["band"] != band or rgb_of(row["bg"]) is None:
            fail(f"required coloured cell is blank on {where}: {row}")


def month_tables(page):
    return page.evaluate(
        """() => [...document.querySelectorAll('#month-board table.month-table')].map((table) => {
          const row1 = [...table.tHead.rows[0].cells];
          const total = row1.reduce((sum, cell) => sum + cell.colSpan, 0);
          return {
            table: table.dataset.monthTable,
            groups: row1.filter((cell) => cell.dataset.group).map((cell) => cell.dataset.group),
            total,
            row2: table.tHead.rows[1].cells.length,
            body: [...table.tBodies[0].rows].map((row) => row.cells.length)
          };
        })"""
    )


def assert_month_filter(page, where: str) -> None:
    def expect(channel, own, public):
        page.locator(f'[data-month-channel="{channel}"]').click()
        page.wait_for_timeout(200)
        if page.locator(f'[data-month-channel="{channel}"]').get_attribute("aria-pressed") != "true":
            fail(f"{channel} chip is not pressed on {where}")
        tables = {row["table"]: row for row in month_tables(page)}
        if tables.get("own", {}).get("groups", []) != own or tables.get("public", {}).get("groups", []) != public:
            fail(f"filter {channel} groups on {where}: {tables}")
        for row in tables.values():
            if row["row2"] != row["total"] or any(count != row["total"] for count in row["body"]):
                fail(f"filtered header slipped on {where} {channel}: {row}")
        alerts = page.evaluate(
            """() => [...document.querySelectorAll('#month-board [data-alert]')].map((el) => el.dataset.table + ':' + el.dataset.channel)"""
        )
        allowed = {("own", name) for name in own} | {("public", name) for name in public}
        for item in alerts:
            table, name = item.split(":", 1)
            if channel != "all" and (table, name) not in allowed:
                fail(f"alert {item} leaked through filter {channel} on {where}")
        if page.evaluate("() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1"):
            fail(f"channel filter caused horizontal page scroll on {where}")

    initial = {row["table"]: row["groups"] for row in month_tables(page)}
    if initial.get("own") != ["facebook", "tiktok", "x", "instagram"] or initial.get("public") != ["x", "pantip", "news"]:
        fail(f"default channel filter is not All on {where}: {initial}")
    if page.locator('[data-month-channel="all"]').get_attribute("aria-pressed") != "true":
        fail(f"All chip is not the default on {where}")
    expect("facebook", ["facebook"], [])
    assert_rendered_colours(page, where + " facebook", require_all=False)
    expect("tiktok", ["tiktok"], [])
    expect("x-own", ["x"], [])
    expect("instagram", ["instagram"], [])
    if page.locator("#channel-nodata").count() != 1:
        fail(f"Instagram filter did not explain the empty channel on {where}")
    nodata = page.evaluate(
        """() => [...document.querySelectorAll('[data-month-cell]')].every((el) => el.dataset.status === 'nodata')"""
    )
    if not nodata:
        fail(f"Instagram filter showed a collected cell on {where}")
    expect("x-public", [], ["x"])
    expect("pantip", [], ["pantip"])
    expect("news", [], ["news"])
    expect("all", ["facebook", "tiktok", "x", "instagram"], ["x", "pantip", "news"])


def assert_month_alignment(page, payload: dict, where: str) -> None:
    cells, _alerts = month_model(payload)
    report = page.evaluate(MONTH_ALIGN)
    for index, table in enumerate(report["tables"]):
        if any(count != table["total"] for count in table["bodies"]):
            fail(f"month header columns do not match the body on {where} table {index}: {table}")
        if table["row2"] != table["total"]:
            fail(f"month label row is missing the brand column on {where} table {index}: {table}")
    if len(report["checks"]) != len(SPOT_MONTHS):
        fail(f"month alignment probe failed on {where}: {report['checks']}")
    for probe, key in zip(report["checks"], SPOT_MONTHS):
        table, brand, channel, month, number = key
        if probe.get("error"):
            fail(f"month header misaligned on {where}: {probe}")
        file_count = cells[(table, brand, channel, month)]["count"]
        if file_count != number:
            fail(f"file count for {brand} {channel} {month} is {file_count}, expected {number}")
        if probe.get("month") != month or probe.get("count") != str(number) or probe.get("brand") != brand or probe.get("channel") != channel:
            fail(f"cell under the month header is wrong on {where}: {probe} vs {key}")
    if not report["alerts"]:
        fail(f"no alert lines to compare with month labels on {where}")
    for alert in report["alerts"]:
        label = (report.get("labels") or {}).get(alert.get("month") or "")
        if not label or label not in alert.get("text", ""):
            fail(f"alert does not use the table's month label on {where}: {alert}")


def main() -> None:
    compile_site()
    payload = json.loads((DOCS / "data.json").read_text(encoding="utf-8"))
    displays = []

    def walk(node) -> None:
        if isinstance(node, dict) and {"display", "sources"} <= set(node):
            displays.append(str(node["display"]))
        if isinstance(node, dict):
            for value in node.values():
                walk(value)
        elif isinstance(node, list):
            for value in node:
                walk(value)

    walk(payload)
    if "2.2K (as shown)" not in displays or "1.3K (as shown)" not in displays:
        fail("rounded reaction text was lost")
    if "2200" in displays or "1300" in displays:
        fail("a rounded reaction was converted")
    for name in ("prices.csv",):
        if name not in payload["meta"]["missing_files"]:
            fail(f"{name} should be recorded as missing")
    if "checky_results.csv" in payload["meta"]["missing_files"]:
        fail("checky_results.csv should be loaded")
    for name in ("labels.csv", "activities.csv", "pantip.csv", "news.csv"):
        if name in payload["meta"]["missing_files"]:
            fail(f"{name} should be loaded")
    if not payload["sections"]["sentiment"] or not payload["sections"]["activities"]:
        fail("sentiment and timeline should have data")
    if not payload["meta"]["pilot_mode"]:
        fail("expected pilot_mode on for the shipped config")
    if payload["meta"]["feedback_url"]:
        fail("feedback URL should start empty")

    ART.mkdir(parents=True, exist_ok=True)
    server = start_server()
    time.sleep(0.4)
    config_path = DATA / "config.json"
    coverage_path = DATA / "coverage.csv"
    config_backup = config_path.read_text(encoding="utf-8")
    coverage_backup = coverage_path.read_text(encoding="utf-8")
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(
                executable_path=CHROME,
                args=["--no-sandbox", "--disable-dev-shm-usage"],
            )
            shots = [
                ("en", 1280, 800, "malee-ci-en-1280x800.png"),
                ("th", 1280, 800, "malee-ci-th-1280x800.png"),
                ("en", 390, 844, "malee-ci-en-390x844.png"),
                ("th", 390, 844, "malee-ci-th-390x844.png"),
            ]
            allowed_literals = {
                payload["meta"]["timezone"],
                payload["summary"]["window"].get("label_en") or "",
                payload["summary"]["window"].get("label_th") or "",
            }
            for lang, width, height, name in shots:
                context, page = open_page(browser, "index.html", lang, width, height)
                report = page.evaluate(SCAN)
                if report["bad"]:
                    fail(f"unsourced number on {name}: {report['bad'][:8]}")
                if report["problems"]:
                    fail(f"bad evidence on {name}: {report['problems'][:8]}")
                if report["metrics"] < 10:
                    fail(f"too few figures on {name}")
                if report["scrollWidth"] > report["clientWidth"] + 1:
                    fail(f"horizontal overflow on {name}: {report['scrollWidth']} > {report['clientWidth']}")
                for literal in report["literals"]:
                    if literal not in allowed_literals:
                        fail(f"unexpected literal on {name}: {literal}")
                if lang == "en":
                    if "What to do this week" not in report["summary"]:
                        fail("English actions heading missing")
                    height = page.evaluate("() => document.documentElement.scrollHeight")
                    if width >= 1200 and height > 1700:
                        fail(f"overview is taller than two laptop screens: {height}")
                    if "no data" not in report["prices"]:
                        fail("English price no-data state missing\nPRICES " + report["prices"][:400])
                    if "Launches" not in report["timeline"]:
                        fail("timeline heading missing")
                    if report["lang"] != "en":
                        fail("html lang was not en")
                else:
                    if "สิ่งที่ควรทำสัปดาห์นี้" not in report["summary"]:
                        fail("Thai actions heading missing")
                    if "ไม่มีข้อมูล" not in report["prices"]:
                        fail("Thai price no-data state missing")
                    if "การเปิดตัว" not in report["timeline"]:
                        fail("Thai timeline heading missing")
                    if report["lang"] != "th":
                        fail("html lang was not th")
                if "2.2K (as shown)" not in page.evaluate("() => document.body.textContent"):
                    fail("rounded reaction is not on the page")
                if "2200" in page.inner_text("body") or "1300" in page.inner_text("body"):
                    fail("converted reaction appeared on the page")
                page.locator("button.metric").first.hover()
                page.wait_for_selector("#pop:not([hidden])")
                pop = page.inner_text("#pop")
                if "http" not in pop or "Method" not in pop and "วิธีเก็บ" not in pop:
                    fail("source popover is missing the URL or the method")
                page.evaluate("""() => {
                  const pop = document.getElementById('pop');
                  pop.hidden = true;
                  pop.innerHTML = '';
                }""")
                page.screenshot(path=str(ART / name), full_page=False)
                if lang == "en" and width == 1280:
                    page.locator('[data-brand-card="cocomax"] .bhead').click()
                    page.wait_for_timeout(200)
                    page.evaluate("""() => {
                      const el = document.getElementById('detail');
                      const y = el.getBoundingClientRect().top + window.scrollY - 70;
                      window.scrollTo(0, Math.max(0, y));
                    }""")
                    page.wait_for_timeout(150)
                    page.screenshot(path=str(ART / "malee-ci-detail-en-1280x800.png"), full_page=False)
                    page.locator('[data-brand-card="cocomax"] .bhead').click()
                sentiment = page.evaluate(
                    """() => {
                      const bad = [];
                      const nodes = [...document.querySelectorAll('#sentiment .sentiment-n')];
                      nodes.forEach((el) => {
                        const n = Number(String(el.textContent).trim());
                        let sources = [];
                        try { sources = JSON.parse(decodeURIComponent(el.dataset.evidence || '')); }
                        catch (error) { bad.push('parse'); return; }
                        if (!Number.isFinite(n) || sources.length !== n) bad.push(String(el.textContent).trim() + ' vs ' + sources.length);
                        const around = el.parentElement ? el.parentElement.innerText : '';
                        if (!around.includes('n')) bad.push('missing n');
                        sources.forEach((source) => {
                          if (!source.url || !String(source.url).startsWith('http')) bad.push('link');
                        });
                      });
                      return {count: nodes.length, bad: bad.slice(0, 6)};
                    }"""
                )
                if sentiment["count"] < 4 or sentiment["bad"]:
                    fail(f"sentiment n check failed on {name}: {sentiment}")
                if lang == "en" and width == 1280:
                    expected = window_scores(payload)
                    history = payload.get("history") or {}
                    snaps = history.get("snapshots") or []
                    if [row.get("month") for row in snaps] != ["2026-10", "2026-11"]:
                        fail(f"history.json must contain only Oct and Nov 2026: {snaps}")
                    page.locator('[data-tab="scores"]').click()
                    page.wait_for_function("() => window.__trendAudit && window.__trendAudit.months.length === 12")
                    for mode_key, button in (("with_presenter", "with"), ("without_presenter", "without")):
                        page.locator(f'#score-switch [data-score-mode="{button}"]').click()
                        page.wait_for_timeout(250)
                        audit = page.evaluate("() => window.__trendAudit")
                        if audit["months"] != [
                            "2026-10", "2026-11", "2026-12", "2027-01", "2027-02", "2027-03",
                            "2027-04", "2027-05", "2027-06", "2027-07", "2027-08", "2027-09",
                        ]:
                            fail(f"trend frame is not Oct 2026–Sep 2027: {audit['months']}")
                        for brand, series in audit["sentiment"].items():
                            if series[2:] != [None] * 10:
                                fail(f"sentiment trend invented a point after Nov for {brand}: {series}")
                            for index, window in ((0, "previous"), (1, "current")):
                                want, want_n = expected[window][brand][mode_key]
                                got = series[index]
                                got_n = audit["sentimentMeta"][brand][index]["n"]
                                if got != want or got_n != want_n:
                                    fail(f"sentiment point {brand} {window} {mode_key} is {got} n={got_n}, evidence says {want} n={want_n}")
                                snap = snaps[index]["brands"][brand][mode_key]
                                if snap["score"] != want or snap["n"] != want_n:
                                    fail(f"history snapshot drifted for {brand} {window} {mode_key}")
                        if button == "with":
                            from datetime import date, timedelta
                            def monday(iso: str) -> str:
                                day = date.fromisoformat(iso[:10])
                                return (day - timedelta(days=day.weekday())).isoformat()
                            def check_posts(audit_now, channels, weeks_key, series_key, meta_key):
                                rows = [
                                    item for item in payload["items"]
                                    if item.get("kind") == "post" and item.get("date")
                                    and item.get("channel") in channels
                                ]
                                frame_end = monday("2027-09-30")
                                if audit_now[weeks_key][-1] != frame_end:
                                    fail(f"{series_key} axis should end at the week of 30 Sep 2027, got {audit_now[weeks_key][-1]}")
                                if rows:
                                    earliest = min(monday(item["date"]) for item in rows)
                                    if audit_now["span"] != "recent" and audit_now[weeks_key][0] != earliest:
                                        fail(f"{series_key} axis starts at {audit_now[weeks_key][0]}, files start {earliest}")
                                separated = False
                                for brand, series in audit_now[series_key].items():
                                    mine = [item for item in rows if item.get("brand") == brand]
                                    dates = sorted(item["date"] for item in mine)
                                    min_week = monday(dates[0]) if dates else ""
                                    max_week = monday(dates[-1]) if dates else ""
                                    meta = audit_now[meta_key][brand]
                                    x_rows = [
                                        item for item in payload["items"]
                                        if item.get("kind") == "post" and item.get("date")
                                        and item.get("channel") == "x" and item.get("brand") == brand
                                    ]
                                    for week, value, point in zip(audit_now[weeks_key], series, meta):
                                        count = sum(1 for item in mine if monday(item["date"]) == week)
                                        x_count = sum(1 for item in x_rows if monday(item["date"]) == week)
                                        in_range = bool(min_week and max_week and min_week <= week <= max_week)
                                        if not in_range and value is not None:
                                            fail(f"{series_key} drew {value} outside the collected range for {brand} {week}")
                                        if in_range and value != count:
                                            fail(f"{series_key} {brand} {week} plotted {value}, file has {count}")
                                        if not in_range and point.get("count") not in (None,):
                                            fail(f"{series_key} kept a count outside range for {brand} {week}")
                                        if "x" not in channels and x_count and value is not None and value == count and value != count + x_count:
                                            separated = True
                                        if "x" not in channels and x_count and value == count + x_count:
                                            fail(f"X counts were added into the brand-own chart for {brand} {week}: {value}")
                                if "x" not in channels and not separated:
                                    fail("brand-own chart was never checked against a week that also has public X posts")
                            heading = page.locator("#trends").inner_text()
                            if "Brand's own posts per week" not in heading or "What each brand posts" not in heading:
                                fail("trend chart titles missing")
                            if "What the public says" not in heading or "not the brand posting" not in heading:
                                fail("public talk section missing")
                            if page.locator("#trend-x").count():
                                fail("public X bar chart should be gone")
                            if audit["ownChannels"] != ["facebook", "tiktok"]:
                                fail(f"brand-own All included the wrong channels: {audit['ownChannels']}")
                            if audit["span"] != "recent" or audit["ownWeeks"][0] != monday("2026-10-01"):
                                fail(f"brand chart should open on Last 12 months, got {audit['span']} {audit['ownWeeks'][0]}")
                            check_posts(audit, ("facebook", "tiktok"), "ownWeeks", "ownPosts", "ownMeta")
                            expected_cells, expected_alerts = month_model(payload)
                            shown = page.evaluate(
                                """() => [...document.querySelectorAll('[data-month-cell]')].map((el) => ({
                                  table: el.dataset.table, brand: el.dataset.brand, channel: el.dataset.channel,
                                  month: el.dataset.month, status: el.dataset.status, count: el.dataset.count,
                                  delta: el.dataset.delta, text: el.innerText
                                }))"""
                            )
                            seen = set()
                            for cell in shown:
                                key = (cell["table"], cell["brand"], cell["channel"], cell["month"])
                                seen.add(key)
                                want = expected_cells.get(key)
                                if not want:
                                    fail(f"unexpected month cell {key}")
                                if cell["status"] != want["status"]:
                                    fail(f"month status {key} is {cell['status']}, files say {want['status']}")
                                if want["status"] == "nodata":
                                    if cell["count"] != "" or re.search(r"(?<!\\d)0(?!\\d)", cell["text"]):
                                        fail(f"no-data cell showed a number {key}: {cell['text']}")
                                else:
                                    if int(cell["count"]) != want["count"]:
                                        fail(f"month count {key} is {cell['count']}, files have {want['count']}")
                                    if str(want["count"]) not in cell["text"]:
                                        fail(f"month cell text hid the count {key}: {cell['text']}")
                                want_delta = "" if want["delta"] is None else str(want["delta"])
                                if cell["delta"] != want_delta:
                                    fail(f"month delta {key} is {cell['delta']!r}, files say {want_delta!r}")
                                if want["status"] == "partial" and cell["delta"] != "":
                                    fail(f"partial cell computed a change {key}")
                            for key, want in expected_cells.items():
                                if key not in seen:
                                    fail(f"month cell missing from the default six months: {key}")
                            painted = page.evaluate(
                                """() => [...document.querySelectorAll('[data-month-cell]')].map((el) => ({
                                  table: el.dataset.table, brand: el.dataset.brand, channel: el.dataset.channel,
                                  month: el.dataset.month, band: el.dataset.band, shade: el.dataset.shade,
                                  ratio: el.dataset.ratio, malee: el.dataset.malee, text: el.innerText,
                                  status: el.dataset.status
                                }))"""
                            )
                            for cell in painted:
                                want = vs_band(expected_cells, cell["table"], cell["brand"], cell["channel"], cell["month"])
                                if cell["band"] != want["band"] or (cell.get("shade") or "") != want["shade"] or (cell.get("ratio") or "") != want["ratio"]:
                                    fail(f"colour band {cell['table']} {cell['brand']} {cell['channel']} {cell['month']} is {cell['band']}/{cell.get('shade')}/{cell.get('ratio')}, files say {want}")
                                if want["band"] == "none" and "×" in cell["text"]:
                                    fail(f"incomparable cell still shows a ratio: {cell['text']}")
                                if cell["status"] in ("partial", "nodata") and cell["band"] in ("them", "us"):
                                    fail(f"coloured a partial or empty cell: {cell}")
                            spots = {
                                ("own", "tipco", "facebook", "2026-11"): "them",
                                ("public", "if", "x", "2026-11"): "them",
                                ("own", "cocomax", "tiktok", "2026-11"): "them",
                                ("own", "if", "tiktok", "2026-11"): "level",
                                ("own", "tipco", "facebook", "2026-10"): "none",
                            }
                            by_key = {(c["table"], c["brand"], c["channel"], c["month"]): c for c in painted}
                            for key, band in spots.items():
                                got = by_key[key]
                                if got["band"] != band:
                                    fail(f"spot colour {key} is {got['band']}, expected {band}")
                            cocomax_tt = by_key[("own", "cocomax", "tiktok", "2026-11")]
                            if "Malee 0" not in cocomax_tt["text"] and "มาลี 0" not in cocomax_tt["text"]:
                                fail(f"Cocomax TikTok did not say Malee 0: {cocomax_tt['text']}")
                            assert_rendered_colours(page, "1280")
                            got_alerts = page.evaluate(
                                """() => [...document.querySelectorAll('[data-alert]')].map((el) => ({
                                  kind: el.dataset.kind, table: el.dataset.table, brand: el.dataset.brand,
                                  channel: el.dataset.channel, current: Number(el.dataset.current),
                                  malee: Number(el.dataset.malee), gap: Number(el.dataset.gap), text: el.innerText
                                }))"""
                            )
                            expected_gaps = []
                            for table, channel in (("own", "facebook"), ("own", "tiktok"), ("own", "x"), ("public", "x"), ("public", "pantip"), ("public", "news")):
                                for brand in [row["id"] for row in payload["brands"] if row["id"] != "malee"]:
                                    band = vs_band(expected_cells, table, brand, channel, "2026-11")
                                    cell = expected_cells[(table, brand, channel, "2026-11")]
                                    malee = expected_cells[(table, "malee", channel, "2026-11")]
                                    if band["band"] not in ("them", "us") or cell["status"] != "complete" or malee["status"] != "complete":
                                        continue
                                    expected_gaps.append((abs(cell["count"] - malee["count"]), "under" if band["band"] == "them" else "ahead", table, brand, channel, cell["count"], malee["count"]))
                            expected_gaps.sort(key=lambda row: (-row[0], row[3], row[4]))
                            got_keys = [(a["gap"], a["kind"], a["table"], a["brand"], a["channel"], a["current"], a["malee"]) for a in got_alerts]
                            if got_keys != expected_gaps:
                                fail(f"gap alerts {got_keys} != {expected_gaps}")
                            for alert in got_alerts:
                                if "boost" in alert["text"].lower():
                                    fail(f"alert claimed a boost: {alert['text']}")
                                if str(alert["current"]) not in alert["text"] or str(alert["malee"]) not in alert["text"]:
                                    fail(f"alert hid a compared number: {alert['text']}")
                            own_if = expected_cells[("own", "if", "x", "2026-11")]
                            public_if = expected_cells[("public", "if", "x", "2026-11")]
                            if own_if["count"] not in (None, 0) or not public_if["count"] or own_if["count"] == public_if["count"]:
                                fail(f"public X leaked into own posts: own {own_if} public {public_if}")
                            assert_month_alignment(page, payload, "1280")
                            assert_month_filter(page, "1280")
                            page.locator('[data-trend-channel="tiktok"]').click()
                            page.wait_for_timeout(250)
                            tiktok = page.evaluate("() => window.__trendAudit")
                            if tiktok["ownChannels"] != ["tiktok"]:
                                fail(f"TikTok filter did not drop Facebook: {tiktok['ownChannels']}")
                            check_posts(tiktok, ("tiktok",), "ownWeeks", "ownPosts", "ownMeta")
                            page.locator('[data-trend-span="all"]').click()
                            page.wait_for_timeout(250)
                            collected = page.evaluate("() => window.__trendAudit")
                            if collected["span"] != "all":
                                fail("All collected toggle did not stick")
                            check_posts(collected, ("tiktok",), "ownWeeks", "ownPosts", "ownMeta")
                            page.locator('[data-trend-span="recent"]').click()
                            page.wait_for_timeout(250)
                            recent = page.evaluate("() => window.__trendAudit")
                            if recent["ownWeeks"][0] != monday("2026-10-01") or recent["span"] != "recent":
                                fail(f"Last 12 months did not start at Oct 2026: {recent['ownWeeks'][0]} {recent['span']}")
                            check_posts(recent, ("tiktok",), "ownWeeks", "ownPosts", "ownMeta")
                            page.locator('[data-trend-channel="all"]').click()
                            page.wait_for_timeout(200)
                    page.locator('#score-switch [data-score-mode="with"]').click()
                    page.locator('[data-tab="overview"]').click()
                    page.wait_for_timeout(200)
                    def read_score(kind):
                        return page.locator(f'#scoreboard button[data-brand="if"][data-score="{kind}"]').first.inner_text().strip()
                    def headline_agrees():
                        data = page.evaluate(
                            """() => ({
                              brief: document.getElementById('briefing').innerText,
                              cards: [...document.querySelectorAll('#scoreboard [data-delta]')].map((el) => ({
                                name: el.dataset.brandName,
                                delta: el.dataset.delta,
                                low: el.dataset.low
                              }))
                            })"""
                        )
                        brief = data["brief"]
                        for card in data["cards"]:
                            if card["delta"] == "":
                                continue
                            delta = int(card["delta"])
                            if delta >= 0:
                                if card["name"] in brief:
                                    fail(f"headline names a brand that did not fall: {card['name']} {brief}")
                                continue
                            if card["name"] not in brief or str(abs(delta)) not in brief:
                                fail(f"headline missed {card['name']} {delta}: {brief}")
                            if card["low"] == "1" and "indicative" not in brief.lower():
                                fail(f"headline hid an indicative fall for {card['name']}: {brief}")
                    page.locator("#filters-toggle").click()
                    page.wait_for_timeout(150)
                    headline_agrees()
                    all_before = read_score("all")
                    page.locator('#score-switch [data-score-mode="without"]').click()
                    page.wait_for_timeout(250)
                    nofan_before = read_score("nofan")
                    headline_agrees()
                    page.locator('#score-switch [data-score-mode="with"]').click()
                    page.wait_for_timeout(200)
                    page.locator("#presenter").uncheck()
                    page.wait_for_timeout(250)
                    all_after = read_score("all")
                    if all_before == all_after:
                        fail(f"all-posts score did not change when fan posts were excluded: {all_before}")
                    page.locator('#score-switch [data-score-mode="without"]').click()
                    page.wait_for_timeout(200)
                    nofan_after = read_score("nofan")
                    if nofan_before != nofan_after:
                        fail(f"without-fan score changed unexpectedly: {nofan_before} -> {nofan_after}")
                    page.locator('#score-switch [data-score-mode="with"]').click()
                    page.locator("#presenter").check()
                    page.wait_for_timeout(200)
                    for brand in ("malee", "cocomax", "if", "unif", "tipco"):
                        button = page.locator(f'#scoreboard button[data-brand="{brand}"][data-score="all"]').first
                        raw = button.get_attribute("data-evidence") or ""
                        sources = json.loads(urllib.parse.unquote(raw))
                        if not sources or not str(sources[0].get("url", "")).startswith("http"):
                            fail(f"score for {brand} does not link to items")
                    praise_before = read_score("all")
                    page.locator('#score-switch [data-score-mode="without"]').click()
                    page.wait_for_timeout(150)
                    product_before = read_score("nofan")
                    page.locator('#score-switch [data-score-mode="with"]').click()
                    page.wait_for_timeout(150)
                    page.locator("#praise").uncheck()
                    page.wait_for_timeout(250)
                    praise_after = read_score("all")
                    if praise_before == praise_after:
                        fail(f"all-posts score did not change when presenter-only praise was excluded: {praise_before}")
                    page.locator('#score-switch [data-score-mode="without"]').click()
                    page.wait_for_timeout(200)
                    product_after = read_score("nofan")
                    if product_before != product_after:
                        fail(f"product-sentiment score changed unexpectedly: {product_before} -> {product_after}")
                    page.locator('#score-switch [data-score-mode="with"]').click()
                    page.locator("#praise").check()
                    page.wait_for_timeout(200)
                if lang == "th" and width == 1280:
                    page.locator('[data-tab="scores"]').click()
                    page.wait_for_timeout(250)
                    if "เฟซบุ๊ก" not in page.locator('[data-month-channel="facebook"]').inner_text():
                        fail("Thai channel chip did not use the Thai platform name")
                    if page.locator('[data-month-channel="all"]').get_attribute("aria-pressed") != "true":
                        fail("Thai page did not default the channel filter to All")
                    page.locator('[data-tab="overview"]').click()
                    page.wait_for_timeout(150)
                if lang == "en" and width == 390:
                    page.locator('[data-tab="scores"]').click()
                    page.wait_for_timeout(300)
                    assert_month_alignment(page, payload, "390")
                    assert_rendered_colours(page, "390")
                    page.locator('[data-month-channel="facebook"]').click()
                    page.wait_for_timeout(200)
                    phone_groups = month_tables(page)
                    if [row["groups"] for row in phone_groups] != [["facebook"]]:
                        fail(f"phone filter did not keep only Facebook: {phone_groups}")
                    if page.evaluate("() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1"):
                        fail("phone channel chips caused horizontal page scroll")
                    page.locator('[data-month-channel="all"]').click()
                    page.wait_for_timeout(150)
                    page.locator('[data-tab="overview"]').click()
                    page.wait_for_timeout(200)
                for section, stem in (("sentiment", "sentiment"), ("timeline", "timeline")):
                    page.evaluate(
                        """(id) => {
                          const el = document.getElementById(id);
                          const filters = document.querySelector('.filters');
                          const sticky = filters && getComputedStyle(filters).position === 'sticky';
                          const offset = sticky ? filters.getBoundingClientRect().height : 0;
                          const y = el.getBoundingClientRect().top + window.scrollY - offset - 8;
                          window.scrollTo(0, Math.max(0, y));
                        }""",
                        section,
                    )
                    page.wait_for_timeout(150)
                    page.screenshot(path=str(ART / f"malee-ci-{stem}-{lang}-{width}x{height}.png"), full_page=False)
                context.close()

            context, page = open_page(browser, "methods.html", "en", 1280, 800)
            report = page.evaluate(SCAN)
            if report["bad"]:
                fail(f"unsourced number on methods: {report['bad'][:8]}")
            if "Collection methods" not in page.inner_text("body"):
                fail("methods page did not render in English")
            page.locator("#lang-th").click()
            page.wait_for_function("() => document.documentElement.lang === 'th'")
            if "วิธีเก็บข้อมูล" not in page.inner_text("body"):
                fail("methods page did not render in Thai")
            context.close()

            # pilot_mode off must remove the pilot UI.
            config = json.loads(config_backup)
            config["pilot_mode"] = False
            config_path.write_text(json.dumps(config, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            compile_site()
            context, page = open_page(browser, "index.html", "en", 1280, 800)
            report = page.evaluate(SCAN)
            body = page.inner_text("body")
            if report["pilot"] != 0 or report["pilotFlag"] != "off":
                fail(f"pilot UI still present: {report['pilot']} {report['pilotFlag']}")
            for phrase in ("Is this right?", "ข้อมูลนี้ถูกไหม", "Second check", "การตรวจซ้ำ", "Needs review"):
                if phrase in body:
                    fail(f"pilot copy still visible: {phrase}")
            if report["bad"]:
                fail(f"unsourced number with pilot off: {report['bad'][:5]}")
            if "What to do this week" not in body:
                fail("dashboard broke when pilot mode was turned off")
            context.close()

            # Restore pilot mode, then drop a data file.
            config_path.write_text(config_backup, encoding="utf-8")
            compile_site()
            coverage_path.unlink()
            compile_site()
            context, page = open_page(browser, "index.html", "en", 390, 844)
            report = page.evaluate(SCAN)
            if "No coverage file yet." not in report["coverage"] or "no data" not in report["coverage"]:
                fail(f"missing coverage file did not render no data: {report['coverage']}")
            if "What to do this week" not in report["summary"]:
                fail("summary disappeared when coverage.csv was removed")
            if report["scrollWidth"] > report["clientWidth"] + 1:
                fail("overflow after removing coverage")
            context.close()
            browser.close()
    finally:
        server.terminate()
        config_path.write_text(config_backup, encoding="utf-8")
        coverage_path.write_text(coverage_backup, encoding="utf-8")
        compile_site()
    print("OK")


if __name__ == "__main__":
    main()
