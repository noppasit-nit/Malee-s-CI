/* Malee's CI. Every figure is a button with data-evidence. No source, no number. */
(function () {
  const I18N = {
    en: {
      eyebrow: "Competitor intelligence",
      tagline: "Malee Group. For the business analyst, the team lead, and management meetings.",
      collected: "Collected",
      nav_summary: "Summary",
      nav_frequency: "Frequency",
      nav_timeline: "Timeline",
      nav_prices: "Prices",
      nav_sentiment: "Sentiment",
      nav_compare: "Comparison",
      nav_coverage: "Coverage",
      nav_methods: "Methods",
      tab_overview: "Overview",
      tab_sentiment: "Sentiment",
      tab_campaigns: "Campaigns and frequency",
      tab_timeline: "Timeline",
      tab_prices: "Prices",
      tab_coverage: "Coverage and methods",
      actions_title: "Actions for Malee",
      actions_do: "What to do",
      actions_why: "Why",
      score_all: "All posts",
      score_nofan: "Product sentiment (no presenter effect)",
      praise_on: "Include presenter-only praise",
      presenter_tag: "Presenter",
      rule_note: "of the disagreements are only the presenter-praise rule. Checky had marked that praise neutral. The working label keeps it positive.",
      checky_file: "Checky results",
      indicative: "Indicative only",
      vs_period: "Vs an earlier period",
      driving: "What's driving it",
      why_score: "Why this score?",
      lifted: "Pushed up",
      pulled: "Pulled down",
      complaints: "Complaints",
      trend: "Score by week",
      trend_empty: "Not enough weeks to show a trend.",
      healthy: "Healthy",
      watch: "Watch",
      risk: "At risk",
      open_brand: "Open this brand",
      filters: "Filters",
      all: "All",
      from: "From",
      to: "To",
      brands: "Brands",
      channel: "Channel",
      type: "Type",
      presenter_on: "Include presenter posts",
      reset: "Reset filters",
      all_dates: "All collected dates",
      showing: "Showing",
      summary_title: "Executive summary",
      summary_hint: "Key moves in the briefing window. Each figure opens the source, the collected date, and the method.",
      so_what: "So what",
      then_what: "Then what",
      evidence: "Evidence",
      no_summary: "No briefing file yet.",
      freq_title: "Campaign and posting frequency",
      freq_hint: "Posts in the collected files, by brand, channel, and week. A week with no row is not shown. An empty week is not a measured zero.",
      week_of: "Week of",
      monday: "Weeks start on Monday, Bangkok time.",
      no_posts: "No posts in the collected files for this filter.",
      reactions: "Reactions",
      comments: "Comments",
      shares: "Shares",
      likes: "Likes",
      reposts: "Reposts",
      replies: "Replies",
      quotes: "Quotes",
      impressions: "Impressions, as returned",
      hold_title: "Instagram and TikTok",
      hold_note: "Followers only, on hold. These are profile totals from the access test, not a post feed. Where the page text and the page data disagree, both figures are shown.",
      hold_pill: "Followers only, on hold",
      followers_json: "Followers in the page data",
      profile_posts: "Posts on the profile",
      caveat_title: "How to read this",
      caveat_x: "X volume is driven by fan bursts. A larger total is not a larger brand campaign, and the brands are not strictly comparable.",
      caveat_comments: "Facebook comments are previews only, about 10 per post, not the full thread.",
      caveat_ads: "Tipco ad listings are the first page only. Missing IDs are not estimated.",
      caveat_labels: "Every label is still pending an independent check. Sentiment here is the working label, not a signed-off score.",
      fb_metrics_as_shown: "As shown on the posts",
      active_meta_ads_matching: "Matching active ads",
      labeled_items: "Labeled items",
      cant_open: "Couldn't open",
      sent_positive: "Positive",
      sent_neutral: "Neutral",
      sent_negative: "Negative",
      sent_mixed: "Mixed",
      sentiment_hint: "Each n is the number of labeled items in this filter. Open n to see those items.",
      page_posts: "Page posts and public mentions",
      preview_comments: "Preview comments saved",
      saved_ads: "Active ads saved from the library",
      ads_title: "Meta active ads",
      ads_note: "The official count and the IDs saved in the file are both shown. Where they differ, the missing IDs are not estimated. These snapshots stay in place when the date filter changes.",
      official: "Official count",
      listed: "Listed in the file",
      ids_complete: "Listed IDs match the official count",
      ids_gap: "Listed IDs do not cover the official count",
      more_pages: "The library said there is another page",
      one_page: "The library said there is no further page",
      timeline_title: "Launches, presenters and activities",
      no_activities: "No activities file yet.",
      prices_title: "Products and prices",
      prices_note: "Prices are out of scope for now. The table is ready for a prices file. Nothing here is estimated.",
      price: "Price",
      product: "Product",
      category: "Category",
      price_min: "Minimum price",
      price_max: "Maximum price",
      source: "Source",
      date: "Date",
      brand: "Brand",
      sentiment_title: "Sentiment and top topics",
      no_labels: "No labels file yet.",
      sentiment_split: "Sentiment",
      top_topics: "Top topics",
      by_campaign: "Sentiment by campaign",
      feed: "Labeled items",
      n_label: "Labeled items in this filter",
      no_campaign: "No campaign tag",
      compare_title: "Malee and competitors",
      compare_hint: "Counts use only rows inside the date filter. Account figures and the ad-library totals are snapshots. They keep their own collected date.",
      fb_posts: "Facebook page posts in the selected dates",
      x_mentions: "X public mentions in the selected dates",
      comments_saved: "Preview comments saved on those posts",
      ads_started: "Saved active ads with a start date in the selected dates",
      reaction_sum: "Facebook reactions added up, plain integers only",
      rounded_posts: "Posts whose reaction count is rounded on screen",
      x_likes: "X likes added up, plain integers only",
      snapshots: "Snapshots",
      account: "Account",
      followers: "Followers",
      following: "Following",
      account_posts: "Posts on the account",
      nov_posts: "November posts by this account",
      last_post: "Last post",
      role: "Role",
      coverage_title: "Data coverage",
      coverage_note: "This is the state of the files, not the date filter. Status words are complete, partial, no data, on hold, or parked.",
      no_coverage: "No coverage file yet.",
      open_source: "Open source",
      status_complete: "Complete",
      status_partial: "Partial",
      status_hold: "On hold",
      status_parked: "Parked",
      status_active: "Active",
      no_data: "no data",
      filter_empty: "Nothing in the collected files matches this filter.",
      us: "Us",
      checked: "Checked",
      needs_review: "Needs review",
      pending: "Pending",
      pilot_title: "Second check",
      pilot_intro: "Checked means the working label agrees with Checky. Needs review means it still differs. The note on a badge is the reason. Turning pilot mode off removes this box, the badges, and the feedback button.",
      agree: "Agree",
      disagree: "Disagree",
      pending_count: "Pending",
      agreement: "Agreement, agree among the labels marked agree or disagree",
      is_this_right: "Is this right?",
      note_placeholder: "Optional note",
      send: "Send",
      sent: "Sent",
      send_failed: "Could not send",
      close: "Close",
      method: "Method",
      topics: "Topics",
      campaign: "Campaign"
    },
    th: {
      eyebrow: "ข้อมูลคู่แข่ง",
      tagline: "มาลี กรุ๊ป สำหรับนักวิเคราะห์ธุรกิจ หัวหน้าทีม และการประชุมผู้บริหาร",
      collected: "วันที่เก็บ",
      nav_summary: "สรุป",
      nav_frequency: "ความถี่",
      nav_timeline: "ไทม์ไลน์",
      nav_prices: "ราคา",
      nav_sentiment: "ความรู้สึก",
      nav_compare: "เปรียบเทียบ",
      nav_coverage: "ความครอบคลุม",
      nav_methods: "วิธีเก็บ",
      tab_overview: "ภาพรวม",
      tab_sentiment: "ความรู้สึก",
      tab_campaigns: "แคมเปญและความถี่",
      tab_timeline: "ไทม์ไลน์",
      tab_prices: "ราคา",
      tab_coverage: "ความครอบคลุมและวิธีเก็บ",
      actions_title: "สิ่งที่มาลีควรทำ",
      actions_do: "ทำอะไร",
      actions_why: "เพราะอะไร",
      score_all: "ทุกโพสต์",
      score_nofan: "ความรู้สึกต่อสินค้า (ไม่นับผลพรีเซนเตอร์)",
      praise_on: "รวมคำชมเฉพาะพรีเซนเตอร์",
      presenter_tag: "พรีเซนเตอร์",
      rule_note: "ของความเห็นที่ไม่ตรงกัน เป็นกฎคำชมพรีเซนเตอร์เท่านั้น Checky มาร์กว่ากลางๆ ป้ายที่ใช้อยู่คงไว้เป็นเชิงบวก",
      checky_file: "ผลการตรวจของ Checky",
      indicative: "ใช้ดูแนวทางเท่านั้น",
      vs_period: "เทียบกับช่วงก่อนหน้า",
      driving: "อะไรเป็นตัวขับ",
      why_score: "ทำไมได้คะแนนนี้",
      lifted: "ดันขึ้น",
      pulled: "ดึงลง",
      complaints: "เรื่องร้องเรียน",
      trend: "คะแนนรายสัปดาห์",
      trend_empty: "ยังมีสัปดาห์ไม่พอสำหรับแนวโน้ม",
      healthy: "ดี",
      watch: "เฝ้าระวัง",
      risk: "เสี่ยง",
      open_brand: "เปิดแบรนด์นี้",
      filters: "ตัวกรอง",
      all: "ทั้งหมด",
      from: "จาก",
      to: "ถึง",
      brands: "แบรนด์",
      channel: "ช่องทาง",
      type: "ประเภท",
      presenter_on: "รวมโพสต์พรีเซนเตอร์",
      reset: "ล้างตัวกรอง",
      all_dates: "ทุกวันที่เก็บมา",
      showing: "กำลังดู",
      summary_title: "สรุปสำหรับผู้บริหาร",
      summary_hint: "ประเด็นสำคัญในช่วงของบรีฟ แต่ละตัวเลขเปิดแหล่งที่มา วันที่เก็บ และวิธีเก็บ",
      so_what: "แล้วอย่างไร",
      then_what: "ทำอะไรต่อ",
      evidence: "หลักฐาน",
      no_summary: "ยังไม่มีไฟล์บรีฟ",
      freq_title: "ความถี่แคมเปญและโพสต์",
      freq_hint: "โพสต์ที่อยู่ในไฟล์ที่เก็บมา แยกตามแบรนด์ ช่องทาง และสัปดาห์ สัปดาห์ที่ไม่มีแถวจะไม่ถูกแสดง ช่องว่างไม่ใช่ศูนย์ที่วัดได้",
      week_of: "สัปดาห์ของ",
      monday: "สัปดาห์เริ่มวันจันทร์ ตามเวลาไทย",
      no_posts: "ไม่มีโพสต์ในไฟล์สำหรับตัวกรองนี้",
      reactions: "ปฏิกิริยา",
      comments: "คอมเมนต์",
      shares: "แชร์",
      likes: "ถูกใจ",
      reposts: "รีโพสต์",
      replies: "ตอบกลับ",
      quotes: "โควต",
      impressions: "อิมเพรสชัน ตามที่ระบบส่งมา",
      hold_title: "อินสตาแกรมและติ๊กต็อก",
      hold_note: "เฉพาะผู้ติดตาม และพักไว้ ตัวเลขนี้คือยอดบนโปรไฟล์จากการทดสอบการเข้าถึง ไม่ใช่ฟีดโพสต์ ถ้าข้อความบนหน้ากับข้อมูลในหน้าไม่ตรงกัน จะแสดงทั้งสองตัว",
      hold_pill: "เฉพาะผู้ติดตาม พักไว้",
      followers_json: "ผู้ติดตามในข้อมูลของหน้า",
      profile_posts: "โพสต์บนโปรไฟล์",
      caveat_title: "วิธีอ่านหน้านี้",
      caveat_x: "ปริมาณบน X มาจากกระแสแฟนเป็นหลัก ยอดที่มากกว่าไม่ได้แปลว่าแคมเปญของแบรนด์ใหญ่กว่า และแบรนด์ต่างๆ เทียบกันตรงๆ ไม่ได้",
      caveat_comments: "คอมเมนต์เฟซบุ๊กเป็นแค่ตัวอย่าง ประมาณ 10 ต่อโพสต์ ไม่ใช่ทั้งเธรด",
      caveat_ads: "รายการโฆษณาของทิปโก้มีแค่หน้าแรก ไม่มีการประมาณรหัสที่ขาด",
      caveat_labels: "ป้ายกำกับทุกแถวยังรอการตรวจอิสระ ความรู้สึกที่นี่คือป้ายที่ใช้ทำงาน ยังไม่ใช่คะแนนที่เซ็นรับรอง",
      fb_metrics_as_shown: "ตามที่เห็นบนโพสต์",
      active_meta_ads_matching: "โฆษณาที่กำลังทำงานที่ตรงกัน",
      labeled_items: "รายการที่ติดป้าย",
      cant_open: "เปิดไม่ไหว",
      sent_positive: "เชิงบวก",
      sent_neutral: "กลางๆ",
      sent_negative: "เชิงลบ",
      sent_mixed: "ปนกัน",
      sentiment_hint: "n คือจำนวนรายการที่ติดป้ายในช่วงตัวกรองนี้ กดที่ n เพื่อดูรายการเหล่านั้น",
      page_posts: "โพสต์เพจและการพูดถึงสาธารณะ",
      preview_comments: "คอมเมนต์ตัวอย่างที่เก็บไว้",
      saved_ads: "โฆษณาที่กำลังทำงานที่บันทึกจากคลัง",
      ads_title: "โฆษณา Meta ที่กำลังทำงาน",
      ads_note: "แสดงทั้งจำนวนตามระบบและรหัสที่อยู่ในไฟล์ ถ้าสองตัวไม่ตรงกัน จะไม่ประมาณรหัสที่ขาด ภาพนี้ไม่ขยับตามตัวกรองวันที่",
      official: "จำนวนตามระบบ",
      listed: "ที่อยู่ในไฟล์",
      ids_complete: "รหัสที่เก็บมาครบตามจำนวนของระบบ",
      ids_gap: "รหัสที่เก็บมายังไม่ครอบคลุมจำนวนของระบบ",
      more_pages: "คลังบอกว่ายังมีหน้าถัดไป",
      one_page: "คลังบอกว่าไม่มีหน้าถัดไป",
      timeline_title: "การเปิดตัว พรีเซนเตอร์ และกิจกรรม",
      no_activities: "ยังไม่มีไฟล์กิจกรรม",
      prices_title: "สินค้าและราคา",
      prices_note: "ราคายังไม่เก็บในรอบนี้ ตารางพร้อมแล้วเมื่อมีไฟล์ราคา ไม่มีการประมาณราคา",
      price: "ราคา",
      product: "สินค้า",
      category: "หมวด",
      price_min: "ราคาต่ำสุด",
      price_max: "ราคาสูงสุด",
      source: "แหล่ง",
      date: "วันที่",
      brand: "แบรนด์",
      sentiment_title: "ความรู้สึกและหัวข้อที่พูดถึง",
      no_labels: "ยังไม่มีไฟล์ป้ายกำกับ",
      sentiment_split: "ความรู้สึก",
      top_topics: "หัวข้อที่พูดถึงมาก",
      by_campaign: "ความรู้สึกตามแคมเปญ",
      feed: "รายการที่ติดป้าย",
      n_label: "รายการที่ติดป้ายในช่วงตัวกรองนี้",
      no_campaign: "ไม่มีป้ายแคมเปญ",
      compare_title: "มาลีเทียบกับคู่แข่ง",
      compare_hint: "จำนวนนับเฉพาะแถวที่อยู่ในช่วงวันที่ ตัวเลขบัญชีและยอดคลังโฆษณาเป็นภาพ ณ วันที่เก็บของมันเอง",
      fb_posts: "โพสต์เพจเฟซบุ๊กในช่วงวันที่ที่เลือก",
      x_mentions: "การพูดถึงสาธารณะบน X ในช่วงวันที่ที่เลือก",
      comments_saved: "คอมเมนต์ตัวอย่างที่เก็บจากโพสต์เหล่านั้น",
      ads_started: "โฆษณาที่กำลังทำงานในไฟล์ ที่วันเริ่มอยู่ในช่วงวันที่ที่เลือก",
      reaction_sum: "ผลบวกปฏิกิริยาเฟซบุ๊ก เฉพาะจำนวนเต็มธรรมดา",
      rounded_posts: "โพสต์ที่จำนวนปฏิกิริยาถูกปัดบนหน้าจอ",
      x_likes: "ผลบวกถูกใจบน X เฉพาะจำนวนเต็มธรรมดา",
      snapshots: "ภาพ ณ วันที่เก็บ",
      account: "บัญชี",
      followers: "ผู้ติดตาม",
      following: "กำลังติดตาม",
      account_posts: "โพสต์บนบัญชี",
      nov_posts: "โพสต์เดือนพฤศจิกายนของบัญชีนี้",
      last_post: "โพสต์ล่าสุด",
      role: "บทบาท",
      coverage_title: "ความครอบคลุมของข้อมูล",
      coverage_note: "นี่คือสถานะของไฟล์ ไม่ใช่ตัวกรองวันที่ สถานะมี ครบ บางส่วน ไม่มีข้อมูล พักไว้ หรือยังไม่เปิด",
      no_coverage: "ยังไม่มีไฟล์ความครอบคลุม",
      open_source: "เปิดแหล่งที่มา",
      status_complete: "ครบ",
      status_partial: "บางส่วน",
      status_hold: "พักไว้",
      status_parked: "ยังไม่เปิด",
      status_active: "ใช้งาน",
      no_data: "ไม่มีข้อมูล",
      filter_empty: "ไม่มีแถวในไฟล์ที่ตรงกับตัวกรองนี้",
      us: "เรา",
      checked: "ตรวจแล้ว",
      needs_review: "ต้องทบทวน",
      pending: "รอตรวจ",
      pilot_title: "การตรวจซ้ำ",
      pilot_intro: "ตรวจแล้ว หมายถึงป้ายที่ใช้อยู่ตรงกับ Checky ต้องทบทวน หมายถึงยังไม่ตรง ข้อความบนป้ายคือเหตุผล ปิดโหมดทดลองแล้วกล่องนี้ ป้าย และปุ่มส่งความเห็นจะหายไป",
      agree: "เห็นด้วย",
      disagree: "ไม่เห็นด้วย",
      pending_count: "รอตรวจ",
      agreement: "อัตราที่เห็นตรงกัน คือจำนวนที่เห็นด้วย เทียบกับป้ายที่ถูกมาร์กว่าเห็นด้วยหรือไม่เห็นด้วย",
      is_this_right: "ข้อมูลนี้ถูกไหม",
      note_placeholder: "บันทึกเพิ่ม ถ้ามี",
      send: "ส่ง",
      sent: "ส่งแล้ว",
      send_failed: "ส่งไม่สำเร็จ",
      close: "ปิด",
      method: "วิธีเก็บ",
      topics: "หัวข้อ",
      campaign: "แคมเปญ"
    }
  };

  const MONTHS = {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    th: ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."]
  };

  const state = {
    lang: "en",
    brands: new Set(),
    channel: "all",
    from: "",
    to: "",
    types: new Set(),
    presenter: true,
    praise: true,
    priceProduct: "all",
    priceCategory: "all",
    priceMin: "",
    priceMax: "",
    data: null,
    charts: [],
    tab: "overview",
    focus: null,
    lastPosts: []
  };

  const MEASUREMENT = /(?<![A-Za-z0-9])\d+(?![A-Za-z0-9-])/;

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }
  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function enc(value) {
    return encodeURIComponent(JSON.stringify(value));
  }
  function hasMeasurement(text) {
    return MEASUREMENT.test(String(text || ""));
  }
  function goodSource(source) {
    return source && String(source.url || "").startsWith("http") && source.collected_at && source.method;
  }
  function nodata() {
    return '<span class="nodata">' + esc(t("no_data")) + "</span>";
  }
  function fmtDate(iso) {
    if (!iso) return "";
    const parts = String(iso).slice(0, 10).split("-");
    if (parts.length !== 3 || parts.some(function (part) { return !/^\d+$/.test(part); })) return "";
    const month = MONTHS[state.lang][Number(parts[1]) - 1];
    if (!month) return "";
    return Number(parts[2]) + " " + month + " " + parts[0];
  }
  function when(iso) {
    const label = fmtDate(iso);
    if (!label) return nodata();
    return '<time class="when" datetime="' + esc(String(iso).slice(0, 10)) + '">' + esc(label) + "</time>";
  }
  function metric(entry, extraClass) {
    if (!entry || !Array.isArray(entry.sources) || !entry.sources.length || !entry.sources.every(goodSource)) {
      return nodata();
    }
    if (String(entry.display ?? "").trim() === "") return nodata();
    return '<button type="button" class="ev metric ' + (extraClass || "") + '" data-evidence="' + enc(entry.sources) + '">' + esc(entry.display) + "</button>";
  }
  function nMetric(rows) {
    const counted = countMetric(rows, function (item) { return labelSources(item)[0]; });
    return '<span class="pair"><span class="k">n</span> ' + metric(counted, "sentiment-n") + "</span>";
  }
  function sourcedText(text, sources) {
    if (!text) return "";
    if (!hasMeasurement(text)) return esc(text);
    if (!sources || !sources.every(goodSource)) return nodata();
    return '<span class="ev" data-evidence="' + enc(sources) + '">' + esc(text) + "</span>";
  }
  function countMetric(rows, sourceFor) {
    if (!rows.length) return null;
    const sources = rows.map(sourceFor);
    if (!sources.every(goodSource)) return null;
    return { display: String(rows.length), sources: sources };
  }
  function sumMetric(rows, pick) {
    const sources = [];
    let total = 0;
    rows.forEach(function (row) {
      const entry = pick(row);
      if (!entry || !entry.summable || !entry.sources || !entry.sources.every(goodSource)) return;
      total += Number(entry.display);
      entry.sources.forEach(function (source) { sources.push(source); });
    });
    if (!sources.length) return null;
    return { display: String(total), sources: sources };
  }
  function itemSources(item) {
    if (!goodSource(item)) return [];
    return [{ url: item.url, collected_at: item.collected_at, method: item.method, label: String(item.title || "").slice(0, 80) }];
  }
  function quote(text, sources) {
    if (!text) return "";
    if (!sources || !sources.length || !sources.every(goodSource)) {
      if (hasMeasurement(text)) return "";
      return '<p class="plain">' + esc(text) + "</p>";
    }
    return '<a class="ev quote" data-evidence="' + enc(sources) + '" href="' + esc(sources[0].url) + '" target="_blank" rel="noopener">' + esc(text) + "</a>";
  }
  function brandName(id) {
    const brand = (state.data.brands || []).find(function (row) { return row.id === id; });
    return brand ? brand.name : id;
  }
  function channelName(id) {
    const channel = (state.data.channels || []).find(function (row) { return row.id === id; });
    if (!channel) return String(id || "").replace(/_/g, " ");
    return state.lang === "th" ? channel.label_th : channel.label_en;
  }
  function typeName(id) {
    const row = (state.data.types || []).find(function (entry) { return entry.id === id; });
    if (!row) return id;
    return state.lang === "th" ? row.th : row.en;
  }
  function statusLabel(status) {
    const map = {
      complete: "status_complete",
      partial: "status_partial",
      no_data: "no_data",
      on_hold: "status_hold",
      parked: "status_parked",
      active: "status_active"
    };
    return t(map[status] || "no_data");
  }
  function selectedBrands() {
    return state.data.brands.filter(function (brand) { return state.brands.has(brand.id); });
  }
  function inDates(date) {
    if (!date) return !(state.from || state.to);
    if (state.from && date < state.from) return false;
    if (state.to && date > state.to) return false;
    return true;
  }
  function itemVisible(item) {
    if (!state.brands.has(item.brand)) return false;
    if (state.channel !== "all" && item.channel !== state.channel) return false;
    if (!inDates(item.date)) return false;
    if (!state.types.has(item.type)) return false;
    if (!state.presenter && (item.type === "fan" || item.presenter)) return false;
    if (!state.praise && (item.presenter_only || (item.label && item.label.presenter_only))) return false;
    return true;
  }
  function snapVisible(row) {
    if (row.brand && !state.brands.has(row.brand)) return false;
    if (state.channel !== "all" && row.channel !== state.channel) return false;
    return true;
  }

  function paintStatic() {
    document.documentElement.lang = state.lang === "th" ? "th" : "en";
    document.body.dataset.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.getElementById("lang-en").setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
    document.getElementById("lang-th").setAttribute("aria-pressed", state.lang === "th" ? "true" : "false");
  }

  function buildFilters() {
    const data = state.data;
    const brands = data.brands.map(function (brand) {
      const checked = state.brands.has(brand.id) ? " checked" : "";
      return '<label class="chk"><input type="checkbox" name="brand" value="' + esc(brand.id) + '"' + checked + "> <span>" + esc(brand.name) + "</span></label>";
    }).join("");
    const channelOptions = ['<option value="all">' + esc(t("all")) + "</option>"].concat(data.channels.map(function (channel) {
      const selected = state.channel === channel.id ? " selected" : "";
      const label = state.lang === "th" ? channel.label_th : channel.label_en;
      return '<option value="' + esc(channel.id) + '"' + selected + ">" + esc(label) + "</option>";
    })).join("");
    const types = data.types.map(function (entry) {
      const checked = state.types.has(entry.id) ? " checked" : "";
      const label = state.lang === "th" ? entry.th : entry.en;
      return '<label class="chk"><input type="checkbox" name="type" value="' + esc(entry.id) + '"' + checked + "> <span>" + esc(label) + "</span></label>";
    }).join("");
    document.getElementById("filters").innerHTML =
      '<div class="fblock"><span class="k">' + esc(t("brands")) + '</span><div class="checks">' + brands + "</div></div>" +
      '<label class="fblock"><span class="k">' + esc(t("channel")) + '</span><select id="channel">' + channelOptions + "</select></label>" +
      '<label class="fblock"><span class="k">' + esc(t("from")) + '</span><input id="from" type="date" value="' + esc(state.from) + '"></label>' +
      '<label class="fblock"><span class="k">' + esc(t("to")) + '</span><input id="to" type="date" value="' + esc(state.to) + '"></label>' +
      '<div class="fblock"><span class="k">' + esc(t("type")) + '</span><div class="checks">' + types + "</div></div>" +
      '<label class="chk"><input id="presenter" type="checkbox"' + (state.presenter ? " checked" : "") + "> <span>" + esc(t("presenter_on")) + "</span></label>" +
      '<label class="chk"><input id="praise" type="checkbox"' + (state.praise ? " checked" : "") + "> <span>" + esc(t("praise_on")) + "</span></label>" +
      '<button type="button" class="ghost" id="all-dates">' + esc(t("all_dates")) + "</button>" +
      '<button type="button" class="ghost" id="reset">' + esc(t("reset")) + "</button>";
  }

  function readFilters() {
    state.brands = new Set([].map.call(document.querySelectorAll('input[name="brand"]'), function (input) {
      return input.checked ? input.value : "";
    }).filter(Boolean));
    state.types = new Set([].map.call(document.querySelectorAll('input[name="type"]'), function (input) {
      return input.checked ? input.value : "";
    }).filter(Boolean));
    state.channel = document.getElementById("channel").value;
    state.from = document.getElementById("from").value;
    state.to = document.getElementById("to").value;
    state.presenter = document.getElementById("presenter").checked;
    state.praise = document.getElementById("praise").checked;
  }

  function applyDefaults() {
    const defaults = state.data.meta.defaults || {};
    state.from = defaults.date_from || "";
    state.to = defaults.date_to || "";
    state.presenter = defaults.include_presenter !== false;
    state.praise = defaults.include_praise !== false;
    state.brands = new Set(state.data.brands.map(function (brand) { return brand.id; }));
    state.types = new Set(state.data.types.map(function (entry) { return entry.id; }));
    if (defaults.include_fan === false) state.types.delete("fan");
    state.channel = "all";
    state.priceProduct = "all";
    state.priceCategory = "all";
    state.priceMin = "";
    state.priceMax = "";
  }

  function setAllDates() {
    const dates = state.data.items.map(function (item) { return item.date; }).filter(Boolean).sort();
    state.from = dates[0] || "";
    state.to = (state.data.meta.collected_date || dates[dates.length - 1] || "").slice(0, 10);
  }

  function badge(item) {
    if (!state.data.meta.pilot_mode || !item.label) return "";
    const status = item.label.checky_status || "pending";
    const key = status === "agree" ? "checked" : status === "disagree" ? "needs_review" : status === "cant_open" ? "cant_open" : "pending";
    const hover = item.label.checky_note ? ' title="' + esc(item.label.checky_note) + '"' : "";
    return '<span class="pilot badge badge-' + esc(status) + '" data-pilot="1"' + hover + ">" + esc(t(key)) + "</span>";
  }
  function praiseBadge(item) {
    const flagged = item.presenter_only || (item.label && item.label.presenter_only);
    if (!flagged) return "";
    return '<span class="pill presenter-tag">' + esc(t("presenter_tag")) + "</span>";
  }

  function feedbackButton(item) {
    if (!state.data.meta.pilot_mode || !state.data.meta.feedback_url || !item.url) return "";
    return '<button type="button" class="ghost pilot feedback" data-pilot="1" data-item-url="' + esc(item.url) + '" data-brand="' + esc(item.brand) + '" data-channel="' + esc(item.channel) + '">' + esc(t("is_this_right")) + "</button>";
  }

  function labelSources(item) {
    if (!item.label || !item.url || !item.label.labeled_at || !item.label.method) return itemSources(item);
    return [{ url: item.url, collected_at: item.label.labeled_at, method: item.label.method, label: item.label.sentiment || "" }];
  }

  function postCard(item) {
    const bits = [];
    const fields = item.channel === "x"
      ? [["likes", "likes"], ["reposts", "reposts"], ["replies", "replies"], ["quotes", "quotes"], ["impressions", "impressions"]]
      : [["reactions", "reactions"], ["comments", "comments"], ["shares", "shares"]];
    if (item.kind === "post" && item.channel !== "pantip" && item.channel !== "news") {
      fields.forEach(function (pair) {
        const entry = item.metrics ? item.metrics[pair[0]] : null;
        bits.push('<span class="pair"><span class="k">' + esc(t(pair[1])) + "</span> " + (entry ? metric(entry) : nodata()) + "</span>");
      });
    }
    return '<article class="post">' +
      '<div class="post-top"><strong>' + esc(brandName(item.brand)) + "</strong><span>" + esc(channelName(item.channel)) + "</span><span>" + esc(typeName(item.type)) + "</span>" + when(item.datetime || item.date) + praiseBadge(item) + badge(item) + "</div>" +
      quote(item.title, itemSources(item)) +
      (bits.length ? '<div class="mrow">' + bits.join("") + "</div>" : "") +
      feedbackButton(item) +
      "</article>";
  }

  const SCORE_AS_OF = "2026-11-30";
  const SCORE_WEIGHT = { new: 1, recent: 0.75, year: 0.4, old: 0.1, unk: 0.1 };
  const LOW_N = 10;

  function ageDays(iso) {
    if (!iso || String(iso).length < 10) return null;
    const parts = String(iso).slice(0, 10).split("-");
    if (parts.length !== 3) return null;
    const asOf = Date.UTC(2026, 10, 30);
    const day = Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (!Number.isFinite(day)) return null;
    return Math.round((asOf - day) / 86400000);
  }
  function scoreBucket(age) {
    if (age == null || age < 0) return "unk";
    if (age <= 7) return "new";
    if (age <= 30) return "recent";
    if (age <= 365) return "year";
    return "old";
  }
  function sentimentValue(item) {
    const label = item.label || {};
    const sentiment = label.sentiment;
    const severe = sentiment === "negative" && (label.topics || []).indexOf("quality complaint") !== -1;
    if (sentiment === "positive") return { v: 1, m: 1 };
    if (sentiment === "negative") return severe ? { v: -2, m: 2 } : { v: -1, m: 1 };
    if (sentiment === "neutral" || sentiment === "mixed") return { v: 0, m: 1 };
    return null;
  }
  function healthOf(rows) {
    let num = 0;
    let den = 0;
    const used = [];
    rows.forEach(function (row) {
      const value = sentimentValue(row);
      if (!value) return;
      const weight = SCORE_WEIGHT[scoreBucket(ageDays(row.date))];
      num += weight * value.v;
      den += weight * value.m;
      used.push(row);
    });
    const score = den ? Math.round(50 + 50 * num / den) : null;
    return { n: used.length, score: score, num: num, den: den, rows: used };
  }
  function productPool() {
    return state.data.items.filter(function (item) {
      if (!item.label) return false;
      if (!state.brands.has(item.brand)) return false;
      if (state.channel !== "all" && item.channel !== state.channel) return false;
      if (!inDates(item.date)) return false;
      if (item.type === "fan" || item.presenter || item.presenter_only || (item.label && item.label.presenter_only)) return false;
      if (!state.types.has(item.type)) return false;
      return true;
    });
  }
  function labeledPool(dropFans) {
    return state.data.items.filter(function (item) {
      if (!item.label) return false;
      if (!state.brands.has(item.brand)) return false;
      if (state.channel !== "all" && item.channel !== state.channel) return false;
      if (!inDates(item.date)) return false;
      if (!state.types.has(item.type)) return false;
      if (!state.praise && (item.presenter_only || (item.label && item.label.presenter_only))) return false;
      if ((dropFans || !state.presenter) && (item.type === "fan" || item.presenter)) return false;
      return true;
    });
  }
  function scoreSources(rows) {
    return rows.map(function (item) { return labelSources(item)[0]; }).filter(goodSource);
  }
  function scoreButton(health, brand, kind) {
    if (health.score == null || !health.n) return nodata();
    const sources = scoreSources(health.rows);
    if (sources.length !== health.n) return nodata();
    const indicative = health.n < LOW_N ? " indicative" : "";
    return '<button type="button" class="ev metric score-num' + indicative + '" data-brand="' + esc(brand) + '" data-score="' + kind + '" data-evidence="' + enc(sources) + '">' + esc(String(health.score)) + "</button>";
  }
  function nButton(health, brand, kind) {
    if (!health.n) return nodata();
    const sources = scoreSources(health.rows);
    if (sources.length !== health.n) return nodata();
    return '<button type="button" class="ev metric sentiment-n" data-brand="' + esc(brand) + '" data-n="' + kind + '" data-evidence="' + enc(sources) + '">' + esc(String(health.n)) + "</button>";
  }
  function bandOf(score) {
    if (score == null) return ["na", t("no_data")];
    if (score >= 60) return ["ok", t("healthy")];
    if (score >= 40) return ["watch", t("watch")];
    return ["risk", t("risk")];
  }
  function gauge(score, indicative) {
    const turn = score == null ? 0 : (score - 50) * 1.8;
    const colour = indicative || score == null ? "#8a96a3" : "#1f2a24";
    return '<svg viewBox="0 0 200 118" role="img"><title>' + esc(t("why_score")) + '</title>' +
      '<path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#eceeea" stroke-width="16"/>' +
      '<path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#d64545" stroke-width="16" pathLength="100" stroke-dasharray="40 100"/>' +
      '<path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#f59e0b" stroke-width="16" pathLength="100" stroke-dasharray="0 40 20 100"/>' +
      '<path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#14a05a" stroke-width="16" pathLength="100" stroke-dasharray="0 60 40 100"/>' +
      '<g transform="rotate(' + turn + ' 100 100)"><line x1="100" y1="100" x2="100" y2="36" stroke="' + colour + '" stroke-width="4" stroke-linecap="round"/></g>' +
      '<circle cx="100" cy="100" r="6" fill="' + colour + '"/>' +
      '<text class="formula" x="22" y="114" text-anchor="middle" font-size="11" fill="#6b7280">0</text>' +
      '<text class="formula" x="178" y="114" text-anchor="middle" font-size="11" fill="#6b7280">100</text></svg>';
  }
  function splitBar(rows) {
    const counts = { positive: 0, neutral: 0, mixed: 0, negative: 0 };
    rows.forEach(function (row) {
      const name = (row.label || {}).sentiment;
      if (counts[name] != null) counts[name] += 1;
    });
    const total = counts.positive + counts.neutral + counts.mixed + counts.negative || 1;
    return '<div class="sentbar" aria-hidden="true">' +
      '<i class="pos" style="width:' + (100 * counts.positive / total) + '%"></i>' +
      '<i class="neu" style="width:' + (100 * counts.neutral / total) + '%"></i>' +
      '<i class="mix" style="width:' + (100 * counts.mixed / total) + '%"></i>' +
      '<i class="neg" style="width:' + (100 * counts.negative / total) + '%"></i></div>';
  }
  function topicPoints(rows, den) {
    const table = {};
    rows.forEach(function (row) {
      const value = sentimentValue(row);
      if (!value || !value.v || !den) return;
      const weight = SCORE_WEIGHT[scoreBucket(ageDays(row.date))];
      const tags = (row.label.topics && row.label.topics.length) ? row.label.topics : ["other"];
      const share = 50 * weight * value.v / den / tags.length;
      tags.forEach(function (tag) {
        const side = share > 0 ? "up" : "dn";
        const key = side + "|" + tag;
        const entry = table[key] || { tag: tag, side: side, pts: 0, rows: [] };
        entry.pts += share;
        entry.rows.push(row);
        table[key] = entry;
      });
    });
    return Object.keys(table).map(function (key) { return table[key]; });
  }
  function driverLine(rows) {
    const health = healthOf(rows);
    if (!health.n) return t("no_data");
    const points = topicPoints(rows, health.den);
    const up = points.filter(function (row) { return row.side === "up"; }).sort(function (a, b) { return b.pts - a.pts; })[0];
    const down = points.filter(function (row) { return row.side === "dn"; }).sort(function (a, b) { return a.pts - b.pts; })[0];
    const name = function (topic) {
      const configured = (state.data.topics || []).find(function (row) { return row.id === topic; });
      return configured ? (state.lang === "th" ? configured.th : configured.en) : topic;
    };
    if (up && down) return t("lifted") + " " + name(up.tag) + ". " + t("pulled") + " " + name(down.tag) + ".";
    if (up) return t("lifted") + " " + name(up.tag) + ".";
    if (down) return t("pulled") + " " + name(down.tag) + ".";
    return t("no_data");
  }
  function agreementBar() {
    if (!state.data.meta.pilot_mode) return "";
    const rows = state.data.items.filter(function (item) { return item.label && (item.label.checky_status === "agree" || item.label.checky_status === "disagree"); });
    const agree = rows.filter(function (item) { return item.label.checky_status === "agree"; });
    if (!rows.length) return '<p class="pilot" data-pilot="1">' + nodata() + "</p>";
    const sources = rows.map(function (item) {
      return {
        url: item.url,
        collected_at: item.label.labeled_at,
        method: item.label.method + "; checky_status on the label. Independent verdicts are in checky_results.csv.",
        label: item.label.checky_status
      };
    });
    sources.unshift({
      url: "https://github.com/noppasit-nit/Malee-s-CI/blob/cursor/full-30-day-dataset-306b/data/checky_results.csv",
      collected_at: "2026-11-30T14:37:28+07:00",
      method: "Checky independent review, checky_results.csv",
      label: "checky_results.csv"
    });
    const pct = Math.round(100 * agree.length / rows.length);
    const shown = agree.length + "/" + rows.length + " (" + pct + "%)";
    const ruleRows = rows.filter(function (item) {
      return item.label.checky_status === "disagree" && String(item.label.checky_note || "") === "user rule: presenter praise positive";
    });
    const ruleSources = ruleRows.map(function (item) {
      return { url: item.url, collected_at: item.label.labeled_at, method: item.label.method, label: item.label.checky_note };
    });
    return '<p class="pilot agree-line" data-pilot="1"><span class="k">' + esc(t("agree")) + "</span> " +
      metric({ display: shown, sources: sources }) +
      ' <a href="https://github.com/noppasit-nit/Malee-s-CI/blob/cursor/full-30-day-dataset-306b/data/checky_results.csv">' + esc(t("checky_file")) + "</a> " +
      metric({ display: String(ruleRows.length), sources: ruleSources }) + " " + esc(t("rule_note")) + "</p>";
  }
  function applyTab() {
    ["overview", "sentiment", "campaigns", "timeline", "prices", "coverage"].forEach(function (id) {
      const panel = document.getElementById("panel-" + id);
      if (panel) panel.hidden = state.tab !== id;
    });
    document.querySelectorAll("#tabs [data-tab]").forEach(function (button) {
      button.setAttribute("aria-selected", button.dataset.tab === state.tab ? "true" : "false");
    });
    if (state.tab === "campaigns") drawCharts(state.lastPosts || []);
  }
  function renderActions(root) {
    const summary = state.data.summary;
    let html = "<h2>" + esc(t("actions_title")) + "</h2>";
    if (!summary || !summary.moves) {
      html += "<p>" + nodata() + "</p>";
      root.innerHTML = html;
      return;
    }
    const moves = summary.moves.filter(function (move) {
      return (move.brands || []).indexOf("malee") !== -1 && inDates(move.date);
    });
    if (!moves.length) {
      html += "<p>" + nodata() + " " + esc(t("filter_empty")) + "</p>";
      root.innerHTML = html;
      return;
    }
    html += '<div class="actions">';
    moves.forEach(function (move) {
      const evidence = (move.evidence || []).filter(goodSource);
      const link = evidence.length
        ? '<a class="ev evidence" data-evidence="' + enc(evidence) + '" href="' + esc(evidence[0].url) + '" target="_blank" rel="noopener">' + esc(t("evidence")) + "</a>"
        : nodata();
      html += '<article class="action"><h3>' + esc(state.lang === "th" ? move.title_th : move.title_en) + "</h3>" +
        "<p><strong>" + esc(t("actions_do")) + "</strong> " + esc(state.lang === "th" ? move.then_what_th : move.then_what_en) + "</p>" +
        "<p><strong>" + esc(t("actions_why")) + "</strong> " + esc(state.lang === "th" ? move.so_what_th : move.so_what_en) + "</p>" +
        "<p>" + link + "</p></article>";
    });
    html += "</div>";
    root.innerHTML = html;
  }
  function renderBoard() {
    const root = document.getElementById("scoreboard");
    const pool = labeledPool(false);
    const barePool = productPool();
    let html = '<div class="board">';
    selectedBrands().forEach(function (brand) {
      const rows = pool.filter(function (item) { return item.brand === brand.id; });
      const fansOff = barePool.filter(function (item) { return item.brand === brand.id; });
      const all = healthOf(rows);
      const bare = healthOf(fansOff);
      const band = bandOf(all.n < LOW_N ? null : all.score);
      const indicative = all.n > 0 && all.n < LOW_N;
      html += '<article class="bcard' + (brand.us ? " us" : "") + (indicative ? " indicative" : "") + '" data-brand-card="' + esc(brand.id) + '">' +
        '<div class="bhead"><strong>' + esc(brand.name) + "</strong>" + (brand.us ? '<span class="pill active">' + esc(t("us")) + "</span>" : "") + "</div>" +
        gauge(all.score, indicative || all.score == null) +
        '<div class="scoreline">' + scoreButton(all, brand.id, "all") +
        (indicative ? '<span class="low">' + esc(t("indicative")) + "</span>" : '<span class="hs ' + band[0] + '">' + esc(band[1]) + "</span>") + "</div>" +
        '<p class="pair"><span class="k">' + esc(t("score_all")) + "</span> " + scoreButton(all, brand.id, "all") + ' <span class="k">n</span> ' + nButton(all, brand.id, "all") + "</p>" +
        '<p class="pair"><span class="k">' + esc(t("score_nofan")) + "</span> " + scoreButton(bare, brand.id, "nofan") + ' <span class="k">n</span> ' + nButton(bare, brand.id, "nofan") +
        (bare.n > 0 && bare.n < LOW_N ? ' <span class="low">' + esc(t("indicative")) + "</span>" : "") + "</p>" +
        splitBar(all.rows) +
        '<p class="driver"><span class="k">' + esc(t("driving")) + "</span> " + esc(driverLine(all.rows)) + "</p>" +
        '<p class="pair"><span class="k">' + esc(t("vs_period")) + "</span> " + nodata() + "</p>" +
        "</article>";
    });
    html += "</div>";
    html += '<ul class="caveats"><li class="caveat">' + esc(t("caveat_x")) + '</li><li class="caveat">' + esc(t("caveat_comments")) + '</li><li class="caveat">' + esc(t("caveat_ads")) + '</li><li class="caveat">' + esc(t("caveat_labels")) + "</li></ul>";
    html += agreementBar();
    root.innerHTML = html;
  }
  function renderDetail() {
    const root = document.getElementById("detail");
    if (!state.focus) { root.innerHTML = ""; return; }
    const brand = state.data.brands.find(function (row) { return row.id === state.focus; });
    if (!brand) { root.innerHTML = ""; return; }
    const pool = labeledPool(false).filter(function (item) { return item.brand === brand.id; });
    const health = healthOf(pool);
    let html = '<article class="card detail"><h2>' + esc(brand.name) + " · " + esc(t("why_score")) + "</h2>";
    if (!health.n) {
      html += "<p>" + nodata() + "</p></article>";
      root.innerHTML = html;
      return;
    }
    const points = topicPoints(pool, health.den);
    const up = points.filter(function (row) { return row.side === "up"; }).sort(function (a, b) { return b.pts - a.pts; }).slice(0, 4);
    const down = points.filter(function (row) { return row.side === "dn"; }).sort(function (a, b) { return a.pts - b.pts; }).slice(0, 4);
    function pointRow(entry) {
      const configured = (state.data.topics || []).find(function (row) { return row.id === entry.tag; });
      const name = configured ? (state.lang === "th" ? configured.th : configured.en) : entry.tag;
      const sources = scoreSources(entry.rows);
      const shown = (entry.pts >= 0 ? "+" : "−") + Math.abs(entry.pts).toFixed(1);
      const chip = sources.length ? '<button type="button" class="ev metric" data-evidence="' + enc(sources) + '">' + esc(shown) + "</button>" : nodata();
      return "<li>" + esc(name) + " " + chip + " <span class=\"k\">n</span> " + nButton(healthOf(entry.rows), brand.id, "topic") + "</li>";
    }
    html += '<div class="wcols"><div><h3 class="up">' + esc(t("lifted")) + "</h3><ul>" + (up.map(pointRow).join("") || "<li>" + nodata() + "</li>") + "</ul></div>" +
      '<div><h3 class="dn">' + esc(t("pulled")) + "</h3><ul>" + (down.map(pointRow).join("") || "<li>" + nodata() + "</li>") + "</ul></div></div>";
    const complaints = pool.filter(function (item) { return item.label.sentiment === "negative"; });
    html += "<h3>" + esc(t("complaints")) + "</h3>";
    if (!complaints.length) html += "<p>" + nodata() + "</p>";
    else {
      html += "<p>" + nButton(healthOf(complaints), brand.id, "complaints") + "</p><ul class=\"complaints\">";
      complaints.slice(0, 6).forEach(function (item) {
        html += "<li>" + quote(item.label.evidence_quote || item.title, labelSources(item)) + "</li>";
      });
      html += "</ul>";
      if (complaints.length > 6) {
        html += "<details><summary>" + esc(t("feed")) + "</summary><ul>";
        complaints.slice(6).forEach(function (item) {
          html += "<li>" + quote(item.label.evidence_quote || item.title, labelSources(item)) + "</li>";
        });
        html += "</ul></details>";
      }
    }
    html += "<h3>" + esc(t("by_campaign")) + "</h3>";
    const campaigns = new Map();
    pool.forEach(function (item) {
      const key = (item.label.campaign || "").trim() || "__none__";
      if (!campaigns.has(key)) campaigns.set(key, []);
      campaigns.get(key).push(item);
    });
    campaigns.forEach(function (rows, key) {
      const name = key === "__none__" ? t("no_campaign") : key;
      const group = healthOf(rows);
      html += '<p class="pair">' + sourcedText(name, scoreSources(rows)) + " " + scoreButton(group, brand.id, "camp") + " <span class=\"k\">n</span> " + nButton(group, brand.id, "campn") + "</p>";
    });
    html += "<h3>" + esc(t("trend")) + "</h3>";
    const byWeek = new Map();
    pool.forEach(function (item) {
      if (!item.week) return;
      if (!byWeek.has(item.week)) byWeek.set(item.week, []);
      byWeek.get(item.week).push(item);
    });
    const usable = Array.from(byWeek.keys()).sort().filter(function (week) { return healthOf(byWeek.get(week)).n >= 3; });
    if (usable.length < 2) html += "<p>" + nodata() + " " + esc(t("trend_empty")) + "</p>";
    else {
      html += '<div class="cells">';
      usable.forEach(function (week) {
        const group = healthOf(byWeek.get(week));
        html += '<div class="cell">' + when(week) + " " + scoreButton(group, brand.id, "week") + " <span class=\"k\">n</span> " + nButton(group, brand.id, "weekn") + "</div>";
      });
      html += "</div>";
    }
    html += "</article>";
    root.innerHTML = html;
  }

  function renderSummary(root) {
    const summary = state.data.summary;
    let html = "<h2>" + esc(t("summary_title")) + "</h2><p class=\"hint\">" + esc(t("summary_hint")) + "</p>";
    if (!state.data.sections.summary || !summary) {
      html += "<p>" + nodata() + " " + esc(t("no_summary")) + "</p>";
root.innerHTML = html;
      return;
    }
    html += '<aside class="card"><h3>' + esc(t("caveat_title")) + "</h3><ul>" +
      '<li class="caveat">' + esc(t("caveat_x")) + "</li>" +
      '<li class="caveat">' + esc(t("caveat_comments")) + "</li>" +
      '<li class="caveat">' + esc(t("caveat_ads")) + "</li>" +
      '<li class="caveat">' + esc(t("caveat_labels")) + "</li></ul></aside>";
    const windowLabel = state.lang === "th" ? summary.window.label_th : summary.window.label_en;
    html += '<p class="hint"><span class="literal">' + esc(windowLabel || "") + "</span> " + when(summary.window.start) + " – " + when(summary.window.end) + "</p>";
    const moves = (summary.moves || []).filter(function (move) {
      if (state.channel !== "all" && (move.channels || []).indexOf(state.channel) === -1) return false;
      if ((move.brands || []).length && !move.brands.some(function (id) { return state.brands.has(id); })) return false;
      if (!inDates(move.date)) return false;
      return true;
    });
    if (!moves.length) {
      html += "<p>" + nodata() + " " + esc(t("filter_empty")) + "</p>";
      root.innerHTML = html;
      return;
    }
    moves.forEach(function (move) {
      const figures = (move.figures || []).filter(function (figure) {
        return !(figure.brands || []).length || figure.brands.some(function (id) { return state.brands.has(id); });
      }).map(function (figure) {
        const label = state.lang === "th" ? figure.label_th : figure.label_en;
        return '<div class="fig"><span class="lab">' + esc(label) + "</span>" + metric(figure.metric) + "</div>";
      }).join("");
      const evidence = (move.evidence || []).map(function (entry) {
        if (!goodSource(entry)) {
          return '<a href="' + esc(entry.url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>";
        }
        const text = entry.label && !(hasMeasurement(entry.label) && !goodSource(entry)) ? entry.label : t("open_source");
        return '<a class="ev evidence" data-evidence="' + enc([entry]) + '" href="' + esc(entry.url) + '" target="_blank" rel="noopener">' + esc(text) + "</a>";
      }).join("");
      html += '<article class="move"><h3>' + esc(state.lang === "th" ? move.title_th : move.title_en) + "</h3>" +
        "<p>" + when(move.date) + "</p>" +
        '<div class="figs">' + figures + "</div>" +
        '<div class="advice"><div><strong>' + esc(t("so_what")) + "</strong><p class=\"prose\">" + esc(state.lang === "th" ? move.so_what_th : move.so_what_en) + '</p></div>' +
        '<div><strong>' + esc(t("then_what")) + "</strong><p class=\"prose\">" + esc(state.lang === "th" ? move.then_what_th : move.then_what_en) + "</p></div></div>" +
        '<div class="evidence-row"><span class="k">' + esc(t("evidence")) + "</span>" + evidence + "</div></article>";
    });
    root.innerHTML = html;
  }

  function clearCharts() {
    state.charts.splice(0).forEach(function (chart) { chart.destroy(); });
  }

  function drawCharts(posts) {
    clearCharts();
    const host = document.getElementById("charts");
    if (!host || typeof Chart === "undefined") return;
    host.innerHTML = "";
    const channels = [];
    posts.forEach(function (post) {
      if (post.kind === "post" && post.week && channels.indexOf(post.channel) === -1) channels.push(post.channel);
    });
    channels.forEach(function (channelId) {
      const rows = posts.filter(function (post) { return post.kind === "post" && post.channel === channelId && post.week; });
      const weeks = Array.from(new Set(rows.map(function (row) { return row.week; }))).sort();
      const brands = selectedBrands().filter(function (brand) {
        return rows.some(function (row) { return row.brand === brand.id; });
      });
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = "<h3>" + esc(channelName(channelId)) + "</h3><div class=\"cv\"><canvas></canvas></div>";
      host.appendChild(card);
      const chart = new Chart(card.querySelector("canvas"), {
        type: "bar",
        data: {
          labels: weeks.map(function (week) { return fmtDate(week); }),
          datasets: brands.map(function (brand) {
            return {
              label: brand.name,
              backgroundColor: brand.color || "#0c7a43",
              borderWidth: 0,
              data: weeks.map(function (week) {
                const count = rows.filter(function (row) { return row.brand === brand.id && row.week === week; }).length;
                return count || null;
              })
            };
          })
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: { legend: { position: "bottom" } },
          scales: {
            x: { ticks: { maxRotation: 0, autoSkip: true } },
            y: { beginAtZero: true, ticks: { precision: 0 } }
          }
        }
      });
      state.charts.push(chart);
    });
  }

  function renderFrequency(posts, comments, ads) {
    const root = document.getElementById("frequency");
    let html = "<h2>" + esc(t("freq_title")) + "</h2><p class=\"hint\">" + esc(t("freq_hint")) + "</p><p class=\"hint\">" + esc(t("monday")) + "</p>";
    html += '<div id="charts" class="grid charts"></div>';
    const groups = new Map();
    posts.forEach(function (post) {
      if (post.kind !== "post" || !post.week) return;
      const key = post.channel + "|" + post.week;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(post);
    });
    const weeks = Array.from(groups.keys()).sort().reverse();
    if (!weeks.length) html += "<p>" + nodata() + " " + esc(t("no_posts")) + "</p>";
    weeks.forEach(function (key) {
      const parts = key.split("|");
      const rows = groups.get(key);
      const brands = selectedBrands().filter(function (brand) {
        return rows.some(function (row) { return row.brand === brand.id; });
      });
      html += '<article class="week"><h3>' + esc(channelName(parts[0])) + " · " + esc(t("week_of")) + " " + when(parts[1]) + '</h3><div class="cells">';
      brands.forEach(function (brand) {
        const mine = rows.filter(function (row) { return row.brand === brand.id; });
        const counted = countMetric(mine, function (row) {
          return { url: row.url, collected_at: row.collected_at, method: row.method, label: String(row.title || "").slice(0, 80) };
        });
        html += '<div class="cell' + (brand.us ? " us" : "") + '"><span class="bn">' + esc(brand.name) + "</span>" + metric(counted) + "</div>";
      });
      html += "</div></article>";
    });

    const holdChannels = new Set((state.data.hold_snapshots || []).map(function (row) { return row.channel; }));
    (state.data.channels || []).forEach(function (channel) {
      if (state.channel !== "all" && state.channel !== channel.id) return;
      const any = posts.some(function (post) { return post.kind === "post" && post.channel === channel.id; });
      if (any || holdChannels.has(channel.id)) return;
      html += '<div class="slot"><strong>' + esc(state.lang === "th" ? channel.label_th : channel.label_en) + '</strong><span class="pill ' + esc(channel.status) + '">' + esc(statusLabel(channel.status)) + "</span>" + nodata() + "</div>";
    });
    const holds = (state.data.hold_snapshots || []).filter(snapVisible);
    if (holds.length) {
      html += "<h3>" + esc(t("hold_title")) + "</h3><p class=\"hint\">" + esc(t("hold_note")) + "</p>";
      holds.forEach(function (row) {
        html += '<article class="card"><div class="post-top"><strong>' + esc(brandName(row.brand)) + "</strong><span>" + esc(channelName(row.channel)) + '</span><span class="pill on_hold">' + esc(t("hold_pill")) + "</span></div>" +
          '<div class="mrow"><span class="pair"><span class="k">' + esc(t("followers")) + "</span> " + metric(row.metrics.followers) + "</span>" +
          (row.metrics.followers_json ? '<span class="pair"><span class="k">' + esc(t("followers_json")) + "</span> " + metric(row.metrics.followers_json) + "</span>" : "") +
          '<span class="pair"><span class="k">' + esc(t("profile_posts")) + "</span> " + metric(row.metrics.posts) + "</span></div>" +
          (row.source_url ? '<p><a href="' + esc(row.source_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a> " + when(row.collected_at) + "</p>" : "") +
          "</article>";
      });
    }

    html += "<h3>" + esc(t("ads_title")) + "</h3><p class=\"hint\">" + esc(t("ads_note")) + "</p>";
    const adRows = (state.data.ad_counts || []).filter(snapVisible);
    if (!adRows.length) html += "<p>" + nodata() + "</p>";
    adRows.forEach(function (row) {
      const pageLabel = hasMeasurement(row.page) ? "" : row.page;
      const samePage = pageLabel && pageLabel.toLowerCase() === brandName(row.brand).toLowerCase();
      html += '<article class="card"><h3>' + esc(brandName(row.brand)) + (pageLabel && !samePage ? " · " + esc(pageLabel) : "") + "</h3>" +
        '<div class="mrow"><span class="pair"><span class="k">' + esc(t("official")) + "</span> " + metric(row.metrics.official_count) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("listed")) + "</span> " + metric(row.metrics.listed_ad_ids) + "</span></div>" +
        "<p class=\"hint\">" + esc(row.count_complete ? t("ids_complete") : t("ids_gap")) + "</p>" +
        "<p class=\"hint\">" + esc(row.has_next_page ? t("more_pages") : t("one_page")) + "</p>" +
        (row.source_url ? '<p><a href="' + esc(row.source_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a> " + when(row.collected_at) + "</p>" : "") +
        "</article>";
    });

    html += "<h3>" + esc(t("page_posts")) + "</h3>";
    const byBox = new Map();
    posts.filter(function (post) { return post.kind === "post"; }).forEach(function (post) {
      const key = post.channel + "|" + post.brand;
      if (!byBox.has(key)) byBox.set(key, []);
      byBox.get(key).push(post);
    });
    if (!byBox.size) html += "<p>" + nodata() + "</p>";
    Array.from(byBox.keys()).sort().forEach(function (key) {
      const parts = key.split("|");
      const open = parts[0] === "facebook" && parts[1] === "malee" ? " open" : "";
      const cards = byBox.get(key).map(postCard).join("");
      html += "<details class=\"postbox\"" + open + "><summary>" + esc(brandName(parts[1])) + " · " + esc(channelName(parts[0])) + "</summary>" + cards + "</details>";
    });

    html += "<h3>" + esc(t("preview_comments")) + "</h3>";
    if (!comments.length) html += "<p>" + nodata() + "</p>";
    else {
      html += "<details class=\"postbox\"><summary>" + esc(t("preview_comments")) + "</summary>" + comments.map(function (comment) {
        return '<article class="post"><div class="post-top"><strong>' + esc(brandName(comment.brand)) + "</strong>" + when(comment.date) + badge(comment) + "</div>" + quote(comment.title, itemSources(comment)) + feedbackButton(comment) + "</article>";
      }).join("") + "</details>";
    }

    html += "<h3>" + esc(t("saved_ads")) + "</h3>";
    if (!ads.length) html += "<p>" + nodata() + "</p>";
    else {
      html += "<details class=\"postbox\"><summary>" + esc(t("saved_ads")) + "</summary>" + ads.map(function (ad) {
        const pageLabel = hasMeasurement(ad.page) ? "" : ad.page;
        return '<article class="post"><div class="post-top"><strong>' + esc(brandName(ad.brand)) + "</strong><span>" + esc(pageLabel) + "</span>" + when(ad.datetime || ad.date) + "</div>" + quote(ad.title, itemSources(ad)) + feedbackButton(ad) + "</article>";
      }).join("") + "</details>";
    }
    root.innerHTML = html;
    drawCharts(posts);
  }

  function renderActivities(root) {
    let html = "<h2>" + esc(t("timeline_title")) + "</h2>";
    if (!state.data.sections.activities || !state.data.activities) {
      html += "<p>" + nodata() + " " + esc(t("no_activities")) + "</p>";
      root.innerHTML = html;
      return;
    }
    const rows = state.data.activities.filter(function (row) {
      if (row.brand && !state.brands.has(row.brand)) return false;
      const channels = row.channels && row.channels.length ? row.channels : [row.channel];
      if (state.channel !== "all" && channels.indexOf(state.channel) === -1) return false;
      if (!inDates(row.date)) return false;
      return true;
    });
    if (!rows.length) {
      html += "<p>" + nodata() + " " + esc(t("filter_empty")) + "</p>";
      root.innerHTML = html;
      return;
    }
    rows.forEach(function (row) {
      const sources = row.sources || [];
      const metricRow = ["fb_metrics_as_shown", "active_meta_ads_matching", "labeled_items"].map(function (key) {
        const entry = row.metrics ? row.metrics[key] : null;
        if (!entry && !(row.metrics && key in row.metrics)) {
          return '<span class="pair"><span class="k">' + esc(t(key)) + "</span> " + nodata() + "</span>";
        }
        return '<span class="pair"><span class="k">' + esc(t(key)) + "</span> " + metric(entry) + "</span>";
      }).join("");
      html += '<article class="card"><div class="post-top"><strong>' + esc(brandName(row.brand)) + "</strong><span>" + esc((row.channels || [row.channel]).map(channelName).join(", ")) + "</span><span>" + esc(row.type || "") + "</span>" + when(row.date) + "</div>" +
        quote(row.title, sources) +
        '<div class="mrow">' + metricRow + "</div>" +
        (row.note && !hasMeasurement(row.note) ? "<p class=\"hint\">" + esc(row.note) + "</p>" : "") +
        "</article>";
    });
    root.innerHTML = html;
  }

  function renderPrices(root) {
    const products = Array.from(new Set((state.data.products || []).map(function (row) { return row.name_en || row.id || ""; }).concat((state.data.prices || []).map(function (row) { return row.product; })).filter(Boolean)));
    const categories = Array.from(new Set((state.data.products || []).map(function (row) { return row.category_en || ""; }).concat((state.data.prices || []).map(function (row) { return row.category; })).filter(Boolean)));
    const productOptions = ['<option value="all">' + esc(t("all")) + "</option>"].concat(products.map(function (name) {
      return '<option value="' + esc(name) + '"' + (state.priceProduct === name ? " selected" : "") + ">" + esc(name) + "</option>";
    })).join("");
    const categoryOptions = ['<option value="all">' + esc(t("all")) + "</option>"].concat(categories.map(function (name) {
      return '<option value="' + esc(name) + '"' + (state.priceCategory === name ? " selected" : "") + ">" + esc(name) + "</option>";
    })).join("");
    let html = "<h2>" + esc(t("prices_title")) + "</h2><p class=\"hint\">" + esc(t("prices_note")) + "</p>";
    html += '<div class="filters-local">' +
      '<label class="fblock"><span class="k">' + esc(t("product")) + '</span><select id="price-product">' + productOptions + "</select></label>" +
      '<label class="fblock"><span class="k">' + esc(t("category")) + '</span><select id="price-category">' + categoryOptions + "</select></label>" +
      '<label class="fblock"><span class="k">' + esc(t("price_min")) + '</span><input id="price-min" type="number" inputmode="decimal" value="' + esc(state.priceMin) + '"></label>' +
      '<label class="fblock"><span class="k">' + esc(t("price_max")) + '</span><input id="price-max" type="number" inputmode="decimal" value="' + esc(state.priceMax) + '"></label>' +
      "</div>";
    html += '<table class="resp"><thead><tr><th>' + esc(t("brand")) + "</th><th>" + esc(t("product")) + "</th><th>" + esc(t("category")) + "</th><th>" + esc(t("price")) + "</th><th>" + esc(t("channel")) + "</th><th>" + esc(t("date")) + "</th><th>" + esc(t("source")) + "</th></tr></thead><tbody>";
    let rows = state.data.prices || [];
    if (state.data.sections.prices) {
      rows = rows.filter(function (row) {
        if (row.brand && !state.brands.has(row.brand)) return false;
        if (state.channel !== "all" && row.channel && row.channel !== state.channel) return false;
        if (!inDates(row.date)) return false;
        if (state.priceProduct !== "all" && row.product !== state.priceProduct) return false;
        if (state.priceCategory !== "all" && row.category !== state.priceCategory) return false;
        if (state.priceMin || state.priceMax) {
          if (!row.metric || !row.metric.summable) return false;
          const value = Number(row.metric.display);
          if (state.priceMin && value < Number(state.priceMin)) return false;
          if (state.priceMax && value > Number(state.priceMax)) return false;
        }
        return true;
      });
    } else rows = [];
    if (!rows.length) {
      html += '<tr><td colspan="7">' + nodata() + "</td></tr>";
    } else {
      rows.forEach(function (row) {
        const link = row.metric && row.metric.sources[0]
          ? '<a href="' + esc(row.metric.sources[0].url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>"
          : nodata();
        html += "<tr><td>" + esc(brandName(row.brand)) + "</td><td>" + esc(row.product) + "</td><td>" + esc(row.category) + "</td><td>" + metric(row.metric) + "</td><td>" + esc(channelName(row.channel)) + "</td><td>" + when(row.date) + "</td><td>" + link + "</td></tr>";
      });
    }
    html += "</tbody></table>";
    root.innerHTML = html;
  }

  function renderSentiment(labeled) {
    const root = document.getElementById("sentiment");
    let html = "<h2>" + esc(t("sentiment_title")) + "</h2>";
    if (state.data.meta.pilot_mode) {
      const decided = labeled.filter(function (item) {
        return item.label && (item.label.checky_status === "agree" || item.label.checky_status === "disagree");
      });
      const agree = decided.filter(function (item) { return item.label.checky_status === "agree"; });
      const disagree = decided.filter(function (item) { return item.label.checky_status === "disagree"; });
      const pending = labeled.filter(function (item) { return item.label && item.label.checky_status === "pending"; });
      const closed = labeled.filter(function (item) { return item.label && item.label.checky_status === "cant_open"; });
      const sourceOf = function (item) {
        return { url: item.url, collected_at: item.label.labeled_at, method: item.label.method, label: item.label.checky_status };
      };
      const rate = decided.length ? {
        display: String(agree.length) + "/" + String(decided.length),
        sources: decided.map(sourceOf)
      } : null;
      html += '<aside class="card pilot panel" data-pilot="1"><h3>' + esc(t("pilot_title")) + "</h3><p class=\"hint\">" + esc(t("pilot_intro")) + "</p>" +
        '<div class="mrow"><span class="pair"><span class="k">' + esc(t("agreement")) + "</span> " + (rate && rate.sources.every(goodSource) ? metric(rate) : nodata()) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("agree")) + "</span> " + metric(countMetric(agree, sourceOf)) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("disagree")) + "</span> " + metric(countMetric(disagree, sourceOf)) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("pending_count")) + "</span> " + metric(countMetric(pending, sourceOf)) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("cant_open")) + "</span> " + metric(countMetric(closed, sourceOf)) + "</span></div></aside>";
    }
    if (!state.data.sections.sentiment) {
      html += "<p>" + nodata() + " " + esc(t("no_labels")) + "</p>";
      root.innerHTML = html;
      return;
    }
    if (!labeled.length) {
      html += "<p>" + nodata() + " " + esc(t("filter_empty")) + "</p>";
      root.innerHTML = html;
      return;
    }
    const bySentiment = new Map();
    labeled.forEach(function (item) {
      const key = (item.label.sentiment || "").trim() || t("no_data");
      if (!bySentiment.has(key)) bySentiment.set(key, []);
      bySentiment.get(key).push(item);
    });
    html += '<p class="hint">' + esc(t("sentiment_hint")) + "</p>";
    html += '<div class="grid"><article class="card"><h3>' + esc(t("sentiment_split")) + "</h3><p class=\"hint\">" + esc(t("n_label")) + "</p>" + nMetric(labeled);
    ["positive", "neutral", "negative", "mixed"].concat(Array.from(bySentiment.keys()).filter(function (name) {
      return ["positive", "neutral", "negative", "mixed"].indexOf(name) === -1;
    })).forEach(function (name) {
      const rows = bySentiment.get(name) || [];
      if (!rows.length) return;
      const label = sentimentName(name);
      html += '<div class="mrow"><span>' + (hasMeasurement(label) ? nodata() : esc(label)) + "</span> " + nMetric(rows) + "</div>";
    });
    html += "</article>";

    const byTopic = new Map();
    labeled.forEach(function (item) {
      (item.label.topics || []).forEach(function (topic) {
        if (!byTopic.has(topic)) byTopic.set(topic, []);
        byTopic.get(topic).push(item);
      });
    });
    html += '<article class="card"><h3>' + esc(t("top_topics")) + "</h3>";
    if (!byTopic.size) html += nodata();
    Array.from(byTopic.entries()).sort(function (a, b) { return b[1].length - a[1].length; }).forEach(function (pair) {
      const configured = (state.data.topics || []).find(function (topic) { return topic.id === pair[0]; });
      const name = configured ? (state.lang === "th" ? configured.th : configured.en) : pair[0];
      const safeName = hasMeasurement(name) ? "" : name;
      html += '<div class="mrow"><span>' + esc(safeName || t("no_data")) + "</span> " + nMetric(pair[1]) + "</div>";
    });
    html += "</article></div>";

    const byCampaign = new Map();
    labeled.forEach(function (item) {
      const key = (item.label.campaign || "").trim() || "__none__";
      if (!byCampaign.has(key)) byCampaign.set(key, []);
      byCampaign.get(key).push(item);
    });
    html += "<h3>" + esc(t("by_campaign")) + "</h3>";
    byCampaign.forEach(function (rows, key) {
      const name = key === "__none__" ? t("no_campaign") : key;
      const nameSources = rows.map(function (item) { return labelSources(item)[0]; }).filter(goodSource);
      html += '<article class="card"><h3>' + sourcedText(name, nameSources) + "</h3>";
      const inner = new Map();
      rows.forEach(function (item) {
        const sentiment = (item.label.sentiment || "").trim() || t("no_data");
        if (!inner.has(sentiment)) inner.set(sentiment, []);
        inner.get(sentiment).push(item);
      });
      inner.forEach(function (group, sentiment) {
        const safeName = hasMeasurement(sentiment) ? t("no_data") : sentiment;
        html += '<div class="mrow"><span>' + esc(safeName) + "</span> " + nMetric(group) + "</div>";
      });
      html += "</article>";
    });

    html += "<details class=\"postbox\"><summary>" + esc(t("feed")) + "</summary>";
    labeled.forEach(function (item) {
      const topics = (item.label.topics || []).filter(function (topic) { return !hasMeasurement(topic); }).join(", ");
      html += '<article class="post">' +
        '<div class="post-top"><strong>' + esc(brandName(item.brand)) + "</strong><span>" + esc(channelName(item.channel)) + "</span><span>" + esc(typeName(item.type)) + "</span><span>" + esc(item.label.sentiment || "") + "</span>" + when(item.date) + praiseBadge(item) + badge(item) + "</div>" +
        quote(item.label.evidence_quote || item.title, labelSources(item).length ? labelSources(item) : itemSources(item)) +
        (topics ? "<p class=\"hint\">" + esc(t("topics")) + " " + esc(topics) + "</p>" : "") +
        feedbackButton(item) + "</article>";
    });
    html += "</details>";
    root.innerHTML = html;
  }
  function sentimentName(name) {
    const bag = I18N[state.lang] || I18N.en;
    return bag["sent_" + name] || I18N.en["sent_" + name] || name;
  }

  function compareRow(label, builder) {
    const cells = selectedBrands().map(function (brand) {
      const entry = builder(brand.id);
      return '<div class="cell' + (brand.us ? " us" : "") + '"><span class="bn">' + esc(brand.name) + (brand.us ? " · " + esc(t("us")) : "") + "</span>" + (entry ? metric(entry) : nodata()) + "</div>";
    }).join("");
    return '<article class="crow"><div class="cl">' + esc(label) + '</div><div class="cells">' + cells + "</div></article>";
  }

  function renderComparison(posts, comments, ads) {
    const root = document.getElementById("compare");
    let html = "<h2>" + esc(t("compare_title")) + "</h2><p class=\"hint\">" + esc(t("compare_hint")) + "</p>";
    if (!selectedBrands().length) {
      html += "<p>" + nodata() + "</p>";
      root.innerHTML = html;
      return;
    }
    function of(list, brand, extra) {
      return list.filter(function (item) { return item.brand === brand && (!extra || extra(item)); });
    }
    html += compareRow(t("fb_posts"), function (brand) {
      return countMetric(of(posts, brand, function (item) { return item.kind === "post" && item.channel === "facebook"; }), function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: "" };
      });
    });
    html += compareRow(t("x_mentions"), function (brand) {
      return countMetric(of(posts, brand, function (item) { return item.kind === "post" && item.channel === "x"; }), function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: "" };
      });
    });
    html += compareRow(t("comments_saved"), function (brand) {
      return countMetric(of(comments, brand), function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: String(item.title || "").slice(0, 60) };
      });
    });
    html += compareRow(t("ads_started"), function (brand) {
      return countMetric(of(ads, brand), function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: "" };
      });
    });
    html += compareRow(t("reaction_sum"), function (brand) {
      return sumMetric(of(posts, brand, function (item) { return item.channel === "facebook"; }), function (item) {
        return item.metrics && item.metrics.reactions;
      });
    });
    html += compareRow(t("rounded_posts"), function (brand) {
      const rows = of(posts, brand, function (item) {
        return item.channel === "facebook" && item.metrics && item.metrics.reactions && !item.metrics.reactions.summable;
      });
      return countMetric(rows, function (item) {
        return item.metrics.reactions.sources[0];
      });
    });
    html += compareRow(t("x_likes"), function (brand) {
      return sumMetric(of(posts, brand, function (item) { return item.channel === "x"; }), function (item) {
        return item.metrics && item.metrics.likes;
      });
    });

    html += "<h3>" + esc(t("snapshots")) + "</h3>";
    const accounts = (state.data.accounts || []).filter(snapVisible);
    if (!accounts.length) html += "<p>" + nodata() + "</p>";
    accounts.forEach(function (account) {
      const roleMap = (state.data.role_labels || {})[account.role] || null;
      const role = roleMap ? (state.lang === "th" ? roleMap.th : roleMap.en) : String(account.role || "").replace(/_/g, " ");
      const handle = account.handle ? "@" + account.handle : "";
      html += '<article class="card"><div class="post-top"><strong>' + esc(brandName(account.brand)) + "</strong><span>" + esc(handle) + "</span><span>" + (hasMeasurement(role) ? "" : esc(role)) + "</span></div>" +
        '<div class="mrow">' +
        '<span class="pair"><span class="k">' + esc(t("followers")) + "</span> " + metric(account.metrics.followers) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("following")) + "</span> " + metric(account.metrics.following) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("account_posts")) + "</span> " + metric(account.metrics.tweet_count) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("nov_posts")) + "</span> " + metric(account.metrics.nov_2026_brand_posts) + "</span>" +
        "</div><p>" + esc(t("last_post")) + " " + (account.last_post_at ? when(account.last_post_at) : nodata()) +
        (account.profile_url ? ' <a href="' + esc(account.profile_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>" : "") +
        "</p></article>";
    });
    root.innerHTML = html;
  }

  function renderCoverage(root) {
    let html = "<h2>" + esc(t("coverage_title")) + "</h2><p class=\"hint\">" + esc(t("coverage_note")) + "</p>";
    if (!state.data.sections.coverage || !state.data.coverage) {
      html += "<p>" + nodata() + " " + esc(t("no_coverage")) + "</p>";
      root.innerHTML = html;
      return;
    }
    const rows = state.data.coverage.filter(function (row) {
      if (row.brand && !state.brands.has(row.brand)) return false;
      if (state.channel !== "all" && row.channel !== state.channel) return false;
      return true;
    });
    if (!rows.length) {
      html += "<p>" + nodata() + " " + esc(t("filter_empty")) + "</p>";
      root.innerHTML = html;
      return;
    }
    selectedBrands().forEach(function (brand) {
      const mine = rows.filter(function (row) { return row.brand === brand.id; });
      if (!mine.length) return;
      html += '<article class="brand-card"><h3>' + esc(brand.name) + (brand.us ? " · " + esc(t("us")) : "") + "</h3>";
      mine.forEach(function (row) {
        const reason = state.lang === "th" ? row.reason_th : row.reason_en;
        let reasonHtml = "";
        if (reason && !hasMeasurement(reason)) reasonHtml = '<p class="reason">' + esc(reason) + "</p>";
        else if (reason && row.evidence_url && row.collected_at && row.method) {
          reasonHtml = '<p class="reason ev" data-evidence="' + enc([{ url: row.evidence_url, collected_at: row.collected_at, method: row.method, label: "" }]) + '">' + esc(reason) + "</p>";
        }
        html += '<div class="slot"><strong>' + esc(channelName(row.channel)) + '</strong><span class="pill ' + esc(row.status) + '">' + esc(statusLabel(row.status)) + "</span>" +
          (row.evidence_url ? '<a href="' + esc(row.evidence_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>" : "") +
          "</div>" + reasonHtml;
      });
      html += "</article>";
    });
    root.innerHTML = html;
  }

  function renderSections() {
    clearCharts();
    paintStatic();
    const collected = document.getElementById("collected-date");
    collected.textContent = fmtDate(state.data.meta.collected_date);
    collected.setAttribute("datetime", String(state.data.meta.collected_date || "").slice(0, 10));
    document.getElementById("tz").textContent = state.data.meta.timezone || "";
    const range = document.getElementById("range");
    range.innerHTML = esc(t("showing")) + " " + when(state.from) + " – " + when(state.to);

    const visible = state.data.items.filter(itemVisible);
    const postOnly = visible.filter(function (item) { return item.kind === "post"; });
    const comments = visible.filter(function (item) { return item.kind === "comment"; });
    const ads = visible.filter(function (item) { return item.kind === "ad"; });
    const labeled = visible.filter(function (item) { return item.label; });

    renderActions(document.getElementById("summary"));
    renderBoard();
    renderDetail();
    renderFrequency(postOnly, comments, ads);
    renderActivities(document.getElementById("timeline"));
    renderPrices(document.getElementById("prices"));
    renderSentiment(labeled);
    renderComparison(postOnly, comments, ads);
    renderCoverage(document.getElementById("coverage"));
    state.lastPosts = postOnly;
    applyTab();
    document.body.dataset.ready = "1";
    document.body.dataset.pilotFlag = state.data.meta.pilot_mode ? "on" : "off";
  }

  const pop = document.getElementById("pop");
  let pinned = false;
  let hideTimer = 0;

  function closePop() {
    pinned = false;
    pop.hidden = true;
    pop.innerHTML = "";
  }
  function showPop(el, pin) {
    let sources;
    try { sources = JSON.parse(decodeURIComponent(el.dataset.evidence)); }
    catch (error) { return; }
    if (!sources || !sources.length) return;
    pop.className = "src-pop";
    pop.innerHTML = '<div class="pop-h"><strong>' + esc(t("source")) + '</strong><button type="button" class="ghost" id="pop-close">' + esc(t("close")) + "</button></div>" +
      sources.map(function (source) {
        return "<article><a href=\"" + esc(source.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(source.url) + "</a>" +
          "<p><span class=\"k\">" + esc(t("collected")) + '</span> <span class="when">' + esc(source.collected_at) + "</span></p>" +
          "<p><span class=\"k\">" + esc(t("method")) + "</span> " + esc(source.method) + "</p>" +
          (source.label ? '<p class="muted">' + esc(source.label) + "</p>" : "") +
          "</article>";
      }).join("");
    pop.hidden = false;
    const rect = el.getBoundingClientRect();
    const width = pop.offsetWidth || 320;
    let left = Math.min(rect.left, window.innerWidth - width - 8);
    if (left < 8) left = 8;
    let top = rect.bottom + 6;
    if (top + pop.offsetHeight > window.innerHeight - 8) top = Math.max(8, rect.top - pop.offsetHeight - 6);
    pop.style.left = left + "px";
    pop.style.top = top + "px";
    if (pin) pinned = true;
  }

  document.body.addEventListener("mouseover", function (event) {
    const el = event.target.closest ? event.target.closest(".ev") : null;
    if (!el || pinned) return;
    clearTimeout(hideTimer);
    showPop(el, false);
  });
  document.body.addEventListener("mouseout", function (event) {
    const el = event.target.closest ? event.target.closest(".ev") : null;
    if (!el || pinned) return;
    hideTimer = setTimeout(function () {
      if (!pinned) closePop();
    }, 180);
  });
  pop.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
  pop.addEventListener("mouseleave", function () {
    if (!pinned) hideTimer = setTimeout(closePop, 180);
  });
  document.body.addEventListener("click", function (event) {
    if (event.target.id === "pop-close") { closePop(); return; }
    const button = event.target.closest ? event.target.closest("button.ev") : null;
    if (button) { showPop(button, true); return; }
    const feedback = event.target.closest ? event.target.closest(".feedback") : null;
    if (feedback && !feedback.dataset.open) {
      feedback.dataset.open = "1";
      const box = document.createElement("span");
      box.className = "pilot";
      box.setAttribute("data-pilot", "1");
      box.innerHTML = '<input class="pilot" data-pilot="1" type="text" id="fb-note" placeholder="' + esc(t("note_placeholder")) + '"> <button type="button" class="solid pilot" data-pilot="1" id="fb-send">' + esc(t("send")) + "</button>";
      feedback.after(box);
      box.querySelector("#fb-send").addEventListener("click", function () {
        const body = new URLSearchParams({
          item_url: feedback.dataset.itemUrl,
          brand: feedback.dataset.brand,
          channel: feedback.dataset.channel,
          note: box.querySelector("#fb-note").value,
          page: location.href,
          submitted_at: new Date().toISOString()
        });
        fetch(state.data.meta.feedback_url, { method: "POST", mode: "no-cors", body: body }).then(function () {
          feedback.textContent = t("sent");
        }).catch(function () {
          feedback.textContent = t("send_failed");
        });
      });
      return;
    }
    const brandCard = event.target.closest ? event.target.closest("[data-brand-card]") : null;
    if (brandCard && !(event.target.closest(".ev") || event.target.closest("a"))) {
      state.focus = state.focus === brandCard.dataset.brandCard ? "" : brandCard.dataset.brandCard;
      renderDetail();
      return;
    }
    if (event.target.closest && event.target.closest("#pop")) return;
    if (pinned && !(event.target.closest && event.target.closest("button.ev"))) closePop();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closePop();
  });

  document.getElementById("filters").addEventListener("change", function () {
    readFilters();
    renderSections();
  });
  document.getElementById("filters").addEventListener("click", function (event) {
    if (event.target.id === "reset") {
      applyDefaults();
      buildFilters();
      renderSections();
    }
    if (event.target.id === "all-dates") {
      setAllDates();
      buildFilters();
      renderSections();
    }
  });
  document.getElementById("prices").addEventListener("change", function (event) {
    if (event.target.id === "price-product") state.priceProduct = event.target.value;
    if (event.target.id === "price-category") state.priceCategory = event.target.value;
    if (event.target.id === "price-min") state.priceMin = event.target.value;
    if (event.target.id === "price-max") state.priceMax = event.target.value;
    if (event.target.id && event.target.id.indexOf("price-") === 0) renderSections();
  });
  document.getElementById("tabs").addEventListener("click", function (event) {
    const button = event.target.closest("[data-tab]");
    if (!button) return;
    state.tab = button.dataset.tab;
    applyTab();
  });
  document.getElementById("lang-en").addEventListener("click", function () { setLang("en"); });
  document.getElementById("lang-th").addEventListener("click", function () { setLang("th"); });

  function setLang(lang) {
    state.lang = lang === "th" ? "th" : "en";
    try { localStorage.setItem("malee-lang", state.lang); } catch (error) { /* ignore */ }
    buildFilters();
    renderSections();
  }

  async function init() {
    const params = new URLSearchParams(location.search);
    const saved = params.get("lang") || localStorage.getItem("malee-lang") || "en";
    state.lang = saved === "th" ? "th" : "en";
    const response = await fetch("data.json");
    if (!response.ok) throw new Error("data.json");
    state.data = await response.json();
    applyDefaults();
    buildFilters();
    renderSections();
  }

  init().catch(function () {
    document.getElementById("summary").innerHTML = "<p>" + nodata() + "</p>";
    document.body.dataset.ready = "error";
  });
})();
