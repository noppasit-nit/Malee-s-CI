#!/usr/bin/env python3
"""Checks for Malee's CI.

Confirms source links on every rendered number, Thai and English,
a missing data file, pilot_mode off, and no horizontal overflow at 390px.
Also writes the review screenshots.
"""

from __future__ import annotations

import json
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
