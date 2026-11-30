#!/usr/bin/env python3
"""Apply Checky v2 label fixes + user rule for presenter-only praise.

Does not edit checky_results.csv. Expects labels_v1.csv already backed up.
"""
from __future__ import annotations

import csv
import re
from collections import Counter, defaultdict
from datetime import datetime, timezone, timedelta
from pathlib import Path

DATA = Path("/workspace/ci/data")
LABELED_AT = datetime.now(timezone(timedelta(hours=7))).strftime("%Y-%m-%dT%H:%M:%S+07:00")
VERSION = "v2"

FIELDS_V2 = [
    "item_url", "brand", "channel", "item_date", "source_file",
    "type", "sentiment", "topics", "campaign", "presenter_only",
    "evidence_quote", "label_version", "labeled_at", "override_note",
    "checky_status", "checky_note",
]

CHECKY_FIELDS = ("type", "sentiment", "topics", "campaign", "brand")


def parse_your_label(s: str) -> dict:
    out = {}
    if not s:
        return out
    parts = re.split(r"(?=(?:^|\|)(?:type|sentiment|topics|campaign|brand)=)", s)
    parts = [p.lstrip("|") for p in parts if p and p.lstrip("|")]
    for p in parts:
        if "=" in p:
            a, b = p.split("=", 1)
            out[a] = b
    return out


def load_csv(path: Path) -> list[dict]:
    with path.open(newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def key(r: dict) -> tuple[str, str]:
    return (r["item_url"], r["brand"])


def load_full_text(labels: list[dict]) -> dict:
    x, fb, news, pantip = {}, {}, {}, {}
    with (DATA / "x_posts.csv").open(newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            x[r["post_url"]] = r.get("text") or ""
    with (DATA / "fb_comments.csv").open(newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            if r.get("comment_url"):
                fb[r["comment_url"]] = r.get("comment_text") or ""
    with (DATA / "news.csv").open(newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            news[r.get("url", "")] = (r.get("title") or "") + " " + (r.get("note") or "")
    with (DATA / "pantip.csv").open(newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            pantip[r.get("url", "")] = (r.get("topic_title") or "") + " " + (r.get("text") or "")
    out = {}
    for L in labels:
        u = L["item_url"]
        t = x.get(u) or fb.get(u) or news.get(u) or pantip.get(u) or L.get("evidence_quote") or ""
        out[key(L)] = t
    return out


def norm_note(note: str) -> str:
    n = note or ""
    n = n.replace(" (live)", "").replace(" (saved copy)", "")
    n = re.sub(r"\s*\(snapshot.*?\)", "", n)
    n = re.sub(r"\s*\(no comment id in URL;.*?\)", "", n)
    return n.strip()


# Notes where Checky wanted to neutralize presenter-only praise. User rule: keep/set
# positive and mark presenter_only=true.
PRESENTER_ONLY_NOTE_SUBSTR = [
    "praises only the presenter",
    "I'd accept diabetes",
    "this sweetness' refers to Xiao Zhan",
    "this sweetness refers to Xiao Zhan",
    "presenter handsome and clean like Cocomax",
    "fan squeal ('so handsome, so sweet, so soft, Prem so cute')",
    "'Cuteee #FirstKanaphan'",
    "must follow the handsome presenter",
]

# Checky sentiment proposals we accept as-is (after reading the text).
ACCEPT_SENTIMENT_SUBSTR = {
    "positive": [
        "says they want to buy or try the product",
        "praises the brand-presenter pairing or says they support the brand",
        "repost of the presenter's ad caption",
        "says a sip of Cocomax brings them back to life",
        "praises magnesium formula and cute presenter",
        "fortune so cute",
        "thanks IF for the event and plans to drink IF after the run",
        "'good activity' praises the brand event",
        "drinks IF all the time (loyal use)",
        "Billkin combo with the magnesium formula is the best",
        "magnesium formula very interesting, want details",
        "Billkin fits the brand, makes me want to try",
        "hope many people get to know Cocomax",
        "calls Cocomax 'my favourite'",
        "their product is really good",
        "thanks Cocomax for caring for Billkin",
        "magnesium caught my interest",
        "coconut lovers mustn't miss this",
        "new formula very interesting",
        "magnesium? interesting",
        "everyone go buy your Cocomax right now",
        "packaging eye-catching, lovely colour, want to know the new formula",
        "new formula and such a cute presenter",
        "new formula? looks so tasty",
        "the product looks very worth trying",
        "urges fans to drink Cocomax",
        "bought all three drinks and thanks IF",
        "looks sweet but I love fruit tea so I'll try it",
        "drink IF, the presenter is Xiao Zhan, support him",
        "lists both flavours to buy on a Thailand trip",
        "praises presenters and says both teas look tasty",
        "personal taste review of both flavours",
        "praises the flavours and the BounPrem pairing",
        "urges others to drink the peach tea",
        "I'm a peach person anyway, getting it",
        "got it, I love tamarind",
        "urges others to refresh with IF tamarind tea",
        "same 'do I want tamarind tea?' line",
        "serving the tea at the office",
        "it's a must-try",
        "nothing better to revitalise",
        "adds it to the list to buy in Thailand",
        "purchase intent ('will hurry to buy')",
        "tamarind suddenly looks tasty, see you tomorrow",
        "presenter so handsome, want to drink tamarind",
        "buying lots of tamarind, fresher because the presenter is handsome",
        "suddenly want tamarind, presenter handsome, want to support",
        "recommends it at every 7-11 for 25 baht",
        "'Boun or tea? BOTH'",
        "IF coconut water in a tumbler, so good",
        "Te de frutas super deliciosa",
        "Té de durazno super refrescante",
        "Quiero mucho té de frutas",
        "next on my to-buy list: Unif",
        "Est says it's good, must rush to get fibre",
        "my fridge must have Unif",
        "all praise: easy to drink, tasty, not disappointed, only 25 baht",
        "recommends Unif for gut health plus fan squeal",
        "want to drink it like Est, want to be healthy",
        "drinking Unif every evening like Est",
        "says Tipco black grape juice tastes like imported Italian wine",
    ],
    "neutral": [
        "vlog/TikTok-update notice",
        "flavour suggestion for contest, no opinion on IF products",
        "reply chatter about Est's fridge",
        "vlog notice; no product opinion",
        "engagement push; no product opinion",
        "fan engagement task list",
        "IG-update notice, hashtags only",
        "reply chatter between fans",
        "giveaway entry ('want to win')",
        "well-wishes to the presenter/admin",
        "winner confirmation thanks",
        "flavour suggestion; no price/packaging content",
        "posted by IF's official Indonesia account",
        "repost of IF's Weibo caption",
        "pitches another idol as presenter",
        "engagement push ('please like, share')",
        "engagement push ('every like counts')",
        "engagement push ('like, share, repost')",
        "hashtags only, no opinion",
        "TikTok-update notice; no product opinion",
        "reply chatter to another fan",
        "reply chatter ('he needs some meat')",
        "reply chatter about Est's vlog",
        "joke about a broke student's fridge",
        "you won't go back to Tipco",
        "fan plea to bring Xiao Zhan to Thailand",
        "'nearly missed it, couldn't find it haha'",
    ],
    "mixed": [
        "'peach 🫤, I only drink it because I love my son (presenter)'",
        "will rush to 7-Eleven for the presenter, but says they don't drink peach",
        "I don't like tamarind-flavoured stuff but will drink hundreds for a pretty girl",
        "loves Tipco tomato juice but it is rarely stocked",
    ],
    "negative": [
        "criticises the YEYE keychain entry rules",
    ],
}


def note_sentiment_decision(note: str) -> tuple[str | None, bool, str]:
    """Return (sentiment or None, presenter_only, reason). None = use Checky's proposed."""
    n = norm_note(note)
    for s in PRESENTER_ONLY_NOTE_SUBSTR:
        if s.lower() in n.lower() or s in n:
            return "positive", True, "user rule: presenter praise positive"
    for sent, subs in ACCEPT_SENTIMENT_SUBSTR.items():
        for s in subs:
            if s.lower() in n.lower() or s in n:
                return sent, False, "accepted Checky sentiment"
    return None, False, "accepted Checky sentiment (unlisted note)"


# Agreed-neutral rows that are clearly presenter-only praise (user rule).
# Keys added at runtime by scan + this explicit seed list of quotes/urls.
EXPLICIT_PRESENTER_ONLY_URLS = {
    # "All you need is our prettyEst" — slogan pun, no product opinion
    "https://x.com/shanzkie4444/status/2118685267322089609",
}


# Product or brand-move opinion in the post body (hashtags/urls stripped).
# Similes about the presenter ("handsome like coconut water") are excluded
# in has_product_opinion().
PRODUCT_OPINION_RE = re.compile(
    r"(ซื้อ|สั่ง(?!ลง)|กดสั่ง|ไปซื้อ|อยากซื้อ|อยากกิน|อยากลอง|อยากดื่ม|ไปหา|"
    r"ไปลอง|ไปเหมา|เหมา(?:โคโค่|ยูนิฟ|ยูนีฟ|น้ำ|2\s*รส|สองรส)|"
    r"ดื่ม|กินง่าย|กินทุกวัน|กินตาม|กินน้ำ|กินยูนิฟ|กิน unif|กินโคโค่|"
    r"challenge\s*กิน|พอได้กิน|ลอง(?:น้อง|โคโค่|สูตร|ดู|แล้ว|มา|ชิม|น้าร)|"
    r"อร่อย|รสชาติ|สองรส|2\s*รส|ชาพีช|ชาผลไม้|ชามะขาม|น้ำมะพร้าว|นำ้มะพร้าว|"
    r"น้ำมะขาม|สูตรใหม่|สูตรมะพร้าว|กลิ่นธรรมชาติ|หวานไม่ปลอม|หอมหวาน|"
    r"น่ากิน|เดอะเบสท์|"
    r"แพ็คมา|สินค้า|ผลิตภัณฑ์|ไฟเบอร์|แมกนีเซียม|magnesium|"
    r"tasty|delicious|refreshing|flavou?r|must[- ]try|worth trying|"
    r"go buy|to-buy|comprar|compraría|try that|마셔|ほしくなる|飲んで|"
    r"ไม่หวาน|หวานน้อย|หวานอยู่|เปรี้ยว|กลิ่นชา|ชุ่มคอ|คุ้ม|ราคา|บาท|"
    r"favourite|favorite|ของดีมีประโยชน์|ถูกปาก|"
    r"เข้ากับแบรนด์|เข้ากับโคโค่|เหมาะกับแบรนด์|เหมาะกับประเทศ|"
    r"คอมโบ|combo|เคมีเข้ากัน|ทั้งแบรนด์และ|"
    r"ดีไซน์ของ|มีของใหม่|ดริ้งดริ้ง|ตู้เย็นที่มีแต่|"
    r"จะเปิดกิน|ไม่กินพีช|don't like tamarind|ไม่ใช่ที่ตามหา|"
    r"น้ำเป็นสี|ผิดปกติ|rarely stock|ยังไม่เริ่ด|จังซี่|"
    r"super deliciosa|super refrescante|quiero mucho té|"
    r"easy to drink|not too sweet|overall okay|ไม่ผิดหวัง|"
    r"อยากได้หมวก|เพิ่มความสดชื่นกัน|ร่างกายต้องการ|"
    r"สีเขียวใว้ก่อน|ไม่กินผัก|ก็น่าสนใจ|"
    r"ขอบคุณ\s*(cocomax|if|โคโค่|อีฟ|malee|unif|ทิปโก้|พี่ if)|"
    r"fresh delight|all you need(?!\s+is our pretty)|"
    r"ซื้้อ|อยากได้รส|ออกตัวใหม่|หอมพีช|หอมชื่นใจ|หอมม๊าก|"
    r"ทานแล้ว|จัดไปเรื่อย|จัดไปตาม|จัดไปดิ|เหมาหมด|เหมาได้ที่ไหน|"
    r"ชอบกินพีช|ชอบกินรส|ชอบกินตัวนี้|กินรสพีช|น้ำที่ทำให้เรา|"
    r"อีฟสดชื่นมาก|รับกี่ขวด|บึ่งไปเซเว่น|ไปเซเว่นเลย|รีบ.{0,12}เซเว่น|"
    r"เหมาะกับประเทศ|เย็นสดชื่น|ตาตื่น|สดชื่นหอม|ชื่นใจสุด|"
    r"วิ่งไปซื้|ถือขวดอะไร|เหมาะกับประเท|ขอบคุณพี่ๆ|ชอบกินขนาดนี้)",
    re.I,
)

SIMILE_RE = re.compile(
    r"(เหมือนน้ำมะพร้าว|น้ำมะพร้าวหล่อ|ป้ายพี่ชายขายน้ำมะพร้าว|"
    r"ความสดชื่น 100% ยังไม่เท่า|หล่อสะอาดเหมือน|ชาพีชที่หล่อ|ชาพีชหล่อ|"
    r"หอมหวานเหมือนน้ำมะพร้าว|ขอชักขวดเถอะ)",
    re.I,
)

PRAISE_RE = re.compile(
    r"(หล่อ|น่ารัก|สวย|ยิ้ม|ฟิน|กรี๊ด|กรี้ด|ชอบรูป|ชอบลุค|สดใส|นางฟ้า|"
    r"จิ้น|cute|handsome|pretty|beautiful|gorgeous|เสน่ห์|ออร่า|ดูดี|"
    r"เลิศ|ทึ่ง|ฮ็อต|หลงได้|gemes|gemas|gemess|so soft|so sweet|"
    r"นุ่มมาก|รักแม่|the best|สุดยอด|so pretty|so cute|so handsome|"
    r"looks so|looks amazing|ทำถึง|จึ้ง|อมยิ้ม|prettyest|"
    r"หน้าตาก็ดี|รอยยิ้มก็เก่ง|โลกสดใส|hello handsome|"
    r"two handsome|คำทำนายน่าร)",
    re.I,
)

STRIP_RE = re.compile(r"https?://\S+|t\.co/\S+|[＃#][^\s#]+|@\w+")


def body_text(t: str) -> str:
    t = STRIP_RE.sub(" ", t or "")
    t = re.sub(r"&amp;", "&", t)
    t = re.sub(r"&lt;", "<", t)
    t = re.sub(r"&gt;", ">", t)
    return re.sub(r"\s+", " ", t).strip()


def has_product_opinion(text: str) -> bool:
    b = body_text(text)
    if SIMILE_RE.search(b) and not re.search(
        r"(กินง่าย|กลิ่นธรรมชาติ|หวานไม่ปลอม|อยากซื้อ|ไปซื้อ|ไปลอง|ไปเหมา|อร่อย|จะกินทุกวัน)",
        b,
        re.I,
    ):
        return False
    return bool(PRODUCT_OPINION_RE.search(b))


def is_praise(text: str) -> bool:
    return bool(PRAISE_RE.search(text or ""))


def drop_topic(topics: str, *remove: str) -> str:
    parts = [p for p in (topics or "").split("|") if p and p not in remove]
    return "|".join(parts) if parts else "other"


def checky_expected(v1: dict, ch: dict) -> dict:
    exp = {f: v1[f] for f in CHECKY_FIELDS}
    if ch["verdict"] == "disagree":
        yl = parse_your_label(ch.get("your_label") or "")
        for f, val in yl.items():
            if f in exp:
                exp[f] = val
    return exp


def main() -> None:
    src = DATA / "labels_v1.csv"
    if not src.exists():
        src = DATA / "labels.csv"
    labels = load_csv(src)
    checky_rows = load_csv(DATA / "checky_results.csv")
    assert len(labels) == 975, len(labels)
    assert len(checky_rows) == 975, len(checky_rows)
    texts = load_full_text(labels)
    chk = {key(r): r for r in checky_rows}
    v1_map = {key(r): dict(r) for r in labels}

    unmatched_notes = []
    rows = []
    decisions = []  # audit

    # First pass: apply Checky field fixes + sentiment rule.
    for L in labels:
        k = key(L)
        ch = chk[k]
        row = dict(L)
        row["presenter_only"] = "false"
        po = False
        sent_reason = ""
        yl = parse_your_label(ch.get("your_label") or "") if ch["verdict"] == "disagree" else {}
        fields = (ch.get("field_disagreed") or "").split("|") if ch["verdict"] == "disagree" else []
        fields = [f for f in fields if f]

        # Type / topics / campaign from Checky. Never change the brand key.
        spam_flag = False
        if "type" in fields and "type" in yl:
            row["type"] = yl["type"]
        if "topics" in fields and "topics" in yl:
            row["topics"] = yl["topics"]
        if "campaign" in fields and "campaign" in yl:
            row["campaign"] = yl["campaign"]
        if "brand" in fields:
            spam_flag = True
            existing = (row.get("override_note") or "").strip()
            note = "hashtag spam; not about IF (Checky: should be excluded). brand key kept as if."
            row["override_note"] = (existing + " | " + note).strip(" |") if existing else note

        if "sentiment" in fields:
            proposed = yl.get("sentiment")
            sent, po_flag, reason = note_sentiment_decision(ch.get("note") or "")
            if sent is None:
                # fall back to Checky's proposed label after reading; record unlisted note
                sent = proposed
                unmatched_notes.append((norm_note(ch.get("note") or ""), proposed, row["evidence_quote"][:80]))
                reason = f"accepted Checky sentiment (unlisted note): {norm_note(ch.get('note') or '')[:80]}"
            row["sentiment"] = sent
            po = po_flag
            sent_reason = reason
            if po and has_product_opinion(texts.get(k) or row.get("evidence_quote") or ""):
                po = False
            # If user rule keeps presenter praise positive, drop misleading 'taste' when
            # Checky said the text is not about taste.
            n = norm_note(ch.get("note") or "")
            if po and ("diabetes" in n or "this sweetness" in n or "affection, not a taste" in n):
                row["topics"] = drop_topic(row["topics"], "taste")
            if "thanks Cocomax for caring for Billkin" in n:
                row["topics"] = drop_topic(row["topics"], "taste")
                po = False  # brand-care thanks, not presenter-only
                row["sentiment"] = "positive"
            if "handsome and clean like Cocomax" in n or "must follow the handsome presenter" in n:
                po = True
                row["sentiment"] = "positive"
        elif ch["verdict"] == "agree":
            sent_reason = "checky agreed"
        else:
            sent_reason = "checky disagreed on other fields only"

        if spam_flag:
            # keep type/sentiment/topics as-is (public/neutral/other) and flag
            pass

        row["presenter_only"] = "true" if po else "false"
        row["label_version"] = VERSION
        row["labeled_at"] = LABELED_AT
        row["_sent_reason"] = sent_reason
        row["_spam"] = spam_flag
        rows.append(row)
        decisions.append((k, sent_reason, po))

    by_key = {key(r): r for r in rows}

    # Second pass: apply user rule to presenter-only praise that Checky agreed
    # was neutral (they treated presenter praise as not counting for the brand).
    # Also mark already-positive presenter-only items.
    flipped_agreed = []
    marked_positive = []
    for r in rows:
        if r["item_url"] in EXPLICIT_PRESENTER_ONLY_URLS and r["sentiment"] != "negative":
            if r["sentiment"] != "positive" or r["presenter_only"] != "true":
                if r["sentiment"] != "positive":
                    flipped_agreed.append((key(r), (texts.get(key(r)) or "")[:200]))
                r["sentiment"] = "positive"
                r["presenter_only"] = "true"
                r["_sent_reason"] = "user rule: presenter praise positive"
            continue

        k = key(r)
        text = texts.get(k) or r.get("evidence_quote") or ""
        v1 = v1_map[k]
        ch = chk[k]
        already_po = r["presenter_only"] == "true"

        # Don't retag news, brand copy, paid sellers, negatives/mixed about the product,
        # or items we already decided are presenter_only.
        if r["type"] in ("news", "brand", "paid"):
            continue
        if r["_spam"]:
            continue

        # User-rule flip: agreed (or type-only disagree) neutral + presenter praise + no product opinion
        if r["sentiment"] == "neutral" and r["type"] == "fan" and is_praise(text) and not has_product_opinion(text):
            # Skip well-wishes / updates / engagement / chatter already set to neutral by Checky
            note = norm_note(ch.get("note") or "")
            skip_if = (
                "update notice" in note
                or "vlog notice" in note
                or "engagement push" in note
                or "task list" in note
                or "hashtags only" in note
                or "reply chatter" in note
                or "well-wishes" in note
                or "giveaway entry" in note
                or "winner confirmation" in note
                or "flavour suggestion" in note
                or "pitches another idol" in note
                or "fan plea" in note
                or "joke about a broke" in note
                or "shipping the presenter" in note
            )
            if ch["verdict"] == "agree" or (ch["verdict"] == "disagree" and "sentiment" not in (ch.get("field_disagreed") or "").split("|")):
                if not skip_if:
                    r["sentiment"] = "positive"
                    r["presenter_only"] = "true"
                    r["_sent_reason"] = "user rule: presenter praise positive"
                    flipped_agreed.append((k, text[:200]))
                    continue

        # Downgrade presenter_only when the body has a product/brand-move opinion.
        if r["presenter_only"] == "true" and has_product_opinion(text):
            r["presenter_only"] = "false"
            continue

        if already_po:
            continue

        # Mark already-positive presenter-only praise
        if r["sentiment"] == "positive" and r["type"] == "fan" and not has_product_opinion(text):
            # Emoji-only or praise-only or pairing-without-product still counts if
            # there's no product opinion. Pairing praise ("Billkin x Cocomax is a good
            # combo", "support both") IS about the brand move, so exclude those.
            b = body_text(text).lower()
            pairing = bool(re.search(
                r"(คอมโบ|combo|กับ cocomax|กับ unif|กับ if|และ cocomax|และ unif|"
                r"ส่งกำลังใจให้ทั้ง|พี่จ้าน กับ if|williamest for unif|"
                r"น้องเอสกับunif|all you need _ est|มาพร้อมกับพี่ unif)",
                b, re.I,
            ))
            if pairing:
                r["presenter_only"] = "false"
            else:
                r["presenter_only"] = "true"
                marked_positive.append((k, text[:180]))

    # checky_status / checky_note
    agree_n = disagree_n = 0
    disagree_reasons = Counter()
    for r in rows:
        k = key(r)
        ch = chk[k]
        v1 = v1_map[k]
        exp = checky_expected(v1, ch)
        diffs = []
        for f in CHECKY_FIELDS:
            if f == "brand":
                # we never change the brand key; Checky proposed brand=none for spam
                if exp["brand"] != r["brand"]:
                    diffs.append("brand")
                continue
            if (r.get(f) or "") != (exp.get(f) or ""):
                diffs.append(f)
        if not diffs:
            r["checky_status"] = "agree"
            r["checky_note"] = ""
            agree_n += 1
        else:
            r["checky_status"] = "disagree"
            if r.get("_spam"):
                note = "hashtag spam flagged; brand key kept as if (cannot set brand=none)"
            elif "sentiment" in diffs and r["presenter_only"] == "true" and r["sentiment"] == "positive" and exp.get("sentiment") != "positive":
                note = "user rule: presenter praise positive"
                if [d for d in diffs if d != "sentiment"]:
                    note += "; also " + ",".join(d for d in diffs if d != "sentiment")
            elif "sentiment" in diffs and r["_sent_reason"].startswith("user rule"):
                note = "user rule: presenter praise positive"
            elif diffs == ["topics"] and r["presenter_only"] == "true" and "taste" not in (r.get("topics") or "") and "taste" in (exp.get("topics") or ""):
                note = "dropped taste (not about the drink); user rule: presenter praise positive"
            else:
                note = "v2 differs from Checky on: " + ",".join(diffs)
                if r["_sent_reason"]:
                    note += f" ({r['_sent_reason']})"
            r["checky_note"] = note
            disagree_n += 1
            disagree_reasons[note.split(";")[0][:80]] += 1

    # Write labels.csv
    out_path = DATA / "labels.csv"
    with out_path.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS_V2, lineterminator="\n", extrasaction="ignore")
        w.writeheader()
        for r in rows:
            w.writerow({k: r.get(k, "") for k in FIELDS_V2})

    # -------- report --------
    def counts(rows, field):
        return Counter(r[field] for r in rows)

    print("=" * 80)
    print(f"labeled_at={LABELED_AT}  version={VERSION}  rows={len(rows)}")
    print(f"unmatched sentiment notes: {len(unmatched_notes)}")
    for n, prop, q in unmatched_notes:
        print(f"  UNLISTED [{prop}] {n}")
        print(f"    {q}")

    print("\n===== FIELD CHANGES vs v1 =====")
    v1_list = labels
    v2_list = rows
    for field in ("type", "sentiment", "topics", "campaign"):
        n = sum(1 for a, b in zip(v1_list, v2_list) if a[field] != b[field])
        print(f"\n{field}: {n} rows changed")
        trans = Counter((a[field], b[field]) for a, b in zip(v1_list, v2_list) if a[field] != b[field])
        for (old, new), c in trans.most_common():
            print(f"  {c:4d}  {old!r} -> {new!r}")

    print("\n===== TYPE TOTALS v1 -> v2 =====")
    print("v1", dict(counts(v1_list, "type")))
    print("v2", dict(counts(v2_list, "type")))

    print("\n===== SENTIMENT TOTALS v1 -> v2 =====")
    print("v1", dict(counts(v1_list, "sentiment")))
    print("v2", dict(counts(v2_list, "sentiment")))

    print("\n===== SENTIMENT SPLIT BY TYPE (v2) =====")
    ct = Counter((r["type"], r["sentiment"]) for r in v2_list)
    for (t, s), c in sorted(ct.items()):
        print(f"  {t:8} {s:10} {c}")

    print("\n===== SENTIMENT SPLIT BY TYPE x presenter_only (v2) =====")
    ct = Counter((r["type"], r["sentiment"], r["presenter_only"]) for r in v2_list)
    for (t, s, p), c in sorted(ct.items()):
        print(f"  {t:8} {s:10} po={p:5} {c}")

    print(f"\npresenter_only=true: {sum(1 for r in v2_list if r['presenter_only']=='true')}")
    print(f"  of which flipped from agreed-neutral: {len(flipped_agreed)}")
    print(f"  of which marked on already-positive: {len(marked_positive)}")
    print("\n-- flipped agreed-neutral --")
    for k, t in flipped_agreed:
        print(f"  {k[1]:8} {k[0]}")
        print(f"    {t}")
        print()

    print("\n===== NEGATIVES (v2) =====")
    negs = [r for r in v2_list if r["sentiment"] == "negative"]
    print("count", len(negs))
    for r in negs:
        v1s = v1_map[key(r)]["sentiment"]
        print("-" * 70)
        print(f"{r['brand']} type={r['type']} topics={r['topics']} camp={r['campaign']}")
        print(f"  v1_sent={v1s}  po={r['presenter_only']}  checky={r['checky_status']} {r['checky_note']}")
        print(f"  quote: {r['evidence_quote']}")
        print(f"  url: {r['item_url']}")

    print("\n===== MIXED (v2) =====")
    mix = [r for r in v2_list if r["sentiment"] == "mixed"]
    print("count", len(mix))
    for r in mix:
        v1s = v1_map[key(r)]["sentiment"]
        print("-" * 70)
        print(f"{r['brand']} type={r['type']} topics={r['topics']}")
        print(f"  v1_sent={v1s}  po={r['presenter_only']}  checky={r['checky_status']} {r['checky_note']}")
        print(f"  quote: {r['evidence_quote']}")
        print(f"  url: {r['item_url']}")

    print("\n===== CHECKY AGREEMENT v2 =====")
    print(f"agree={agree_n}  disagree={disagree_n}  rate={agree_n/975:.1%}")
    print("disagree reasons:")
    for n, c in disagree_reasons.most_common():
        print(f"  {c:4d}  {n}")

    # vs Checky original 690/975
    print(f"\nChecky original agreement with v1: 690/975 = 70.8%")
    print(f"v2 agreement with Checky: {agree_n}/975 = {agree_n/975:.1%}")

    # paid count check
    print("\npaid v2", sum(1 for r in v2_list if r["type"] == "paid"), "(Checky expected 23)")

    # sanity: keys preserved, row count
    assert [key(a) for a in v1_list] == [key(b) for b in v2_list]
    print("\nOK: 975 rows, keys and order preserved.")
    print("wrote", out_path)


if __name__ == "__main__":
    main()
