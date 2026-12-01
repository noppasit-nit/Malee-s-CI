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
      nav_methods: "About the data",
      tab_overview: "Overview",
      tab_scores: "Scores",
      tab_sentiment: "Scores",
      tab_campaigns: "Campaigns and timeline",
      tab_timeline: "Timeline",
      tab_prices: "Prices",
      tab_coverage: "Sources",
      tab_feed: "Feed",
      actions_title: "What to do this week",
      actions_do: "What to do",
      actions_why: "Why",
      score_all: "All posts",
      score_nofan: "Product sentiment (no presenter effect)",
      praise_on: "Include presenter-only praise",
      presenter_tag: "Presenter",
      rule_note: "of the disagreements are only the presenter-praise rule. Checky had marked that praise neutral. The working label keeps it positive.",
      checky_file: "Checky results",
      indicative: "Indicative only",
      vs_period: "Vs previous",
      prev_window: "30 days",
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
      hold_title: "Instagram",
      hold_note: "Followers only, on hold. These are profile totals from the access test, not a post feed. Where the page text and the page data disagree, both figures are shown. TikTok posts are collected and sit in the competitor feed.",
      hold_pill: "Followers only, on hold",
      followers_json: "Followers in the page data",
      profile_posts: "Posts on the profile",
      caveat_title: "How to read this",
      caveat_x: "X volume is driven by fan bursts. A larger total is not a larger brand campaign, and the brands are not strictly comparable.",
      caveat_comments: "Facebook comments are previews only, about 10 per post, not the full thread.",
      caveat_ads: "Tipco ad listings are the first page only. Missing IDs are not estimated.",
      caveat_labels: "Current-window labels were checked against Checky. A label still marked pending keeps a pending badge. Sentiment is the working label.",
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
      campaign: "Campaign",
      score_with: "With presenter posts",
      score_without: "Without presenter posts",
      praise_line: "Presenter-only praise counts as positive while presenter posts are included. Turn off Include presenter-only praise to drop celebrity-only praise and keep the rest. The without-presenter score drops every fan post, including that praise.",
      how_adds: "How it adds up",
      baseline: "50 baseline",
      ups: "ups",
      downs: "downs",
      kpi_mentions: "Mentions",
      kpi_net: "Net sentiment",
      kpi_complaints: "Complaints",
      kpi_issue: "Top issue",
      kpi_sov: "Malee share of voice",
      drivers: "What moves the score",
      open_drivers: "Open a brand to see the drivers.",
      show_in_feed: "Show in feed",
      recency_new: "This week",
      recency_recent: "This month",
      recency_year: "This year",
      recency_old: "Older",
      recency_unk: "No date",
      alerts_title: "Alerts",
      recs_title: "Recommendations",
      severity: "Severity",
      owner: "Owner",
      risk: "Risk",
      act_now: "Now",
      act_30: "30-day",
      act_90: "90-day",
      support: "With",
      charts: "Charts",
      chart_sov: "Share of voice",
      chart_sent: "Sentiment by brand",
      chart_plat: "Platform mix",
      chart_time: "Mentions over time",
      chart_topics: "Complaint topics, Malee vs rivals",
      keywords: "Top topics",
      keyword_clear: "Clear topic",
      complaints_title: "Complaints tracker",
      complaint_rule: "Severity is the matching alert when this source is cited, otherwise high for a quality complaint, medium for other negative labels, and low for mixed. Owner is the recommendation team when this source is cited, otherwise the first matching topic.",
      issue: "Issue",
      mention_feed: "Mention feed",
      search: "Search",
      sort_new: "Newest",
      sort_old: "Oldest",
      sort_neg: "Negative first",
      export_csv: "Export CSV",
      print: "Print",
      translation: "English",
      feed_title: "Competitor feed",
      feed_hint: "Official brand posts on Facebook and TikTok. Public posts on X stay out until Include public/fan posts is on, and then only posts with a saved image or the top group in that window.",
      include_public: "Include public/fan posts",
      top_posts: "Top posts",
      post_feed: "Posts",
      open_post: "Open post",
      more: "More",
      less: "Less",
      window_current: "Current window",
      window_previous: "Previous window",
      window_all: "All collected",
      brand_cards: "Brand cards",
      quiet_last: "last post",
      partial_bound: "partial (lower bound)",
      posts_now: "Posts, current window",
      posts_prev: "Posts, previous window",
      no_image: "No image collected",
      views: "Views",
      views_as_shown: "Views, as shown",
      saves: "Saves",
      format_video: "video",
      format_photo: "photo",
      format_album: "album",
      format_carousel: "carousel",
      format_text: "text",
      eng_score: "Engagement",
      formula_lead: "Ranking formula",
      coverage_prev_title: "Previous window",
      coverage_prev_note: "Partial means the saved count is a lower bound. It is not a zero, and it is not a full count.",
      high: "High",
      medium: "Medium",
      low: "Low",
      none_side: "none",
      f_sort: "Sort",
      top_keep: "Missing counts are left out and are not treated as zero. Public posts kept for the feed are those with a saved image or the top 100 in that window by likes + reposts + replies + quotes.",
      chart_rivals: "Rivals",
      quiet_account: "Quiet in both windows.",
      kpi: "KPI",
      fell_most: "fell the most",
      also_fell: "also fell",
      rose_most: "rose the most",
      also_rose: "also rose",
      brief_none: "No brand score moved against the previous window.",
      indicative_only: "indicative only",
      based_on: "based on",
      items_word: "items",
      sources_link: "Sources",
      view_with_note: "Scores include presenter posts; praise for a presenter lifts the score.",
      view_with_nopraise: "Scores include presenter posts, except celebrity-only praise.",
      view_without_note: "Scores leave out presenter posts and presenter-only praise.",
      score_rule: "Score = sentiment 0 to 100. Healthy (provisional) means 60 or above. Watch (provisional) means 40 to 59. Below 40 is at risk (provisional). These bands are a reading aid in this page, not an agreed target.",
      star_note: "A star means the change is indicative only, because one of the two windows has fewer than 10 items.",
      decision: "Decision",
      should_owner: "Should this team take it on now?",
      owner_label: "Owner",
      suggested: "suggested",
      prices_yet: "Prices: no data yet",
      top_posts_title: "Top posts this window",
      open_original: "Open original",
      technical: "Technical detail",
      trend_title: "Trends",
      trend_sentiment: "Sentiment score over time",
      trend_posts: "Brand's own posts per week",
      trend_own_note: "Posts the brand published.",
      trend_own_fb: "Facebook posts the brand published.",
      trend_own_tt: "TikTok posts the brand published.",
      trend_x_note: "People talking about the brand, not the brand posting.",
      show_numbers: "Show numbers",
      hide_numbers: "Hide numbers",
      month_title: "Marketing and talk by month",
      month_own: "What each brand posts",
      month_public: "What the public says",
      month_partial: "partial",
      month_none: "No gap versus us meets the provisional rule this month.",
      month_rule: "Provisional bands. A competitor is ahead of us when their count is at least 1.5 times Malee and the gap is at least 3 posts, or 10 for public mentions. We are ahead on the same rule the other way. A partial month, or a month with no data, is not compared and is not treated as zero. These bands are a reading aid, not an agreed target.",
      no_compare: "no Malee data to compare",
      vs_us: "vs us",
      malee_zero: "Malee 0",
      they_zero: "they 0",
      under_title: "We are under",
      ahead_title: "We are ahead",
      summary_ahead: "ahead of us",
      summary_behind: "behind us",
      summary_zero: "none",
      summary_none: "no complete month to compare",
      alert_under_own: "they are doing much more here, so we should check whether to step up",
      alert_under_public: "customers talk about them far more, so check whether it is a campaign or a complaint",
      alert_ahead: "we are ahead here, so keep it and do not overspend",
      legend_them: "red = competitor does more than us",
      legend_us: "green = we do more",
      legend_level: "grey = about level",
      legend_hatch: "hatched = no data",
      legend_partial: "≥ = partial month",
      month_all: "Show all months",
      month_six_pre: "Last",
      month_six_rest: "months",
      month_show_all: "Show all",
      month_show_less: "Show the top",
      x_official: "X official",
      x_public: "Public X",
      filter_x_own: "X (own posts)",
      month_filter: "Channel",
      channel_nodata: "No posts were collected for this channel, so every month is no data.",
      icon_credit: "Facebook, TikTok, X, and Instagram icons are from Simple Icons (CC0). Pantip and News use plain icons drawn for this page.",
      legend_less: "fewer",
      legend_more: "more",
      alert_boost_own: "a competitor is posting more here, so check our plan for the next month.",
      alert_boost_us: "our own posts rose, so review what ran before planning the next month.",
      alert_quiet: "our own posts dropped, so check the plan for the next month.",
      alert_public: "customers talk about it more, so check whether it is a campaign or a complaint (open the posts).",
      trend_note: "Only 2 months of labelled data so far; each refresh adds a point.",
      trend_layout: "Layout preview: the frame is ready, each refresh fills in real months.",
      no_data_yet: "no data yet",
      trend_zero: "0 posts in the collected file this week",
      trend_axis: "Plotted from",
      trend_span_last: "Last",
      trend_span_months: "months"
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
      nav_methods: "เกี่ยวกับข้อมูล",
      tab_overview: "ภาพรวม",
      tab_scores: "คะแนน",
      tab_sentiment: "คะแนน",
      tab_campaigns: "แคมเปญและไทม์ไลน์",
      tab_timeline: "ไทม์ไลน์",
      tab_prices: "ราคา",
      tab_coverage: "แหล่งข้อมูล",
      tab_feed: "ฟีด",
      actions_title: "สิ่งที่ควรทำสัปดาห์นี้",
      actions_do: "ทำอะไร",
      actions_why: "เพราะอะไร",
      score_all: "ทุกโพสต์",
      score_nofan: "ความรู้สึกต่อสินค้า (ไม่นับผลพรีเซนเตอร์)",
      praise_on: "รวมคำชมเฉพาะพรีเซนเตอร์",
      presenter_tag: "พรีเซนเตอร์",
      rule_note: "ของความเห็นที่ไม่ตรงกัน เป็นกฎคำชมพรีเซนเตอร์เท่านั้น Checky มาร์กว่ากลางๆ ป้ายที่ใช้อยู่คงไว้เป็นเชิงบวก",
      checky_file: "ผลการตรวจของ Checky",
      indicative: "ใช้ดูแนวทางเท่านั้น",
      vs_period: "เทียบช่วงก่อน",
      prev_window: "30 วัน",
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
      hold_title: "อินสตาแกรม",
      hold_note: "เฉพาะผู้ติดตาม และพักไว้ ตัวเลขนี้คือยอดบนโปรไฟล์จากการทดสอบการเข้าถึง ไม่ใช่ฟีดโพสต์ ถ้าข้อความบนหน้ากับข้อมูลในหน้าไม่ตรงกัน จะแสดงทั้งสองตัว โพสต์ติ๊กต็อกถูกเก็บแล้ว และอยู่ในฟีดคู่แข่ง",
      hold_pill: "เฉพาะผู้ติดตาม พักไว้",
      followers_json: "ผู้ติดตามในข้อมูลของหน้า",
      profile_posts: "โพสต์บนโปรไฟล์",
      caveat_title: "วิธีอ่านหน้านี้",
      caveat_x: "ปริมาณบน X มาจากกระแสแฟนเป็นหลัก ยอดที่มากกว่าไม่ได้แปลว่าแคมเปญของแบรนด์ใหญ่กว่า และแบรนด์ต่างๆ เทียบกันตรงๆ ไม่ได้",
      caveat_comments: "คอมเมนต์เฟซบุ๊กเป็นแค่ตัวอย่าง ประมาณ 10 ต่อโพสต์ ไม่ใช่ทั้งเธรด",
      caveat_ads: "รายการโฆษณาของทิปโก้มีแค่หน้าแรก ไม่มีการประมาณรหัสที่ขาด",
      caveat_labels: "ป้ายในช่วงปัจจุบันถูกเทียบกับ Checky แล้ว ป้ายที่ยังเป็นรอตรวจจะติดป้ายรอตรวจ ความรู้สึกที่นี่คือป้ายที่ใช้ทำงาน",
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
      campaign: "แคมเปญ",
      score_with: "รวมโพสต์พรีเซนเตอร์",
      score_without: "ไม่รวมโพสต์พรีเซนเตอร์",
      praise_line: "คำชมเฉพาะพรีเซนเตอร์นับเป็นเชิงบวกเมื่อรวมโพสต์พรีเซนเตอร์อยู่ ปิด รวมคำชมเฉพาะพรีเซนเตอร์ เพื่อตัดคำชมคนดังและเก็บที่เหลือ คะแนนแบบไม่รวมพรีเซนเตอร์ตัดโพสต์แฟนทั้งหมด รวมคำชมนั้นด้วย",
      how_adds: "คิดคะแนนอย่างไร",
      baseline: "ฐาน 50",
      ups: "ส่วนที่ดันขึ้น",
      downs: "ส่วนที่ดึงลง",
      kpi_mentions: "การพูดถึง",
      kpi_net: "ความรู้สึกสุทธิ",
      kpi_complaints: "คำร้องเรียน",
      kpi_issue: "ประเด็นหลัก",
      kpi_sov: "สัดส่วนเสียงของมาลี",
      drivers: "อะไรขยับคะแนน",
      open_drivers: "เปิดแบรนด์เพื่อดูตัวขับ",
      show_in_feed: "ดูในฟีด",
      recency_new: "สัปดาห์นี้",
      recency_recent: "เดือนนี้",
      recency_year: "ปีนี้",
      recency_old: "เก่ากว่า",
      recency_unk: "ไม่มีวันที่",
      alerts_title: "การแจ้งเตือน",
      recs_title: "ข้อเสนอแนะ",
      severity: "ความรุนแรง",
      owner: "ผู้รับผิดชอบ",
      risk: "ความเสี่ยง",
      act_now: "ตอนนี้",
      act_30: "30 วัน",
      act_90: "90 วัน",
      support: "ร่วมกับ",
      charts: "กราฟ",
      chart_sov: "สัดส่วนการพูดถึง",
      chart_sent: "ความรู้สึกตามแบรนด์",
      chart_plat: "สัดส่วนแพลตฟอร์ม",
      chart_time: "การพูดถึงตามเวลา",
      chart_topics: "หัวข้อร้องเรียน มาลีเทียบคู่แข่ง",
      keywords: "หัวข้อที่พูดถึง",
      keyword_clear: "ล้างหัวข้อ",
      complaints_title: "ตารางคำร้องเรียน",
      complaint_rule: "ความรุนแรงใช้ค่าจากการแจ้งเตือนถ้ารายการนี้อยู่ในหลักฐาน ไม่งั้นสูงเมื่อเป็นร้องเรียนคุณภาพ กลางเมื่อเชิงลบอื่น และต่ำเมื่อปนกัน ผู้รับผิดชอบใช้ทีมในข้อเสนอแนะถ้ารายการนี้ถูกอ้าง ไม่งั้นใช้หัวข้อแรกที่ตรง",
      issue: "ประเด็น",
      mention_feed: "ฟีดการพูดถึง",
      search: "ค้นหา",
      sort_new: "ใหม่สุด",
      sort_old: "เก่าสุด",
      sort_neg: "เชิงลบก่อน",
      export_csv: "ส่งออก CSV",
      print: "พิมพ์",
      translation: "ภาษาอังกฤษ",
      feed_title: "ฟีดคู่แข่ง",
      feed_hint: "โพสต์ทางการบนเฟซบุ๊กและติ๊กต็อก โพสต์สาธารณะบน X จะไม่ขึ้นจนกว่าจะเปิด รวมโพสต์สาธารณะและแฟน และเมื่อเปิดแล้วจะเอาเฉพาะโพสต์ที่มีรูปที่เก็บไว้ หรือกลุ่มบนสุดของช่วงนั้น",
      include_public: "รวมโพสต์สาธารณะและแฟน",
      top_posts: "โพสต์เด่น",
      post_feed: "โพสต์",
      open_post: "เปิดโพสต์",
      more: "เพิ่มเติม",
      less: "ย่อ",
      window_current: "ช่วงปัจจุบัน",
      window_previous: "ช่วงก่อนหน้า",
      window_all: "ทั้งหมดที่เก็บ",
      brand_cards: "การ์ดแบรนด์",
      quiet_last: "โพสต์ล่าสุด",
      partial_bound: "บางส่วน (ขอบล่าง)",
      posts_now: "โพสต์ ช่วงปัจจุบัน",
      posts_prev: "โพสต์ ช่วงก่อนหน้า",
      no_image: "ไม่ได้เก็บรูป",
      views: "ยอดดู",
      views_as_shown: "ยอดดู ตามที่เห็น",
      saves: "บันทึก",
      format_video: "วิดีโอ",
      format_photo: "รูป",
      format_album: "อัลบั้ม",
      format_carousel: "คารูเซล",
      format_text: "ข้อความ",
      eng_score: "การมีส่วนร่วม",
      formula_lead: "สูตรจัดอันดับ",
      coverage_prev_title: "ช่วงก่อนหน้า",
      coverage_prev_note: "บางส่วน หมายถึงจำนวนที่เก็บได้เป็นขอบล่าง ไม่ใช่ศูนย์ และไม่ใช่จำนวนเต็ม",
      high: "สูง",
      medium: "กลาง",
      low: "ต่ำ",
      none_side: "ไม่มี",
      f_sort: "เรียง",
      top_keep: "จำนวนที่ไม่มีไม่ถูกนับ และไม่ถูกใส่เป็นศูนย์ โพสต์สาธารณะที่อยู่ในฟีดคือโพสต์ที่มีรูปที่เก็บไว้ หรือ 100 อันดับแรกของช่วงนั้น จากถูกใจ + รีโพสต์ + ตอบกลับ + โควต",
      chart_rivals: "คู่แข่ง",
      quiet_account: "เงียบทั้งสองช่วง",
      kpi: "ตัวชี้วัด",
      fell_most: "ลดมากที่สุด",
      also_fell: "ก็ลด",
      rose_most: "เพิ่มมากที่สุด",
      also_rose: "ก็เพิ่ม",
      brief_none: "ไม่มีแบรนด์ที่คะแนนขยับจากช่วงก่อน",
      indicative_only: "ใช้ดูแนวทางเท่านั้น",
      based_on: "จาก",
      items_word: "รายการ",
      sources_link: "แหล่งที่มา",
      view_with_note: "คะแนนรวมโพสต์พรีเซนเตอร์ คำชมพรีเซนเตอร์ดันคะแนนขึ้น",
      view_with_nopraise: "คะแนนรวมโพสต์พรีเซนเตอร์ แต่ไม่รวมคำชมเฉพาะตัวพรีเซนเตอร์",
      view_without_note: "คะแนนไม่รวมโพสต์พรีเซนเตอร์และคำชมเฉพาะพรีเซนเตอร์",
      score_rule: "คะแนน = ความรู้สึก 0 ถึง 100 ดี (ชั่วคราว) หมายถึง 60 ขึ้นไป เฝ้าระวัง (ชั่วคราว) หมายถึง 40 ถึง 59 ต่ำกว่า 40 คือเสี่ยง (ชั่วคราว) เกณฑ์นี้เป็นตัวช่วยอ่านในหน้านี้ ไม่ใช่เป้าหมายที่ตกลงกันแล้ว",
      star_note: "ดอกจันหมายถึงส่วนต่างใช้ดูแนวทางเท่านั้น เพราะช่วงใดช่วงหนึ่งมีไม่ถึง 10 รายการ",
      decision: "การตัดสินใจที่",
      should_owner: "ทีมนี้ควรลงมือตอนนี้หรือไม่",
      owner_label: "ผู้รับผิดชอบ",
      suggested: "วันที่แนะนำ",
      prices_yet: "ราคา: ยังไม่มีข้อมูล",
      top_posts_title: "โพสต์เด่นในช่วงนี้",
      open_original: "เปิดต้นฉบับ",
      technical: "รายละเอียดทางเทคนิค",
      trend_title: "แนวโน้ม",
      trend_sentiment: "คะแนนความรู้สึกตามเวลา",
      trend_posts: "โพสต์ของแบรนด์เองต่อสัปดาห์",
      trend_own_note: "โพสต์ที่แบรนด์เผยแพร่",
      trend_own_fb: "โพสต์เฟซบุ๊กที่แบรนด์เผยแพร่",
      trend_own_tt: "โพสต์ติ๊กต็อกที่แบรนด์เผยแพร่",
      trend_x_note: "คนพูดถึงแบรนด์ ไม่ใช่แบรนด์เป็นคนโพสต์",
      show_numbers: "แสดงตัวเลข",
      hide_numbers: "ซ่อนตัวเลข",
      month_title: "การตลาดและการพูดถึงรายเดือน",
      month_own: "สิ่งที่แต่ละแบรนด์โพสต์",
      month_public: "สิ่งที่คนพูดถึง",
      month_partial: "บางส่วน",
      month_none: "เดือนนี้ไม่มีช่องว่างเทียบกับเราที่เข้าเกณฑ์ชั่วคราว",
      month_rule: "เกณฑ์ชั่วคราว คู่แข่งมากกว่าเราเมื่อจำนวนอย่างน้อย 1.5 เท่าของมาลี และห่างอย่างน้อย 3 โพสต์ หรือ 10 สำหรับการพูดถึงสาธารณะ เรามากกว่าเมื่อเข้าเกณฑ์เดียวกันในทางกลับกัน เดือนที่เก็บไม่ครบหรือไม่มีข้อมูลไม่ถูกนำมาเทียบ และไม่ถูกนับเป็นศูนย์ เกณฑ์นี้เป็นตัวช่วยอ่าน ไม่ใช่เป้าหมายที่ตกลงกันแล้ว",
      no_compare: "ไม่มีข้อมูลมาลีให้เทียบ",
      vs_us: "เทียบกับเรา",
      malee_zero: "มาลี 0",
      they_zero: "เขา 0",
      under_title: "เราตามหลัง",
      ahead_title: "เราอยู่ข้างหน้า",
      summary_ahead: "มากกว่าเรา",
      summary_behind: "น้อยกว่าเรา",
      summary_zero: "ไม่มี",
      summary_none: "ไม่มีเดือนที่เก็บครบให้เทียบ",
      alert_under_own: "เขาทำมากกว่าเราชัดเจนที่นี่ ดังนั้นควรตรวจว่าเราจะเพิ่มหรือไม่",
      alert_under_public: "คนพูดถึงเขามากกว่าเราชัดเจน ดังนั้นเปิดโพสต์ดูว่าเป็นแคมเปญหรือเรื่องร้องเรียน",
      alert_ahead: "เราอยู่ข้างหน้าที่นี่ ดังนั้นคงไว้ และไม่ต้องทุ่มเพิ่ม",
      legend_them: "แดง = คู่แข่งทำมากกว่าเรา",
      legend_us: "เขียว = เราทำมากกว่า",
      legend_level: "เทา = พอๆ กัน",
      legend_hatch: "ลาย = ไม่มีข้อมูล",
      legend_partial: "≥ = เดือนที่เก็บไม่ครบ",
      month_all: "แสดงทุกเดือน",
      month_six_pre: "ล่าสุด",
      month_six_rest: "เดือน",
      month_show_all: "แสดงทั้งหมด",
      month_show_less: "แสดงอันดับแรก",
      x_official: "X บัญชีทางการ",
      x_public: "X สาธารณะ",
      filter_x_own: "X (โพสต์ของแบรนด์)",
      month_filter: "ช่องทาง",
      channel_nodata: "ช่องนี้ไม่ได้เก็บโพสต์ ดังนั้นทุกเดือนจึงไม่มีข้อมูล",
      icon_credit: "ไอคอนเฟซบุ๊ก ติ๊กต็อก X และอินสตาแกรมมาจาก Simple Icons (CC0) พันทิปและข่าวใช้ไอคอนเรียบง่ายที่วาดสำหรับหน้านี้",
      legend_less: "น้อย",
      legend_more: "มาก",
      alert_boost_own: "คู่แข่งโพสต์มากขึ้นที่นี่ ดังนั้นตรวจแผนของเราสำหรับเดือนถัดไป",
      alert_boost_us: "โพสต์ของเราเพิ่มขึ้น ดังนั้นดูก่อนว่าเดือนนี้ทำอะไร แล้วค่อยวางแผนเดือนถัดไป",
      alert_quiet: "โพสต์ของเราลดลง ดังนั้นตรวจแผนสำหรับเดือนถัดไป",
      alert_public: "คนพูดถึงมากขึ้น ดังนั้นเปิดโพสต์ดูว่าเป็นแคมเปญหรือเรื่องร้องเรียน",
      trend_note: "ตอนนี้มีป้ายกำกับเพียง 2 เดือน แต่ละครั้งที่รีเฟรชจะเพิ่มหนึ่งจุด",
      trend_layout: "โครงร่างพร้อมแล้ว แต่ละครั้งที่รีเฟรชจะเติมเดือนที่เป็นข้อมูลจริง",
      no_data_yet: "ยังไม่มีข้อมูล",
      trend_zero: "0 โพสต์ในไฟล์ที่เก็บมาในสัปดาห์นี้",
      trend_axis: "วาดตั้งแต่",
      trend_span_last: "ช่วง",
      trend_span_months: "เดือนล่าสุด"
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
    lastPosts: [],
    scoreMode: "with",
    feedWindow: "current",
    feedBrand: "all",
    feedPlat: "all",
    feedPublic: false,
    mentionQuery: "",
    mentionSort: "newest",
    keyword: "",
    sentFocus: "",
    openCaps: {},
    trendChannel: "all",
    trendSpan: "recent",
    trendNumbers: false,
    monthSpan: "six",
    monthChannel: "all",
    alertAll: false,
    trendCharts: []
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
    if (!sources || !sources.length || !sources.every(goodSource)) return nodata();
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
    const bits = [];
    if (item.label.checky_batch) bits.push("Batch " + item.label.checky_batch);
    if (item.label.checky_verdict) bits.push("Checky " + item.label.checky_verdict);
    if (item.label.ci_resolution) bits.push(item.label.ci_resolution);
    if (item.label.checky_note) bits.push(item.label.checky_note);
    const collected = item.label.checky_checked_at || item.label.labeled_at;
    const source = {
      url: item.url,
      collected_at: collected,
      method: "labels.checky_status, joined to checky_results_all.csv on item_url + brand",
      label: bits.join(" · ")
    };
    if (!goodSource(source)) {
      return '<span class="pilot badge badge-' + esc(status) + '" data-pilot="1">' + esc(t(key)) + "</span>";
    }
    return '<button type="button" class="pilot ev badge badge-' + esc(status) + '" data-pilot="1" data-evidence="' + enc([source]) + '">' + esc(t(key)) + "</button>";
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
      : item.channel === "tiktok"
      ? [["views", "views"], ["likes", "likes"], ["comments", "comments"], ["shares", "shares"]]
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
  function checkyHref() {
    return (state.data.meta && state.data.meta.checky_url) || "https://github.com/noppasit-nit/Malee-s-CI/blob/main/data/checky_results_all.csv";
  }
  function batchBreakdown(rows) {
    const batches = {};
    rows.forEach(function (item) {
      const batch = (item.label && item.label.checky_batch) || "?";
      if (!batches[batch]) batches[batch] = { agree: 0, disagree: 0, n: 0 };
      batches[batch].n += 1;
      if (item.label.checky_status === "agree") batches[batch].agree += 1;
      if (item.label.checky_status === "disagree") batches[batch].disagree += 1;
    });
    return Object.keys(batches).sort().map(function (batch) {
      const bag = batches[batch];
      return "Batch " + batch + ": " + bag.agree + " agree, " + bag.disagree + " disagree (" + bag.n + ")";
    }).join(". ");
  }
  function agreementBar() {
    if (!state.data.meta.pilot_mode) return "";
    const rows = state.data.items.filter(function (item) { return item.label && (item.label.checky_status === "agree" || item.label.checky_status === "disagree"); });
    const agree = rows.filter(function (item) { return item.label.checky_status === "agree"; });
    if (!rows.length) return '<p class="pilot" data-pilot="1">' + nodata() + "</p>";
    const fileName = (state.data.meta && state.data.meta.checky_file) || "checky_results_all.csv";
    const sources = rows.map(function (item) {
      const batch = item.label.checky_batch ? "batch " + item.label.checky_batch : "batch not on the check file";
      return {
        url: item.url,
        collected_at: item.label.labeled_at,
        method: item.label.method + "; labels.checky_status. Independent rows are in " + fileName + ".",
        label: item.label.checky_status + " · " + batch
      };
    });
    sources.unshift({
      url: checkyHref(),
      collected_at: (state.data.meta && state.data.meta.checky_checked_at) || "2026-11-30T16:43:27+07:00",
      method: "Checky independent review in " + fileName + ". The figure is labels.checky_status. Hover shows the per-batch breakdown.",
      label: batchBreakdown(rows)
    });
    const pct = (Math.round(1000 * agree.length / rows.length) / 10).toFixed(1);
    const shown = agree.length + "/" + rows.length + " (" + pct + "%)";
    const ruleRows = rows.filter(function (item) {
      return item.label.checky_status === "disagree" && String(item.label.checky_note || "").indexOf("presenter praise positive") !== -1;
    });
    const ruleSources = ruleRows.map(function (item) {
      return { url: item.url, collected_at: item.label.labeled_at, method: item.label.method, label: item.label.checky_note };
    });
    const ruleBit = ruleRows.length
      ? metric({ display: String(ruleRows.length), sources: ruleSources }) + " " + esc(t("rule_note"))
      : "";
    return '<p class="pilot agree-line" data-pilot="1"><span class="k">' + esc(t("agree")) + "</span> " +
      metric({ display: shown, sources: sources }) +
      ' <a href="' + esc(checkyHref()) + '">' + esc(t("checky_file")) + "</a> " +
      ruleBit + "</p>";
  }
  function applyTab() {
    ["overview", "scores", "feed", "campaigns", "coverage"].forEach(function (id) {
      const panel = document.getElementById("panel-" + id);
      if (panel) panel.hidden = state.tab !== id;
    });
    document.querySelectorAll("#tabs [data-tab]").forEach(function (button) {
      button.setAttribute("aria-selected", button.dataset.tab === state.tab ? "true" : "false");
    });
    if (state.tab === "campaigns") drawCharts(state.lastPosts || []);
    if (state.tab === "scores") {
      drawSentimentCharts();
      drawTrendCharts();
    }
  }
  function windowRows(mode, windowName) {
    return state.data.items.filter(function (item) {
      if (!item.label) return false;
      const win = (item.label && item.label.window) || item.window || "";
      if (win !== windowName) return false;
      if (!state.brands.has(item.brand)) return false;
      if (state.channel !== "all" && item.channel !== state.channel) return false;
      if (!state.types.has(item.type)) return false;
      if (mode === "without") {
        if (item.type === "fan" || item.presenter) return false;
        if (item.presenter_only || item.label.presenter_only) return false;
        return true;
      }
      if (!state.praise && (item.presenter_only || item.label.presenter_only)) return false;
      if (!state.presenter && (item.type === "fan" || item.presenter)) return false;
      return true;
    });
  }
  function activeMode() {
    return state.scoreMode === "without" ? "without" : "with";
  }
  function oneDecimal(value) {
    const rounded = Math.round(value * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  }
  function deltaParts(cur, prev) {
    if (!cur || !prev || cur.score == null || prev.score == null) return null;
    const diff = cur.score - prev.score;
    const shown = diff === 0 ? "0" : (diff > 0 ? "+" : "−") + String(Math.abs(diff));
    const sources = scoreSources(cur.rows.concat(prev.rows));
    if (sources.length !== cur.n + prev.n) return null;
    const low = (cur.n > 0 && cur.n < LOW_N) || (prev.n > 0 && prev.n < LOW_N);
    return { diff: diff, shown: shown, sources: sources, low: low };
  }
  function deltaHtml(cur, prev) {
    const part = deltaParts(cur, prev);
    if (!part) return nodata();
    return metric({ display: part.shown, sources: part.sources }) + (part.low ? ' <span class="low">' + esc(t("indicative")) + "</span>" : "");
  }
  function deltaChip(part) {
    const cls = "delta " + (part.diff < 0 ? "down" : part.diff > 0 ? "up" : "") + (part.low ? " low" : "");
    const star = part.low ? ' <span class="star" aria-hidden="true">*</span>' : "";
    return '<span class="' + cls + '">' + metric({ display: part.shown, sources: part.sources }) + star + "</span>";
  }
  function joinNames(models) {
    const names = models.map(function (row) { return row.brand.name; });
    if (names.length <= 1) return names[0] || "";
    if (state.lang === "th") return names.join(" และ ");
    if (names.length === 2) return names[0] + " and " + names[1];
    return names.slice(0, -1).join(", ") + ", and " + names[names.length - 1];
  }
  function mergedPart(models) {
    const sources = [];
    models.forEach(function (row) { row.part.sources.forEach(function (source) { sources.push(source); }); });
    return { diff: models[0].part.diff, shown: models[0].part.shown, sources: sources, low: models[0].part.low };
  }
  function moveSentence(models, mostKey, alsoKey) {
    const groups = [];
    models.forEach(function (row) {
      const key = row.part.diff + (row.part.low ? "*" : "");
      const last = groups[groups.length - 1];
      if (last && last.key === key) last.items.push(row);
      else groups.push({ key: key, items: [row] });
    });
    return groups.map(function (group, index) {
      const part = mergedPart(group.items);
      const note = part.low ? ", " + t("indicative_only") : "";
      const verb = index === 0 ? t(mostKey) : t(alsoKey);
      return esc(joinNames(group.items)) + " " + esc(verb) + " (" + deltaChip(part) + esc(note) + ")";
    }).join("; ") + ".";
  }
  function briefingHtml(models) {
    const fell = models.filter(function (row) { return row.part && row.part.diff < 0; })
      .sort(function (a, b) { return a.part.diff - b.part.diff || a.brand.name.localeCompare(b.brand.name); });
    if (fell.length) return moveSentence(fell, "fell_most", "also_fell");
    const rose = models.filter(function (row) { return row.part && row.part.diff > 0; })
      .sort(function (a, b) { return b.part.diff - a.part.diff || a.brand.name.localeCompare(b.brand.name); });
    if (rose.length) return moveSentence(rose, "rose_most", "also_rose");
    return esc(t("brief_none"));
  }
  function switchHtml() {
    const withOn = state.scoreMode !== "without";
    return '<div class="score-switch" role="group">' +
      '<button type="button" data-score-mode="with" aria-pressed="' + (withOn ? "true" : "false") + '">' + esc(t("score_with")) + "</button>" +
      '<button type="button" data-score-mode="without" aria-pressed="' + (withOn ? "false" : "true") + '">' + esc(t("score_without")) + "</button>" +
      "</div>";
  }
  function topicName(id) {
    const configured = (state.data.topics || []).find(function (row) { return row.id === id; });
    return configured ? (state.lang === "th" ? configured.th : configured.en) : id;
  }
  function recencyChip(date) {
    const bucket = scoreBucket(ageDays(date));
    const key = { new: "recency_new", recent: "recency_recent", year: "recency_year", old: "recency_old" }[bucket] || "recency_unk";
    return '<span class="rb rb-' + esc(bucket) + '">' + esc(t(key)) + "</span>";
  }
  function addsLine(rows) {
    const health = healthOf(rows);
    if (!health.n || !health.den) return nodata();
    let upW = 0;
    let downW = 0;
    const upRows = [];
    const downRows = [];
    rows.forEach(function (row) {
      const value = sentimentValue(row);
      if (!value) return;
      const weight = SCORE_WEIGHT[scoreBucket(ageDays(row.date))];
      if (value.v > 0) { upW += weight * value.v; upRows.push(row); }
      if (value.v < 0) { downW += weight * Math.abs(value.v); downRows.push(row); }
    });
    const upHtml = upRows.length ? metric({ display: oneDecimal(50 * upW / health.den), sources: scoreSources(upRows) }) : esc(t("none_side"));
    const downHtml = downRows.length ? metric({ display: oneDecimal(50 * downW / health.den), sources: scoreSources(downRows) }) : esc(t("none_side"));
    return '<p class="how">' + esc(t("how_adds")) + ': <span class="formula">' + esc(t("baseline")) + "</span> + " + upHtml + " − " + downHtml + " = " + scoreButton(health, "", "part") + "</p>" +
      '<p class="driver">' + esc(driverLine(rows)) + "</p>";
  }
  function numMetric(entry) {
    if (!entry || !entry.summable) return null;
    const n = Number(entry.display);
    return Number.isFinite(n) ? n : null;
  }
  function engagementOf(item) {
    const metrics = item.metrics || {};
    let score = 0;
    let any = false;
    const sources = [];
    function add(key, factor) {
      const n = numMetric(metrics[key]);
      if (n == null) return false;
      score += n * factor;
      any = true;
      (metrics[key].sources || []).forEach(function (source) { sources.push(source); });
      return true;
    }
    if (!add("views", 0.01)) add("impressions", 0.01);
    if (!add("likes", 1)) add("reactions", 1);
    if (!add("comments", 2)) add("replies", 2);
    if (!add("shares", 1)) { add("reposts", 1); add("quotes", 1); }
    if (!any || !sources.length || !sources.every(goodSource)) return null;
    return { display: oneDecimal(score), sources: sources };
  }
  function evidencePack(urls, collected, method) {
    return (urls || []).filter(function (url) { return String(url || "").indexOf("http") === 0; }).map(function (url) {
      return { url: url, collected_at: collected || "2026-11-30", method: method || "recorded in the evidence file", label: "" };
    });
  }
  function filePack(file, urls) {
    if (!file) return [];
    const collected = file.generated_at || file.collected || "2026-11-30";
    const method = "Draft from the collected files. " + (file.note || "");
    return evidencePack(urls, collected, method);
  }
  function addDays(iso, days) {
    const parts = String(iso || "").slice(0, 10).split("-");
    if (parts.length !== 3) return "";
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
    if (!Number.isFinite(date.getTime())) return "";
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
  }
  function renderActions(root) {
    const file = state.data.recommendations;
    const recs = ((file && file.recommendations) || []).slice().sort(function (a, b) {
      const rank = { high: 0, medium: 1, low: 2 };
      return (rank[a.severity] == null ? 9 : rank[a.severity]) - (rank[b.severity] == null ? 9 : rank[b.severity]);
    });
    let html = "<h2>" + esc(t("actions_title")) + "</h2>";
    if (!recs.length) {
      html += "<p>" + nodata() + "</p>";
      root.innerHTML = html;
      return;
    }
    const suggested = addDays(state.data.meta.collected_date, 14);
    html += '<div class="actions">';
    recs.forEach(function (rec, index) {
      const sources = filePack(file, rec.evidence);
      const title = state.lang === "th" && rec.title_th ? rec.title_th : (rec.title_en || "");
      const now = ((rec.actions || {}).now) || [];
      const owner = [rec.owner_team].concat(rec.support_teams || []).filter(Boolean).join(", ");
      const question = esc(title) + ". " + esc(t("should_owner"));
      html += '<article class="action"><h3><span class="formula">' + esc(t("decision")) + " " + String(index + 1) + "</span>. " + question + "</h3>";
      now.forEach(function (line) {
        html += "<p class=\"do\">" + sourcedText(line, sources) + "</p>";
      });
      html += '<p class="meta">' + esc(t("owner_label")) + ": " + esc(owner || t("no_data")) + ". " + esc(t("suggested")) + " " +
        (sources.length ? metric({ display: fmtDate(suggested), sources: sources }) : when(suggested)) + "</p>";
      html += sources.length
        ? '<p><a class="ev evidence" data-evidence="' + enc(sources) + '" href="' + esc(sources[0].url) + '" target="_blank" rel="noopener">' + esc(t("evidence")) + "</a></p>"
        : "<p>" + nodata() + "</p>";
      html += "</article>";
    });
    html += "</div>";
    root.innerHTML = html;
  }
  function brandModels() {
    const mode = activeMode();
    const pool = mode === "without" ? productPool() : labeledPool(false);
    return selectedBrands().map(function (brand) {
      const rows = pool.filter(function (item) { return item.brand === brand.id; });
      const all = healthOf(labeledPool(false).filter(function (item) { return item.brand === brand.id; }));
      const bare = healthOf(productPool().filter(function (item) { return item.brand === brand.id; }));
      const headline = mode === "without" ? bare : all;
      const curWin = healthOf(windowRows(mode, "current").filter(function (item) { return item.brand === brand.id; }));
      const prevWin = healthOf(windowRows(mode, "previous").filter(function (item) { return item.brand === brand.id; }));
      return {
        brand: brand,
        rows: rows,
        all: all,
        bare: bare,
        headline: headline,
        cur: curWin,
        prev: prevWin,
        part: deltaParts(curWin, prevWin)
      };
    });
  }
  function renderBoard() {
    const root = document.getElementById("scoreboard");
    const mode = activeMode();
    const models = brandModels();
    const brief = document.getElementById("briefing");
    if (brief) brief.innerHTML = briefingHtml(models);
    const note = document.getElementById("presenter-note");
    if (note) {
      note.textContent = mode === "without"
        ? t("view_without_note")
        : (state.praise ? t("view_with_note") : t("view_with_nopraise"));
    }
    const rule = document.getElementById("score-rule");
    if (rule) rule.innerHTML = '<span class="formula">' + esc(t("score_rule")) + "</span>";
    let html = '<div class="board">';
    models.forEach(function (model) {
      const brand = model.brand;
      const headline = model.headline;
      const headlineKind = mode === "without" ? "nofan" : "all";
      const scoreLow = headline.n > 0 && headline.n < LOW_N;
      const band = bandOf(scoreLow ? null : headline.score);
      const part = model.part;
      const low = part ? part.low : false;
      const sources = scoreSources(headline.rows);
      const sourceBtn = sources.length === headline.n && headline.n
        ? '<button type="button" class="src-link ev" data-evidence="' + enc(sources) + '">' + esc(t("sources_link")) + "</button>"
        : "";
      html += '<article class="bcard' + (brand.us ? " us" : "") + (low ? " change-low" : "") + '" data-brand-card="' + esc(brand.id) + '"' +
        ' data-brand-name="' + esc(brand.name) + '" data-delta="' + (part ? String(part.diff) : "") + '" data-low="' + (low ? "1" : "0") + '">' +
        '<div class="bhead"><strong>' + esc(brand.name) + "</strong>" + (brand.us ? '<span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</div>" +
        '<div class="num">' + scoreButton(headline, brand.id, headlineKind) + "</div>" +
        '<div class="row">' +
        (scoreLow ? '<span class="badge watch">' + esc(t("indicative")) + "</span>" : '<span class="hs ' + band[0] + '">' + esc(band[1]) + "</span>") +
        (part ? deltaChip(part) : nodata()) +
        "</div>" +
        splitBar(headline.rows) +
        '<p class="meta">' + esc(driverLine(headline.rows)) + " " + esc(t("based_on")) + " " + nButton(headline, brand.id, "items") + " " + esc(t("items_word")) + ". " + sourceBtn + "</p>" +
        "</article>";
    });
    html += "</div>";
    root.innerHTML = html;
    const notes = document.getElementById("footnotes");
    if (notes) {
      notes.innerHTML = '<p class="note"><span class="star">*</span> <span class="caveat">' + esc(t("star_note")) + "</span></p>" + agreementBar();
    }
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
    const holds = (state.data.hold_snapshots || []).filter(function (row) {
      if (!snapVisible(row)) return false;
      const channel = (state.data.channels || []).find(function (entry) { return entry.id === row.channel; });
      return channel && channel.status === "on_hold";
    });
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
    let html = "<h2>" + esc(t("prices_yet")) + "</h2><p class=\"hint\">" + esc(t("prices_note")) + "</p>";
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
    const mode = activeMode();
    const current = windowRows(mode, "current");
    const previous = windowRows(mode, "previous");
    let html = "<h2>" + esc(t("sentiment_title")) + "</h2>" +
      '<p class="hint">' + esc(t("praise_line")) + "</p>";
    html += agreementBar();
    if (!state.data.sections.sentiment) {
      html += "<p>" + nodata() + " " + esc(t("no_labels")) + "</p>";
      root.innerHTML = html;
      return;
    }
    html += '<div class="board sent-board">';
    selectedBrands().forEach(function (brand) {
      const rows = current.filter(function (item) { return item.brand === brand.id; });
      const prevRows = previous.filter(function (item) { return item.brand === brand.id; });
      const health = healthOf(rows);
      const prev = healthOf(prevRows);
      const indicative = health.n > 0 && health.n < LOW_N;
      const band = bandOf(indicative ? null : health.score);
      const open = state.sentFocus === brand.id ? " open" : "";
      html += '<article class="bcard' + (brand.us ? " us" : "") + (indicative ? " indicative" : "") + '" data-sent-brand="' + esc(brand.id) + '">' +
        '<div class="bhead"><strong>' + esc(brand.name) + "</strong>" + (brand.us ? '<span class="pill active">' + esc(t("us")) + "</span>" : "") + "</div>" +
        '<div class="scoreline">' + scoreButton(health, brand.id, mode === "without" ? "nofan" : "all") +
        (indicative ? '<span class="low">' + esc(t("indicative")) + "</span>" : '<span class="hs ' + band[0] + '">' + esc(band[1]) + "</span>") + "</div>" +
        addsLine(rows) +
        '<p class="pair"><span class="k">' + esc(t("vs_period")) + ' <span class="formula">' + esc(t("prev_window")) + "</span></span> " + deltaHtml(health, prev) + "</p>" +
        '<p class="pair"><span class="k">n</span> ' + nButton(health, brand.id, "sent") + ' <span class="k">n</span> ' + nButton(prev, brand.id, "sent-prev") +
        (prev.n > 0 && prev.n < LOW_N ? ' <span class="low">' + esc(t("indicative")) + "</span>" : "") + "</p>" +
        "</article>";
      void open;
    });
    html += "</div>";
    html += kpiStrip(current);
    html += keywordChips(current);
    html += '<div id="sent-charts" class="grid charts"></div>';
    html += alertsPanel();
    html += recsPanel();
    html += driverBlock(current);
    html += complaintsTable(current);
    html += mentionFeed(current.concat(previous));
    root.innerHTML = html;
  }
  function kpiStrip(rows) {
    if (!rows.length) return "<p>" + nodata() + "</p>";
    const pos = rows.filter(function (item) { return item.label.sentiment === "positive"; });
    const neg = rows.filter(function (item) { return item.label.sentiment === "negative"; });
    const malee = rows.filter(function (item) { return item.brand === "malee"; });
    const net = rows.length ? (pos.length - neg.length) / rows.length : null;
    const comp = rows.length ? neg.length / rows.length : null;
    const topics = {};
    neg.forEach(function (item) {
      const tags = (item.label.topics && item.label.topics.length) ? item.label.topics : ["other"];
      tags.forEach(function (tag) {
        if (!topics[tag]) topics[tag] = [];
        topics[tag].push(item);
      });
    });
    let top = "";
    let topRows = [];
    Object.keys(topics).forEach(function (tag) {
      if (topics[tag].length > topRows.length) { top = tag; topRows = topics[tag]; }
    });
    function pct(value, sourceRows) {
      if (value == null || !sourceRows.length) return nodata();
      const sources = scoreSources(sourceRows);
      if (sources.length !== sourceRows.length) return nodata();
      return metric({ display: oneDecimal(value * 100) + "%", sources: sources });
    }
    const issue = top ? '<span>' + esc(topicName(top)) + '</span> <span class="pair"><span class="k">n</span> ' + nButton(healthOf(topRows), "malee", "issue") + "</span>" : nodata();
    return '<div class="kpis">' +
      kpi(t("kpi_mentions"), nMetric(rows)) +
      kpi(t("kpi_net"), pct(net, rows)) +
      kpi(t("kpi_complaints"), pct(comp, rows)) +
      kpi(t("kpi_issue"), issue) +
      kpi(t("kpi_sov"), pct(rows.length ? malee.length / rows.length : null, rows)) +
      "</div>";
  }
  function kpi(label, valueHtml) {
    return '<article class="kpi"><div class="pair"><span class="k">' + esc(label) + "</span> " + valueHtml + "</div></article>";
  }
  function keywordChips(rows) {
    const topics = {};
    rows.forEach(function (item) {
      (item.label.topics || []).forEach(function (tag) {
        if (!topics[tag]) topics[tag] = [];
        topics[tag].push(item);
      });
    });
    const keys = Object.keys(topics).sort(function (a, b) { return topics[b].length - topics[a].length; }).slice(0, 8);
    if (!keys.length) return "";
    let html = '<div class="chips"><span class="k">' + esc(t("keywords")) + "</span>";
    keys.forEach(function (tag) {
      const on = state.keyword === tag ? " on" : "";
      html += '<button type="button" class="chip' + on + '" data-keyword="' + esc(tag) + '">' + esc(topicName(tag)) + "</button>";
    });
    if (state.keyword) html += '<button type="button" class="chip" data-keyword="">' + esc(t("keyword_clear")) + "</button>";
    return html + "</div>";
  }
  function alertsPanel() {
    const file = state.data.alerts;
    const alerts = (file && file.alerts) || [];
    let html = "<h3>" + esc(t("alerts_title")) + "</h3>";
    if (!alerts.length) return html + "<p>" + nodata() + "</p>";
    html += '<div class="stack">';
    alerts.forEach(function (alert) {
      const sources = filePack(file, alert.evidence);
      const title = state.lang === "th" && alert.title_th ? alert.title_th : (alert.title_en || "");
      const sev = alert.severity ? '<span class="pill sev-' + esc(alert.severity) + '">' + esc(t(alert.severity) || alert.severity) + "</span>" : "";
      html += '<article class="card alert"><div class="post-top"><strong>' + esc(brandName(alert.brand)) + "</strong>" + sev + "</div>" +
        "<p>" + sourcedText(title, sources) + "</p>" +
        (alert.quote_th ? quote(alert.quote_th, sources) : "") +
        (alert.translation_en ? '<p class="tr">' + sourcedText(alert.translation_en, sources) + "</p>" : "") +
        "</article>";
    });
    return html + "</div>";
  }
  function recsPanel() {
    const file = state.data.recommendations;
    const recs = (file && file.recommendations) || [];
    let html = "<h3>" + esc(t("recs_title")) + "</h3>";
    if (!recs.length) return html + "<p>" + nodata() + "</p>";
    html += '<div class="stack">';
    recs.forEach(function (rec) {
      const sources = filePack(file, rec.evidence);
      const title = state.lang === "th" && rec.title_th ? rec.title_th : (rec.title_en || "");
      const sev = rec.severity ? '<span class="pill sev-' + esc(rec.severity) + '">' + esc(t(rec.severity) || rec.severity) + "</span>" : "";
      function acts(list, label) {
        if (!list || !list.length) return "";
        return "<p><span class=\"formula\">" + esc(label) + "</span> " + list.map(function (line) {
          return sourcedText(line, sources);
        }).join(" · ") + "</p>";
      }
      const actions = rec.actions || {};
      html += '<article class="card"><div class="post-top"><strong>' + sourcedText(title, sources) + "</strong>" + sev +
        '<span class="k">' + esc(t("owner")) + "</span> " + esc(rec.owner_team || t("no_data")) + "</div>" +
        "<p>" + sourcedText(rec.risk || "", sources) + "</p>" +
        acts(actions.now, t("act_now")) + acts(actions.d30, t("act_30")) + acts(actions.d90, t("act_90")) +
        (rec.kpi ? "<p><span class=\"k\">" + esc(t("kpi")) + "</span> " + sourcedText(rec.kpi, sources) + "</p>" : "") +
        "</article>";
    });
    return html + "</div>";
  }
  function driverBlock(rows) {
    const brandId = state.sentFocus || (selectedBrands()[0] && selectedBrands()[0].id) || "";
    const mine = rows.filter(function (item) { return item.brand === brandId; });
    let html = "<h3>" + esc(t("drivers")) + "</h3>";
    if (!mine.length) return html + "<p>" + nodata() + " " + esc(t("open_drivers")) + "</p>";
    const health = healthOf(mine);
    const points = topicPoints(mine, health.den).sort(function (a, b) { return Math.abs(b.pts) - Math.abs(a.pts); }).slice(0, 4);
    if (!points.length) return html + "<p>" + nodata() + "</p>";
    html += '<div class="stack">';
    points.forEach(function (entry) {
      const examples = entry.rows.slice().sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); }).slice(0, 2);
      const sources = scoreSources(entry.rows);
      const shown = (entry.pts >= 0 ? "+" : "−") + Math.abs(entry.pts).toFixed(1);
      html += '<article class="card"><div class="post-top"><strong>' + esc(topicName(entry.tag)) + "</strong> " +
        (sources.length ? '<button type="button" class="ev metric" data-evidence="' + enc(sources) + '">' + esc(shown) + "</button>" : nodata()) +
        ' <button type="button" class="ghost" data-keyword="' + esc(entry.tag) + '">' + esc(t("show_in_feed")) + "</button></div>";
      examples.forEach(function (item) {
        const src = labelSources(item);
        html += '<div class="quote-block">' + quote(item.label.evidence_quote || item.title, src) +
          (item.label.translation_en ? '<p class="tr">' + sourcedText(item.label.translation_en, src) + "</p>" : "") +
          '<p class="post-top"><span>' + esc(channelName(item.channel)) + "</span>" + when(item.date) + recencyChip(item.date) + badge(item) +
          (item.url ? ' <a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a>" : "") + "</p></div>";
      });
      html += "</article>";
    });
    return html + "</div>";
  }
  function complaintsTable(rows) {
    const complaints = rows.filter(function (item) {
      return item.label && (item.label.sentiment === "negative" || item.label.sentiment === "mixed");
    });
    let html = "<details class=\"postbox\"><summary>" + esc(t("complaints_title")) + "</summary>";
    html += '<p class="caveat">' + esc(t("complaint_rule")) + "</p>";
    if (!complaints.length) return html + "<p>" + nodata() + "</p></details>";
    html += '<div class="table-scroll"><table class="resp"><thead><tr><th>' + esc(t("date")) + "</th><th>" + esc(t("brand")) + "</th><th>" + esc(t("channel")) + "</th><th>" + esc(t("issue")) + "</th><th>" + esc(t("topics")) + "</th><th>" + esc(t("severity")) + "</th><th>" + esc(t("owner")) + "</th><th>" + esc(t("source")) + "</th></tr></thead><tbody>";
    complaints.forEach(function (item) {
      const topics = (item.label.topics || []).map(topicName).join(", ");
      const sev = severityOf(item);
      const owner = ownerOf(item);
      html += "<tr><td>" + when(item.date) + "</td><td>" + esc(brandName(item.brand)) + "</td><td>" + esc(channelName(item.channel)) + "</td><td>" +
        quote(item.label.evidence_quote || item.title, labelSources(item)) + "</td><td>" + esc(topics) + "</td><td>" +
        (sev ? esc(t(sev) || sev) : nodata()) + "</td><td>" + (owner ? esc(owner) : nodata()) + "</td><td>" +
        (item.url ? '<a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>" : nodata()) + "</td></tr>";
    });
    return html + "</tbody></table></div></details>";
  }
  function severityOf(item) {
    const alerts = ((state.data.alerts || {}).alerts) || [];
    const hit = alerts.find(function (alert) { return (alert.evidence || []).indexOf(item.url) !== -1; });
    if (hit && hit.severity) return hit.severity;
    const topics = (item.label && item.label.topics) || [];
    if (topics.indexOf("quality complaint") !== -1) return "high";
    if (item.label.sentiment === "negative") return "medium";
    if (item.label.sentiment === "mixed") return "low";
    return "";
  }
  function ownerOf(item) {
    const recs = ((state.data.recommendations || {}).recommendations) || [];
    const hit = recs.find(function (rec) { return (rec.evidence || []).indexOf(item.url) !== -1; });
    if (hit && hit.owner_team) return hit.owner_team;
    const rules = [["quality complaint", "QA"], ["health", "QA"], ["taste", "Brand"], ["packaging", "Brand"], ["price", "Sales"], ["availability", "Sales"], ["promo/giveaway", "Marketing"], ["presenter", "Marketing"]];
    const topics = (item.label && item.label.topics) || [];
    for (let i = 0; i < rules.length; i += 1) {
      if (topics.indexOf(rules[i][0]) !== -1) return rules[i][1];
    }
    return "";
  }
  function mentionFeed(rows) {
    const q = (state.mentionQuery || "").trim().toLowerCase();
    let list = rows.filter(function (item) {
      if (state.keyword && (item.label.topics || []).indexOf(state.keyword) === -1) return false;
      if (!q) return true;
      const blob = ((item.label.evidence_quote || "") + " " + (item.label.translation_en || "") + " " + (item.title || "")).toLowerCase();
      return blob.indexOf(q) !== -1;
    });
    list = list.slice().sort(function (a, b) {
      if (state.mentionSort === "oldest") return String(a.date || "").localeCompare(String(b.date || ""));
      if (state.mentionSort === "negative") {
        const rank = { negative: 0, mixed: 1, neutral: 2, positive: 3 };
        return (rank[a.label.sentiment] || 9) - (rank[b.label.sentiment] || 9);
      }
      return String(b.date || "").localeCompare(String(a.date || ""));
    });
    state.mentionRows = list;
    let html = '<details class="postbox" id="mention-feed"' + (state.keyword || state.mentionQuery ? " open" : "") + "><summary>" + esc(t("mention_feed")) + "</summary>";
    html += '<div class="frow">' +
      '<label class="fblock"><span class="k">' + esc(t("search")) + '</span><input id="mention-q" type="text" value="' + esc(state.mentionQuery) + '"></label>' +
      '<label class="fblock"><span class="k">' + esc(t("f_sort")) + '</span><select id="mention-sort">' +
      option("newest", t("sort_new")) + option("oldest", t("sort_old")) + option("negative", t("sort_neg")) +
      "</select></label>" +
      '<button type="button" class="ghost" id="mention-csv">' + esc(t("export_csv")) + "</button>" +
      '<button type="button" class="ghost" id="mention-print">' + esc(t("print")) + "</button></div>";
    if (!list.length) html += "<p>" + nodata() + "</p>";
    list.forEach(function (item) {
      const src = labelSources(item);
      html += '<article class="post"><div class="post-top"><strong>' + esc(brandName(item.brand)) + "</strong><span>" + esc(channelName(item.channel)) +
        "</span><span>" + esc(typeName(item.type)) + "</span><span>" + esc(sentimentName(item.label.sentiment)) + "</span>" + when(item.date) +
        praiseBadge(item) + badge(item) + "</div>" +
        quote(item.label.evidence_quote || item.title, src) +
        (item.label.translation_en ? '<p class="tr">' + sourcedText(item.label.translation_en, src) + "</p>" : "") +
        (item.label.campaign ? "<p class=\"hint\">" + esc(t("campaign")) + " " + sourcedText(item.label.campaign, src) + "</p>" : "") +
        "</article>";
    });
    return html + "</details>";
  }
  function option(value, label) {
    return '<option value="' + esc(value) + '"' + (state.mentionSort === value ? " selected" : "") + ">" + esc(label) + "</option>";
  }
  function trendMonths() {
    const months = [];
    const start = new Date(Date.UTC(2026, 9, 1));
    for (let i = 0; i < 12; i += 1) {
      const date = new Date(start.getTime());
      date.setUTCMonth(start.getUTCMonth() + i);
      months.push(date.toISOString().slice(0, 7));
    }
    return months;
  }
  function monthLabel(ym) {
    const parts = ym.split("-");
    const name = MONTHS[state.lang][Number(parts[1]) - 1] || parts[1];
    return name + " " + parts[0];
  }
  function windowForMonth(ym) {
    if (ym === "2026-10") return "previous";
    if (ym === "2026-11") return "current";
    const snaps = (state.data.history && state.data.history.snapshots) || [];
    const snap = snaps.find(function (row) { return row.month === ym && row.window; });
    return snap ? snap.window : "";
  }
  function weekMonday(iso) {
    const parts = String(iso || "").slice(0, 10).split("-");
    if (parts.length !== 3) return "";
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
    if (!Number.isFinite(date.getTime())) return "";
    const day = date.getUTCDay();
    const delta = day === 0 ? 6 : day - 1;
    date.setUTCDate(date.getUTCDate() - delta);
    return date.toISOString().slice(0, 10);
  }
  function frameEndWeek() {
    return weekMonday("2027-09-30");
  }
  function lastTwelveStart() {
    return weekMonday("2026-10-01");
  }
  function weeksFrom(start, end) {
    const weeks = [];
    let cursor = start;
    while (cursor && end && cursor <= end) {
      weeks.push(cursor);
      cursor = addDays(cursor, 7);
    }
    return weeks;
  }
  function trendChannels() {
    const channel = state.trendChannel || "all";
    if (channel === "facebook" || channel === "tiktok") return [channel];
    return ["facebook", "tiktok"];
  }
  function postsFor(brandId, channels) {
    return state.data.items.filter(function (item) {
      return item.kind === "post" && item.brand === brandId && item.date && channels.indexOf(item.channel) !== -1;
    });
  }
  function axisWeeks(posts, span) {
    const end = frameEndWeek();
    const dates = posts.map(function (item) { return item.date; }).filter(Boolean).sort();
    const earliest = dates.length ? weekMonday(dates[0]) : lastTwelveStart();
    const start = span === "recent" ? lastTwelveStart() : (earliest || lastTwelveStart());
    return weeksFrom(start && start <= end ? start : end, end);
  }
  function postSeries(brands, channels, weeks) {
    const series = {};
    const meta = {};
    const ranges = {};
    brands.forEach(function (brand) {
      const posts = postsFor(brand.id, channels);
      const dates = posts.map(function (item) { return item.date; }).filter(Boolean).sort();
      const min = dates[0] || "";
      const max = dates[dates.length - 1] || "";
      ranges[brand.id] = { min: min, max: max };
      const minWeek = min ? weekMonday(min) : "";
      const maxWeek = max ? weekMonday(max) : "";
      series[brand.id] = [];
      meta[brand.id] = [];
      weeks.forEach(function (week) {
        const rows = posts.filter(function (item) { return weekMonday(item.date) === week; });
        const inRange = !!(minWeek && maxWeek && week >= minWeek && week <= maxWeek);
        const sources = rows.map(function (item) {
          return { url: item.url, collected_at: item.collected_at, method: item.method, label: String(item.title || "").slice(0, 80) };
        }).filter(goodSource);
        if (!inRange) {
          series[brand.id].push(null);
          meta[brand.id].push({ week: week, count: null, inRange: false, sources: [] });
          return;
        }
        if (rows.length && sources.length !== rows.length) {
          series[brand.id].push(null);
          meta[brand.id].push({ week: week, count: null, inRange: true, sources: [] });
          return;
        }
        const bounds = [];
        if (!rows.length && dates.length) {
          const first = posts.find(function (item) { return item.date === min; });
          const last = posts.find(function (item) { return item.date === max; });
          [first, last].forEach(function (item) {
            if (!item) return;
            const source = { url: item.url, collected_at: item.collected_at, method: item.method + "; no dated post in this week inside the collected file", label: "measured zero inside the collected span" };
            if (goodSource(source)) bounds.push(source);
          });
        }
        if (!rows.length && !bounds.length) {
          series[brand.id].push(null);
          meta[brand.id].push({ week: week, count: null, inRange: true, sources: [] });
          return;
        }
        series[brand.id].push(rows.length);
        meta[brand.id].push({ week: week, count: rows.length, inRange: true, sources: rows.length ? sources : bounds });
      });
    });
    return { series: series, meta: meta, ranges: ranges };
  }
  function isQuarterMonth(ym) {
    const month = Number(String(ym).slice(5, 7));
    return month === 1 || month === 4 || month === 7 || month === 10;
  }
  function quarterWeekLabel(week) {
    for (let i = 0; i < 7; i += 1) {
      const day = addDays(week, i);
      const month = Number(day.slice(5, 7));
      const date = Number(day.slice(8, 10));
      if (date === 1 && day <= "2027-09-30" && (month === 1 || month === 4 || month === 7 || month === 10)) {
        return (MONTHS[state.lang][month - 1] || "") + " " + day.slice(2, 4);
      }
    }
    return "";
  }
  function shortMonth(ym) {
    const parts = String(ym).split("-");
    const name = MONTHS[state.lang][Number(parts[1]) - 1] || parts[1];
    return name + " " + String(parts[0]).slice(2);
  }
  function weekTick(iso) {
    const parts = String(iso).split("-");
    const name = MONTHS[state.lang][Number(parts[1]) - 1] || "";
    return Number(parts[2]) + " " + name + " " + parts[0];
  }
  function clearTrendCharts() {
    (state.trendCharts || []).forEach(function (chart) { chart.destroy(); });
    state.trendCharts = [];
  }
  function openSourcesAt(sources, x, y) {
    if (!sources || !sources.length || !sources.every(goodSource)) return;
    let probe = document.getElementById("src-probe");
    if (!probe) {
      probe = document.createElement("button");
      probe.id = "src-probe";
      probe.type = "button";
      probe.setAttribute("tabindex", "-1");
      probe.style.position = "fixed";
      probe.style.width = "1px";
      probe.style.height = "1px";
      probe.style.opacity = "0";
      probe.style.pointerEvents = "none";
      document.body.appendChild(probe);
    }
    probe.dataset.evidence = enc(sources);
    probe.style.left = Math.max(8, x) + "px";
    probe.style.top = Math.max(8, y) + "px";
    showPop(probe, true);
  }
  function brandLogo(brand) {
    const letter = esc(String(brand.name || "?").slice(0, 1));
    return '<img class="brand-logo" src="media/logos/' + esc(brand.id) + '.webp" alt="' + esc(brand.name) + '" width="28" height="28" data-fallback="' + letter + '" data-color="' + esc(brand.color || "#0A6B38") + '">';
  }
  function focusMonth() {
    const end = (((state.data.meta.windows || {}).current || {}).end) || "2026-11-30";
    return String(end).slice(0, 7);
  }
  function shiftMonth(ym, delta) {
    const parts = String(ym).split("-");
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1 + delta, 1));
    return date.toISOString().slice(0, 7);
  }
  function monthEnd(ym) {
    const parts = String(ym).split("-");
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]), 0));
    return date.toISOString().slice(0, 10);
  }
  function monthSequence(start, end) {
    const months = [];
    let cursor = start;
    while (cursor && cursor <= end) {
      months.push(cursor);
      cursor = shiftMonth(cursor, 1);
    }
    return months;
  }
  function filePosts(channel) {
    return state.data.items.filter(function (item) {
      return item.kind === "post" && item.date && item.channel === channel && String(item.id || "").indexOf("label:") !== 0;
    });
  }
  function accountsFor(brand, channel) {
    return (state.data.social_accounts || []).filter(function (row) {
      return row.brand === brand && row.channel === channel;
    });
  }
  function coverageRow(brand, channel) {
    return (state.data.coverage || []).find(function (row) {
      return row.brand === brand && row.channel === channel;
    }) || null;
  }
  function firstUrl(value) {
    const match = String(value || "").match(/https?:\/\/[^\s+]+/);
    return match ? match[0] : "";
  }
  function parseReach(text) {
    const source = String(text || "");
    const feedBack = source.match(/feed back to (\d{4}-\d{2}-\d{2})/);
    const onlyTo = source.match(/reaches back only to (\d{4}-\d{2}-\d{2})/);
    const reels = source.match(/reels(?: tab)? back to (\d{4}-\d{2}-\d{2})/);
    return { feed: (onlyTo && onlyTo[1]) || (feedBack && feedBack[1]) || "", reels: (reels && reels[1]) || "" };
  }
  function pageMonthStatus(account, ym) {
    const reach = parseReach(account.previous_coverage);
    const start = ym + "-01";
    const end = monthEnd(ym);
    if (reach.feed && reach.feed <= start) return "complete";
    if (reach.feed && reach.feed <= end) return "partial";
    if (reach.reels && reach.reels <= end) return "partial";
    return "nodata";
  }
  function combineStatus(list) {
    if (!list.length) return "nodata";
    if (list.indexOf("partial") !== -1) return "partial";
    if (list.every(function (status) { return status === "complete"; })) return "complete";
    if (list.indexOf("complete") !== -1) return "partial";
    return "nodata";
  }
  function facebookStatus(brand, ym) {
    return combineStatus(accountsFor(brand, "facebook").map(function (account) { return pageMonthStatus(account, ym); }));
  }
  function tiktokStatus(brand, ym) {
    const posts = filePosts("tiktok").filter(function (item) { return item.brand === brand; });
    const account = accountsFor(brand, "tiktok")[0];
    const dates = posts.map(function (item) { return item.date; }).sort();
    const oldest = dates.length ? dates[0].slice(0, 7) : "";
    const note = ((account && account.previous_coverage) || "") + " " + ((account && account.note) || "");
    if (ym > focusMonth()) return "nodata";
    if (!oldest) {
      if ((ym === "2026-10" || ym === focusMonth()) && String((account && account.previous_coverage) || "").toLowerCase().indexOf("complete") === 0) return "complete";
      return "nodata";
    }
    if (ym < oldest) {
      if (ym === "2026-10" && /no posts exist in oct/i.test(note)) return "complete";
      return "nodata";
    }
    if (ym === oldest && posts.length >= 40) return "partial";
    return "complete";
  }
  function xOfficialStatus(brand, ym) {
    const account = accountsFor(brand, "x")[0];
    if (!account || !firstUrl(account.counts_url || account.account_url) || /no official/i.test(account.note || "")) return "nodata";
    if (ym === "2026-10" || ym === focusMonth()) return "complete";
    return "nodata";
  }
  function publicStatus(channel, brand, ym) {
    if (channel === "x") {
      const row = coverageRow(brand, "x");
      if (!row || row.status !== "complete") return "nodata";
      if (ym === "2026-10" || ym === focusMonth()) return "complete";
      return "nodata";
    }
    const any = filePosts(channel).some(function (item) { return String(item.date).slice(0, 7) === ym; });
    if (!any) return "nodata";
    const row = coverageRow(brand, channel);
    if (row && row.status === "partial") return "partial";
    if (row && row.status === "complete") return "complete";
    return "nodata";
  }
  function ownStatus(channel, brand, ym) {
    if (channel === "facebook") return facebookStatus(brand, ym);
    if (channel === "tiktok") return tiktokStatus(brand, ym);
    if (channel === "x") return xOfficialStatus(brand, ym);
    return "nodata";
  }
  function monthPosts(channel, brand, ym, official) {
    return filePosts(channel).filter(function (item) {
      if (item.brand !== brand || String(item.date).slice(0, 7) !== ym) return false;
      if (channel !== "x") return true;
      const isOfficial = item.official === true;
      return official ? isOfficial : !isOfficial;
    });
  }
  function postSource(item) {
    const words = String(item.title || "").replace(/\s+/g, " ").trim().slice(0, 80);
    return {
      url: item.url,
      collected_at: item.collected_at,
      method: item.method,
      label: (item.date || "") + (words ? " · " + words : "")
    };
  }
  function accountSource(brand, channel, label) {
    const account = accountsFor(brand, channel)[0];
    const row = coverageRow(brand, channel);
    const accountUrl = account ? firstUrl(account.counts_url || account.account_url) : "";
    const accountDate = account ? (account.counts_collected || account.collected_at || "") : "";
    const accountMethod = account ? (account.counts_method || account.method || account.previous_coverage || "") : "";
    if (accountUrl && accountDate && accountMethod) {
      return { url: accountUrl, collected_at: accountDate, method: accountMethod, label: label };
    }
    if (row && String(row.evidence_url || "").indexOf("http") === 0 && row.collected_at && row.method) {
      return { url: row.evidence_url, collected_at: row.collected_at, method: row.method, label: label };
    }
    return null;
  }
  function sourcedPosts(posts, fallback) {
    const sources = posts.map(postSource).filter(goodSource);
    if (sources.length === posts.length && sources.length) return sources;
    if (!posts.length && fallback && goodSource(fallback)) return [fallback];
    return sources.length === posts.length ? sources : [];
  }
  var COMPARE = { ratioNum: 3, ratioDen: 2, gapOwn: 3, gapPublic: 10, shadeMid: 3, shadeHigh: 6 };
  function gapFloor(table) {
    return table === "public" ? COMPARE.gapPublic : COMPARE.gapOwn;
  }
  function meetsRatio(bigger, smaller) {
    if (smaller === 0) return bigger > 0;
    return bigger * COMPARE.ratioDen >= smaller * COMPARE.ratioNum;
  }
  function shadeFor(bigger, smaller) {
    if (smaller === 0) return 3;
    var ratio = bigger / smaller;
    if (ratio >= COMPARE.shadeHigh) return 3;
    if (ratio >= COMPARE.shadeMid) return 2;
    return 1;
  }
  function formatRatio(bigger, smaller) {
    if (!smaller) return "";
    var tenths = Math.round(bigger * 10 / smaller);
    return Math.floor(tenths / 10) + "." + (tenths % 10);
  }
  function compareToUs(table, channel, brand, ym, cell) {
    if (brand === "malee") return { band: "self" };
    var malee = buildCell(table, channel, "malee", ym);
    if (!cell || cell.status !== "complete" || malee.status !== "complete") {
      return { band: "none", maleeStatus: malee.status, maleeCount: malee.count, maleeSources: malee.sources || [] };
    }
    var floor = gapFloor(table);
    var us = malee.count;
    var them = cell.count;
    if (them - us >= floor && meetsRatio(them, us)) {
      return { band: "them", shade: shadeFor(them, us), ratio: formatRatio(them, us), maleeCount: us, maleeSources: malee.sources || [] };
    }
    if (us - them >= floor && meetsRatio(us, them)) {
      return { band: "us", shade: shadeFor(us, them), ratio: formatRatio(us, them), maleeCount: us, maleeSources: malee.sources || [] };
    }
    return { band: "level", maleeCount: us, maleeSources: malee.sources || [] };
  }
  function buildCell(table, channel, brand, ym) {
    const status = table === "own" ? ownStatus(channel, brand, ym) : publicStatus(channel, brand, ym);
    const official = table === "own";
    if (status === "nodata") {
      return { status: "nodata", count: null, delta: null, sources: [], deltaSources: [] };
    }
    const posts = monthPosts(channel, brand, ym, official);
    const fallback = accountSource(brand, channel, "0 in " + ym + "; the saved collection for this month is " + status);
    const sources = sourcedPosts(posts, fallback);
    if (posts.length && sources.length !== posts.length) {
      return { status: "nodata", count: null, delta: null, sources: [], deltaSources: [] };
    }
    if (!posts.length && !sources.length) {
      return { status: "nodata", count: null, delta: null, sources: [], deltaSources: [] };
    }
    const prevYm = shiftMonth(ym, -1);
    const prevStatus = table === "own" ? ownStatus(channel, brand, prevYm) : publicStatus(channel, brand, prevYm);
    let delta = null;
    let deltaSources = [];
    if (status === "complete" && prevStatus === "complete") {
      const prevPosts = monthPosts(channel, brand, prevYm, official);
      const prevFallback = accountSource(brand, channel, "0 in " + prevYm + "; the saved collection for this month is complete");
      const prevSources = sourcedPosts(prevPosts, prevFallback);
      if (prevPosts.length === prevSources.length || (!prevPosts.length && prevSources.length)) {
        delta = posts.length - prevPosts.length;
        deltaSources = prevSources;
      }
    }
    return { status: status, count: posts.length, delta: delta, sources: sources, deltaSources: deltaSources };
  }
  function channelMonths(table, channel) {
    const end = focusMonth();
    if (state.monthSpan !== "all") return monthSequence(shiftMonth(end, -5), end);
    let first = "";
    let cursor = "2024-01";
    while (cursor <= end) {
      const found = state.data.brands.some(function (brand) {
        const status = table === "own" ? ownStatus(channel, brand.id, cursor) : publicStatus(channel, brand.id, cursor);
        return status !== "nodata";
      });
      if (found && !first) first = cursor;
      cursor = shiftMonth(cursor, 1);
    }
    if (!first) return monthSequence(shiftMonth(end, -5), end);
    return monthSequence(first, end);
  }
  function monthMoves() {
    const current = focusMonth();
    const moves = [];
    state.data.brands.forEach(function (brand) {
      if (brand.id === "malee") return;
      [["own", "facebook"], ["own", "tiktok"], ["own", "x"], ["public", "x"], ["public", "pantip"], ["public", "news"]].forEach(function (pair) {
        const cell = buildCell(pair[0], pair[1], brand.id, current);
        const cmp = compareToUs(pair[0], pair[1], brand.id, current, cell);
        if (cmp.band !== "them" && cmp.band !== "us") return;
        const gap = Math.abs(cell.count - cmp.maleeCount);
        moves.push({
          kind: cmp.band === "them" ? "under" : "ahead",
          table: pair[0],
          channel: pair[1],
          brand: brand.id,
          current: cell.count,
          malee: cmp.maleeCount,
          gap: gap,
          ratio: cmp.ratio,
          shade: cmp.shade,
          rose: cell.delta != null && cell.delta > 0,
          sources: (cell.sources || []).filter(goodSource),
          maleeSources: (cmp.maleeSources || []).filter(goodSource)
        });
      });
    });
    moves.sort(function (a, b) {
      return b.gap - a.gap || a.brand.localeCompare(b.brand) || a.channel.localeCompare(b.channel);
    });
    return moves;
  }
  function latestComparable(table, channel) {
    let cursor = focusMonth();
    let guard = 0;
    while (cursor >= "2024-01" && guard < 36) {
      if (ownOrPublicStatus(table, channel, "malee", cursor) === "complete") return cursor;
      cursor = shiftMonth(cursor, -1);
      guard += 1;
    }
    return "";
  }
  function ownOrPublicStatus(table, channel, brand, ym) {
    return table === "own" ? ownStatus(channel, brand, ym) : publicStatus(channel, brand, ym);
  }
  function numButton(display, sources, className) {
    const good = (sources || []).filter(goodSource);
    if (!good.length) return esc(display);
    return '<button type="button" class="ev metric ' + className + '" data-evidence="' + enc(good) + '">' + esc(display) + "</button>";
  }
  function whenMonth(ym) {
    return '<time class="when" datetime="' + ym + '-01">' + esc(shortMonth(ym)) + "</time>";
  }
  var PLATFORM_ICONS = {
    facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
    tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
    x: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
    instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
    pantip: "M20 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3v4l5-4h8a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z",
    news: "M5 3h11a2 2 0 0 1 2 2v14H6a2 2 0 0 0-2 2V5a2 2 0 0 1 2-2zm3 4h7v1.6H8V7zm0 3.2h7v1.6H8v-1.6zM8 14h5v1.6H8V14z"
  };
  function platformIcon(id, label) {
    const path = PLATFORM_ICONS[id];
    if (!path) return "";
    const name = esc(label || id);
    return '<svg class="plat-icon" viewBox="0 0 24 24" role="img" aria-label="' + name + '" focusable="false"><path fill="currentColor" d="' + path + '"/></svg>';
  }
  function channelLabel(table, channel) {
    if (channel === "x") return table === "own" ? t("x_official") : t("x_public");
    return channelName(channel);
  }
  function alertHtml(move) {
    const brand = state.data.brands.find(function (row) { return row.id === move.brand; });
    const channel = channelLabel(move.table, move.channel);
    const month = whenMonth(focusMonth());
    const theirs = numButton(String(move.current), move.sources, "");
    const ours = numButton(String(move.malee), move.maleeSources, "");
    const ratioSources = move.sources.concat(move.maleeSources).filter(goodSource);
    const ratio = move.ratio ? numButton("×" + move.ratio, ratioSources, "") : "";
    let sentence = "";
    if (move.kind === "under" && move.table === "public") {
      sentence = state.lang === "th"
        ? esc(brand.name) + " มีการพูดถึง " + theirs + " บน " + esc(channel) + " เทียบกับเรา " + ours + " ใน " + month + (ratio ? " (" + ratio + ")" : "") + ": " + esc(t("alert_under_public"))
        : esc(brand.name) + " got " + theirs + " " + esc(channel) + " mentions vs our " + ours + " in " + month + (ratio ? " (" + ratio + ")" : "") + ": " + esc(t("alert_under_public"));
    } else if (move.kind === "under") {
      sentence = state.lang === "th"
        ? esc(brand.name) + " โพสต์ " + theirs + " บน " + esc(channel) + " ใน " + month + " เทียบกับเรา " + ours + (ratio ? " (" + ratio + ")" : "") + ": " + esc(t("alert_under_own"))
        : esc(brand.name) + " posted " + theirs + " on " + esc(channel) + " in " + month + " vs our " + ours + (ratio ? " (" + ratio + ")" : "") + ": " + esc(t("alert_under_own"));
    } else {
      sentence = state.lang === "th"
        ? "เราโพสต์ " + ours + " บน " + esc(channel) + " ใน " + month + " เทียบกับ " + esc(brand.name) + " " + theirs + (ratio ? " (" + ratio + ")" : "") + ": " + esc(t("alert_ahead"))
        : "We posted " + ours + " on " + esc(channel) + " in " + month + " vs " + esc(brand.name) + " " + theirs + (ratio ? " (" + ratio + ")" : "") + ": " + esc(t("alert_ahead"));
    }
    return '<li class="alert-line" data-alert data-kind="' + move.kind + '" data-table="' + move.table + '" data-brand="' + esc(move.brand) + '" data-channel="' + esc(move.channel) + '" data-month="' + focusMonth() + '" data-current="' + move.current + '" data-malee="' + move.malee + '" data-gap="' + move.gap + '" data-ratio="' + esc(move.ratio || "") + '">' +
      brandLogo(brand) + platformIcon(move.channel, channel) + "<p>" + sentence + "</p></li>";
  }
  function alertGroup(title, moves) {
    if (!moves.length) return "<h3>" + esc(title) + "</h3><p>" + esc(t("month_none")) + "</p>";
    const shown = state.alertAll ? moves : moves.slice(0, 5);
    const hidden = state.alertAll ? [] : moves.slice(5);
    let html = "<h3>" + esc(title) + "</h3><ul>" + shown.map(alertHtml).join("") + hidden.map(function (move) {
      return alertHtml(move).replace('class="alert-line"', 'class="alert-line" hidden');
    }).join("") + "</ul>";
    if (moves.length > 5) {
      html += '<button type="button" class="chip" data-alert-more="1">' + esc(state.alertAll ? t("month_show_less") : t("month_show_all")) + "</button>";
    }
    return html;
  }
  function countPhrase(count, sources, label) {
    if (!count) return esc(t("summary_zero")) + " " + esc(label);
    return numButton(String(count), sources, "") + " " + esc(label);
  }
  function monthSummary() {
    const specs = [
      ["own", "facebook", channelName("facebook")],
      ["own", "tiktok", channelName("tiktok")],
      ["own", "x", t("x_official")],
      ["own", "instagram", channelName("instagram")],
      ["public", "x", t("x_public")],
      ["public", "pantip", channelName("pantip")],
      ["public", "news", channelName("news")]
    ];
    const parts = specs.filter(function (spec) { return monthChannelOn(spec[0], spec[1]); }).map(function (spec) {
      const month = latestComparable(spec[0], spec[1]);
      if (!month) return "<span>" + esc(spec[2]) + ": " + esc(t("summary_none")) + "</span>";
      let ahead = 0;
      let behind = 0;
      let aheadSources = [];
      let behindSources = [];
      state.data.brands.forEach(function (brand) {
        if (brand.id === "malee") return;
        const cell = buildCell(spec[0], spec[1], brand.id, month);
        const cmp = compareToUs(spec[0], spec[1], brand.id, month, cell);
        if (cmp.band === "them") {
          ahead += 1;
          aheadSources = aheadSources.concat(cell.sources || []);
        } else if (cmp.band === "us") {
          behind += 1;
          behindSources = behindSources.concat(cell.sources || []);
        }
      });
      return "<span>" + esc(spec[2]) + " " + whenMonth(month) + ": " + countPhrase(ahead, aheadSources, t("summary_ahead")) + ", " + countPhrase(behind, behindSources, t("summary_behind")) + "</span>";
    });
    return '<p class="month-summary">' + parts.join("") + "</p>";
  }
  function monthTable(table, channels) {
    const groups = channels.map(function (channel) {
      return { id: channel.id, label: channel.label, months: channelMonths(table, channel.id) };
    });
    let html = '<div class="month-scroll"><table class="month-table" data-month-table="' + table + '"><thead><tr><th class="brand"></th>';
    groups.forEach(function (group) {
      html += '<th class="group-head" data-group="' + esc(group.id) + '" colspan="' + group.months.length + '">' + platformIcon(group.id, group.label) + esc(group.label) + "</th>";
    });
    html += '</tr><tr><th class="brand"></th>';
    groups.forEach(function (group) {
      group.months.forEach(function (ym) { html += '<th data-col-month="' + ym + '">' + whenMonth(ym) + "</th>"; });
    });
    html += "</tr></thead><tbody>";
    state.data.brands.forEach(function (brand) {
      html += '<tr><th class="brand"><span class="brand-id">' + brandLogo(brand) + "<span>" + esc(brand.name) + (brand.us ? ' <span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</span></span></th>";
      groups.forEach(function (group) {
        const cells = group.months.map(function (ym) { return buildCell(table, group.id, brand.id, ym); });
        cells.forEach(function (cell, index) {
          const ym = group.months[index];
          const cmp = compareToUs(table, group.id, brand.id, ym, cell);
          const bandClass = cmp.band === "them" || cmp.band === "us" ? "vs-" + cmp.band + "-" + cmp.shade : (cmp.band === "level" ? "vs-level" : "");
          const attrs = ' data-month-cell data-table="' + table + '" data-brand="' + esc(brand.id) + '" data-channel="' + esc(group.id) + '" data-month="' + ym + '" data-status="' + cell.status + '" data-count="' + (cell.count == null ? "" : cell.count) + '" data-delta="' + (cell.delta == null ? "" : cell.delta) + '" data-band="' + cmp.band + '" data-shade="' + (cmp.shade || "") + '" data-ratio="' + esc(cmp.ratio || "") + '" data-malee="' + (cmp.maleeCount == null ? "" : cmp.maleeCount) + '"';
          if (cell.status === "nodata") {
            html += '<td class="' + bandClass + '"' + attrs + '><span class="month-empty">' + esc(t("no_data")) + "</span></td>";
            return;
          }
          const shown = (cell.status === "partial" ? "≥" : "") + String(cell.count);
          let delta = "";
          if (cell.delta != null) {
            const cls = cell.delta > 0 ? "up" : (cell.delta < 0 ? "down" : "");
            const arrow = cell.delta > 0 ? "▲ +" : (cell.delta < 0 ? "▼ −" : "");
            delta = numButton(arrow + Math.abs(cell.delta), cell.deltaSources, "month-delta " + cls);
          }
          const partial = cell.status === "partial" ? '<span class="month-partial">' + esc(t("month_partial")) + "</span>" : "";
          let versus = "";
          if ((cmp.band === "them" || cmp.band === "us") && cmp.ratio) {
            versus = numButton((cmp.band === "them" ? "▲ ×" : "▼ ×") + cmp.ratio + " " + t("vs_us"), (cell.sources || []).concat(cmp.maleeSources || []), "month-vs");
          } else if (cmp.band === "them" && cmp.maleeCount === 0) {
            versus = numButton("▲ " + t("malee_zero"), cmp.maleeSources, "month-vs");
          } else if (cmp.band === "us" && cell.count === 0) {
            versus = numButton("▼ " + t("they_zero"), cell.sources, "month-vs");
          } else if (cmp.maleeStatus === "nodata") {
            versus = '<span class="month-note">' + esc(t("no_compare")) + "</span>";
          }
          html += '<td class="' + bandClass + '"' + attrs + ">" + numButton(shown, cell.sources, "month-n") + delta + versus + partial + "</td>";
        });
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    return html;
  }
  function monthChannelOn(table, channel) {
    const id = state.monthChannel || "all";
    if (id === "all") return true;
    const selected = {
      facebook: ["own", "facebook"],
      tiktok: ["own", "tiktok"],
      "x-own": ["own", "x"],
      instagram: ["own", "instagram"],
      "x-public": ["public", "x"],
      pantip: ["public", "pantip"],
      news: ["public", "news"]
    }[id];
    return !!selected && selected[0] === table && selected[1] === channel;
  }
  function monthFilterChips() {
    const filters = [
      ["all", t("all"), ""],
      ["facebook", channelName("facebook"), "facebook"],
      ["tiktok", channelName("tiktok"), "tiktok"],
      ["x-own", t("filter_x_own"), "x"],
      ["instagram", channelName("instagram"), "instagram"],
      ["x-public", t("x_public"), "x"],
      ["pantip", channelName("pantip"), "pantip"],
      ["news", channelName("news"), "news"]
    ];
    return '<div class="chips month-filters" role="group" aria-label="' + esc(t("month_filter")) + '">' + filters.map(function (filter) {
      const on = (state.monthChannel || "all") === filter[0];
      return '<button type="button" class="chip' + (on ? " on" : "") + '" data-month-channel="' + filter[0] + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        (filter[2] ? platformIcon(filter[2], filter[1]) : "") + esc(filter[1]) + "</button>";
    }).join("") + "</div>";
  }
  function monthSection() {
    const moves = monthMoves().filter(function (move) { return monthChannelOn(move.table, move.channel); });
    const sixOn = state.monthSpan === "all" ? "" : " on";
    const allOn = state.monthSpan === "all" ? " on" : "";
    const six = state.lang === "th"
      ? '<span class="formula">6</span> ' + esc(t("month_six_rest"))
      : esc(t("month_six_pre")) + ' <span class="formula">6</span> ' + esc(t("month_six_rest"));
    const alerts = alertGroup(t("under_title"), moves.filter(function (move) { return move.kind === "under"; })) +
      alertGroup(t("ahead_title"), moves.filter(function (move) { return move.kind === "ahead"; }));
    const ownChannels = [
      { id: "facebook", label: channelName("facebook") },
      { id: "tiktok", label: channelName("tiktok") },
      { id: "x", label: t("x_official") },
      { id: "instagram", label: channelName("instagram") }
    ].filter(function (channel) { return monthChannelOn("own", channel.id); });
    const publicChannels = [
      { id: "x", label: t("x_public") },
      { id: "pantip", label: channelName("pantip") },
      { id: "news", label: channelName("news") }
    ].filter(function (channel) { return monthChannelOn("public", channel.id); });
    const selected = state.monthChannel || "all";
    const selectedPair = selected === "facebook" ? ["own", "facebook"] : selected === "tiktok" ? ["own", "tiktok"] : selected === "x-own" ? ["own", "x"] : selected === "instagram" ? ["own", "instagram"] : selected === "x-public" ? ["public", "x"] : selected === "pantip" ? ["public", "pantip"] : selected === "news" ? ["public", "news"] : null;
    const emptyNote = selectedPair && !latestComparable(selectedPair[0], selectedPair[1])
      ? '<p class="hint" id="channel-nodata">' + esc(t("channel_nodata")) + "</p>" : "";
    return '<section id="month-board"><h2>' + esc(t("month_title")) + "</h2>" +
      monthFilterChips() +
      monthSummary() +
      alerts +
      '<p class="formula">' + esc(t("month_rule")) + "</p>" +
      '<div class="chips"><button type="button" class="chip' + sixOn + '" data-month-span="six" aria-pressed="' + (sixOn ? "true" : "false") + '">' + six + '</button>' +
      '<button type="button" class="chip' + allOn + '" data-month-span="all" aria-pressed="' + (allOn ? "true" : "false") + '">' + esc(t("month_all")) + "</button></div>" +
      emptyNote +
      (ownChannels.length ? "<h3>" + esc(t("month_own")) + "</h3>" + monthTable("own", ownChannels) : "") +
      (publicChannels.length ? "<h3>" + esc(t("month_public")) + "</h3>" + '<p class="hint">' + esc(t("trend_x_note")) + "</p>" + monthTable("public", publicChannels) : "") +
      '<p class="month-legend"><span><i class="swatch them"></i>' + esc(t("legend_them")) + "</span>" +
      '<span><i class="swatch us"></i>' + esc(t("legend_us")) + "</span>" +
      '<span><i class="swatch level"></i>' + esc(t("legend_level")) + "</span>" +
      '<span><i class="swatch hatch"></i>' + esc(t("legend_hatch")) + "</span>" +
      "<span>" + esc(t("legend_partial")) + "</span></p></section>";
  }
  function spanLabel(span) {
    if (span === "all") return esc(t("window_all"));
    const months = '<span class="formula">12</span> ' + esc(t("trend_span_months"));
    if (state.lang === "th") return months;
    return esc(t("trend_span_last")) + " " + months;
  }
  function ownNote() {
    const channels = trendChannels();
    if (channels.length === 1 && channels[0] === "facebook") return t("trend_own_fb");
    if (channels.length === 1 && channels[0] === "tiktok") return t("trend_own_tt");
    return t("trend_own_note");
  }
  function renderTrends() {
    const root = document.getElementById("trends");
    if (!root) return;
    clearTrendCharts();
    const channel = trendChannels().length === 1 ? trendChannels()[0] : "all";
    const chips = [["all", t("all")], ["facebook", channelName("facebook")], ["tiktok", channelName("tiktok")]].map(function (pair) {
      const on = channel === pair[0] ? " on" : "";
      return '<button type="button" class="chip' + on + '" data-trend-channel="' + esc(pair[0]) + '">' + esc(pair[1]) + "</button>";
    }).join("");
    const span = state.trendSpan === "recent" ? "recent" : "all";
    const spanChips = [["recent", spanLabel("recent")], ["all", spanLabel("all")]].map(function (pair) {
      const on = span === pair[0] ? " on" : "";
      return '<button type="button" class="chip' + on + '" data-trend-span="' + pair[0] + '">' + pair[1] + "</button>";
    }).join("");
    root.innerHTML = "<h2>" + esc(t("trend_title")) + "</h2>" +
      '<p class="formula">' + esc(t("trend_layout")) + "</p>" +
      '<article class="card trend-card"><h3>' + esc(t("trend_sentiment")) + "</h3>" +
      '<p class="formula">' + esc(t("trend_note")) + "</p>" +
      '<div class="cv"><canvas id="trend-sentiment"></canvas></div></article>' +
      '<article class="card trend-card"><h3>' + esc(t("trend_posts")) + "</h3>" +
      '<p class="hint">' + esc(ownNote()) + "</p>" +
      '<div class="chips">' + chips + "</div>" +
      '<div class="chips">' + spanChips + "</div>" +
      '<div class="cv"><canvas id="trend-posts"></canvas></div>' +
      '<div id="trend-range"></div>' +
      '<button type="button" class="chip" data-trend-numbers="1">' + esc(state.trendNumbers ? t("hide_numbers") : t("show_numbers")) + "</button>" +
      '<div id="trend-numbers"' + (state.trendNumbers ? "" : " hidden") + "></div></article>" +
      monthSection();
  }
  function shadeEmptyPlugin(drawMarker) {
    return {
      id: "shadeEmpty",
      beforeDatasetsDraw: function (chart) {
        const area = chart.chartArea;
        const scale = chart.scales.x;
        if (!area || !scale) return;
        const labels = chart.data.labels || [];
        const ctx = chart.ctx;
        labels.forEach(function (_label, index) {
          const empty = chart.data.datasets.every(function (dataset) {
            const point = dataset.meta && dataset.meta[index];
            if (point && point.count != null) return false;
            return dataset.data[index] == null;
          });
          if (!empty) return;
          const x = scale.getPixelForTick(index);
          const next = index + 1 < labels.length ? scale.getPixelForTick(index + 1) : x + (x - scale.getPixelForTick(Math.max(0, index - 1)));
          const prev = index > 0 ? scale.getPixelForTick(index - 1) : x - (next - x);
          const left = (prev + x) / 2;
          const right = (x + next) / 2;
          const width = Math.max(1, right - left);
          ctx.save();
          ctx.fillStyle = "rgba(27, 36, 30, 0.045)";
          ctx.fillRect(left, area.top, width, area.bottom - area.top);
          if (drawMarker && width >= 10) {
            ctx.beginPath();
            ctx.setLineDash([2, 3]);
            ctx.strokeStyle = "rgba(91, 103, 95, 0.7)";
            ctx.lineWidth = 1.5;
            ctx.arc(x, (area.top + area.bottom) / 2, 4, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        });
      }
    };
  }
  function drawTrendCharts() {
    clearTrendCharts();
    if (typeof Chart === "undefined") return;
    const sentimentCanvas = document.getElementById("trend-sentiment");
    const postsCanvas = document.getElementById("trend-posts");
    if (!sentimentCanvas || !postsCanvas) return;
    const mode = activeMode();
    const modeKey = mode === "without" ? "without_presenter" : "with_presenter";
    const months = trendMonths();
    const brands = selectedBrands();
    const sentimentSeries = {};
    const sentimentMeta = {};
    brands.forEach(function (brand) {
      sentimentSeries[brand.id] = [];
      sentimentMeta[brand.id] = [];
      months.forEach(function (month) {
        const windowName = windowForMonth(month);
        const rows = windowName ? windowRows(mode, windowName).filter(function (item) { return item.brand === brand.id; }) : [];
        const health = healthOf(rows);
        if (!health.n || health.score == null) {
          sentimentSeries[brand.id].push(null);
          sentimentMeta[brand.id].push({ month: month, score: null, n: 0, low: false, sources: [] });
          return;
        }
        const sources = scoreSources(health.rows);
        sentimentSeries[brand.id].push(sources.length === health.n ? health.score : null);
        sentimentMeta[brand.id].push({
          month: month,
          score: sources.length === health.n ? health.score : null,
          n: health.n,
          low: health.n < LOW_N,
          sources: sources
        });
      });
    });
    const sentimentChart = new Chart(sentimentCanvas, {
      type: "line",
      plugins: [shadeEmptyPlugin(true)],
      data: {
        labels: months.map(monthLabel),
        datasets: brands.map(function (brand) {
          const color = brand.color || "#0c7a43";
          return {
            label: brand.name,
            data: sentimentSeries[brand.id],
            meta: sentimentMeta[brand.id],
            borderColor: color,
            backgroundColor: color,
            borderWidth: brand.us ? 3 : 1.5,
            spanGaps: false,
            tension: 0,
            pointRadius: function (ctx) {
              const point = sentimentMeta[brand.id][ctx.dataIndex];
              return point && point.score != null ? (point.low ? 6 : 4) : 0;
            },
            pointHoverRadius: 7,
            pointBackgroundColor: function (ctx) {
              const point = sentimentMeta[brand.id][ctx.dataIndex];
              if (!point || point.score == null) return "transparent";
              return point.low ? "#fff" : color;
            },
            pointBorderColor: color,
            pointBorderWidth: 2
          };
        })
      },
      options: trendOptions(function (ctx) {
        const point = ctx.dataset.meta[ctx.dataIndex];
        if (!point || point.score == null) return t("no_data_yet");
        return ctx.dataset.label + ": " + point.score + (point.low ? " (" + t("indicative") + ")" : "") + " · n " + point.n;
      }, function (event, elements, chart) {
        if (!elements.length) return;
        const el = elements[0];
        const point = chart.data.datasets[el.datasetIndex].meta[el.index];
        const native = event.native || event;
        if (point && point.sources && point.sources.length) openSourcesAt(point.sources, native.clientX, native.clientY);
      }, false, months, "month")
    });
    const channels = trendChannels();
    const span = state.trendSpan === "recent" ? "recent" : "all";
    const ownPostsAll = [];
    brands.forEach(function (brand) { postsFor(brand.id, channels).forEach(function (item) { ownPostsAll.push(item); }); });
    const ownWeeks = axisWeeks(ownPostsAll, span);
    const owned = postSeries(brands, channels, ownWeeks);
    const postsChart = mountBars(postsCanvas, ownWeeks, brands, owned.series, owned.meta);
    state.trendCharts = [sentimentChart, postsChart];
    fillTrendCaption(document.getElementById("trend-range"), ownWeeks, channels, brands);
    renderWeekNumbers(ownWeeks, brands, owned.series, owned.meta);
    const history = state.data.history || {};
    window.__trendAudit = {
      mode: modeKey,
      months: months,
      sentiment: sentimentSeries,
      sentimentMeta: sentimentMeta,
      ownWeeks: ownWeeks,
      ownPosts: owned.series,
      ownMeta: owned.meta,
      ownRanges: owned.ranges,
      ownChannels: channels,
      channel: channels.length === 1 ? channels[0] : "all",
      span: span,
      historyMonths: ((history.snapshots) || []).map(function (row) { return row.month; })
    };
  }
  function fillTrendCaption(root, weeks, channels, brands) {
    if (!root || !weeks.length) return;
    const lines = ['<p class="hint">' + esc(t("trend_axis")) + " " + when(weeks[0]) + " – " + when(weeks[weeks.length - 1]) + ".</p>"];
    channels.forEach(function (channel) {
      const posts = [];
      brands.forEach(function (brand) { postsFor(brand.id, [channel]).forEach(function (item) { posts.push(item); }); });
      const drawn = posts.filter(function (item) {
        const week = weekMonday(item.date);
        return week && week >= weeks[0] && week <= weeks[weeks.length - 1];
      }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      const name = channel === "x" ? "X" : channelName(channel);
      if (!drawn.length) {
        lines.push('<p class="hint">' + esc(name) + ": " + esc(t("no_data_yet")) + "</p>");
        return;
      }
      const ends = [drawn[0], drawn[drawn.length - 1]].map(function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: item.date };
      }).filter(goodSource);
      lines.push('<p class="hint">' + esc(name) + ": " + when(drawn[0].date) + " – " + when(drawn[drawn.length - 1].date) +
        (ends.length ? ' <button type="button" class="src-link ev" data-evidence="' + enc(ends) + '">' + esc(t("sources_link")) + "</button>" : "") +
        "</p>");
    });
    root.innerHTML = lines.join("");
  }
  function mountBars(canvas, weeks, brands, series, meta) {
    return new Chart(canvas, {
      type: "bar",
      plugins: [shadeEmptyPlugin(false)],
      data: {
        labels: weeks,
        datasets: brands.map(function (brand) {
          const color = brand.color || "#0c7a43";
          return {
            label: brand.name,
            data: series[brand.id].map(function (value) { return value ? value : null; }),
            meta: meta[brand.id],
            backgroundColor: color,
            borderWidth: 0,
            maxBarThickness: 28,
            barPercentage: 1,
            categoryPercentage: 0.98
          };
        }).concat(brands.map(function (brand) {
          return {
            type: "line",
            label: brand.name,
            data: series[brand.id].map(function (value) { return value === 0 ? 0 : null; }),
            meta: meta[brand.id],
            showLine: false,
            pointRadius: 0,
            pointHoverRadius: 0,
            pointHitRadius: 6,
            borderWidth: 0,
            pointBorderWidth: 0
          };
        }))
      },
      options: (function () {
        const options = trendOptions(function (ctx) {
          const point = ctx.dataset.meta[ctx.dataIndex];
          if (!point || point.count == null) return ctx.dataset.label + ": " + t("no_data_yet");
          if (point.count === 0) return ctx.dataset.label + ": " + t("trend_zero");
          return ctx.dataset.label + ": " + point.count;
        }, function (event, elements, chart) {
          if (!elements.length) return;
          const el = elements[0];
          const point = chart.data.datasets[el.datasetIndex].meta[el.index];
          const native = event.native || event;
          if (point && point.sources && point.sources.length) openSourcesAt(point.sources, native.clientX, native.clientY);
        }, false, weeks, "week");
        options.plugins.tooltip.callbacks.title = function (items) {
          if (!items.length) return "";
          return weekTick(weeks[items[0].dataIndex]);
        };
        options.interaction = { mode: "index", intersect: false };
        options.plugins.tooltip.filter = function (item) {
          const dataset = item.chart.data.datasets[item.datasetIndex];
          const point = dataset.meta[item.dataIndex];
          if (!point) return false;
          if (dataset.showLine === false) return point.count === 0;
          return point.count > 0;
        };
        return options;
      })()
    });
  }
  function phoneTickIndexes(labels, kind) {
    const marks = [];
    (labels || []).forEach(function (raw, index) {
      if (kind === "month") {
        if (isQuarterMonth(raw) || index === labels.length - 1) marks.push(index);
      } else if (quarterWeekLabel(raw)) marks.push(index);
    });
    const max = 5;
    if (marks.length <= max) return marks;
    const picked = [];
    for (let i = 0; i < max; i += 1) picked.push(marks[Math.round(i * (marks.length - 1) / (max - 1))]);
    return picked.filter(function (index, at, all) { return all.indexOf(index) === at; });
  }
  function trendOptions(labelFor, onClick, stacked, labels, kind) {
    const phone = window.matchMedia("(max-width: 900px)").matches;
    const shown = phone ? phoneTickIndexes(labels, kind) : null;
    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      spanGaps: false,
      interaction: { mode: "nearest", intersect: false },
      onClick: onClick,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            filter: function (item, data) { return data.datasets[item.datasetIndex].showLine !== false; }
          }
        },
        tooltip: {
          callbacks: {
            label: labelFor
          }
        }
      },
      scales: {
        x: {
          stacked: !!stacked,
          ticks: {
            maxRotation: 0,
            autoSkip: !phone,
            maxTicksLimit: phone ? undefined : 8,
            font: { size: phone ? 11 : 12 },
            callback: function (value, index) {
              const raw = (labels || [])[index];
              if (!raw) return "";
              if (!phone) return kind === "month" ? monthLabel(raw) : weekTick(raw);
              if (shown.indexOf(index) === -1) return "";
              if (kind === "month") return shortMonth(raw);
              return quarterWeekLabel(raw) || shortMonth(String(raw).slice(0, 7));
            }
          }
        },
        y: { beginAtZero: true, ticks: { precision: 0 } }
      }
    };
  }
  function drawSentimentCharts() {
    const host = document.getElementById("sent-charts");
    if (!host || typeof Chart === "undefined") return;
    clearCharts();
    const mode = activeMode();
    const current = windowRows(mode, "current");
    const previous = windowRows(mode, "previous");
    const brands = selectedBrands();
    function card(title) {
      const el = document.createElement("div");
      el.className = "card";
      el.innerHTML = "<h3>" + esc(title) + "</h3><div class=\"cv\"><canvas></canvas></div>";
      host.appendChild(el);
      return el.querySelector("canvas");
    }
    const colours = brands.map(function (brand) { return brand.color || "#0c7a43"; });
    state.charts.push(new Chart(card(t("chart_sov")), {
      type: "bar",
      data: { labels: brands.map(function (b) { return b.name; }), datasets: [{ data: brands.map(function (b) { return current.filter(function (item) { return item.brand === b.id; }).length; }), backgroundColor: colours }] },
      options: chartOpts(false)
    }));
    state.charts.push(new Chart(card(t("chart_sent")), {
      type: "bar",
      data: {
        labels: brands.map(function (b) { return b.name; }),
        datasets: ["positive", "neutral", "mixed", "negative"].map(function (name, index) {
          const palette = ["#14a05a", "#9aa4ad", "#c4b48a", "#d64545"];
          return { label: sentimentName(name), backgroundColor: palette[index], data: brands.map(function (b) { return current.filter(function (item) { return item.brand === b.id && item.label.sentiment === name; }).length; }) };
        })
      },
      options: chartOpts(true)
    }));
    const platforms = ["x", "facebook", "pantip", "news", "tiktok"];
    state.charts.push(new Chart(card(t("chart_plat")), {
      type: "bar",
      data: { labels: platforms.map(channelName), datasets: [{ data: platforms.map(function (id) { return current.filter(function (item) { return item.channel === id; }).length; }), backgroundColor: "#1f6f8b" }] },
      options: chartOpts(false)
    }));
    const weeks = [];
    current.concat(previous).forEach(function (item) { if (item.week && weeks.indexOf(item.week) === -1) weeks.push(item.week); });
    weeks.sort();
    state.charts.push(new Chart(card(t("chart_time")), {
      type: "line",
      data: {
        labels: weeks.map(function (week) { return fmtDate(week); }),
        datasets: [
          { label: t("window_current"), borderColor: "#0c7a43", backgroundColor: "#0c7a43", data: weeks.map(function (week) { return current.filter(function (item) { return item.week === week; }).length; }) },
          { label: t("window_previous"), borderColor: "#b86a12", backgroundColor: "#b86a12", data: weeks.map(function (week) { return previous.filter(function (item) { return item.week === week; }).length; }) }
        ]
      },
      options: chartOpts(true)
    }));
    const topicIds = [];
    const negNow = current.filter(function (item) { return item.label.sentiment === "negative" || item.label.sentiment === "mixed"; });
    negNow.forEach(function (item) { (item.label.topics || []).forEach(function (tag) { if (topicIds.indexOf(tag) === -1) topicIds.push(tag); }); });
    state.charts.push(new Chart(card(t("chart_topics")), {
      type: "bar",
      data: {
        labels: topicIds.map(topicName),
        datasets: [
          { label: brandName("malee"), backgroundColor: "#0c7a43", data: topicIds.map(function (tag) { return negNow.filter(function (item) { return item.brand === "malee" && (item.label.topics || []).indexOf(tag) !== -1; }).length; }) },
          { label: t("chart_rivals"), backgroundColor: "#b23b3b", data: topicIds.map(function (tag) { return negNow.filter(function (item) { return item.brand !== "malee" && (item.label.topics || []).indexOf(tag) !== -1; }).length; }) }
        ]
      },
      options: chartOpts(true)
    }));
  }
  function chartOpts(legend) {
    return { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { display: legend, position: "bottom" } }, scales: { x: { ticks: { maxRotation: 0, autoSkip: true } }, y: { beginAtZero: true, ticks: { precision: 0 } } } };
  }
  function renderFeed() {
    const root = document.getElementById("competitor-feed");
    if (!root) return;
    const posts = feedPosts();
    let html = "<h2>" + esc(t("feed_title")) + "</h2><p class=\"hint\">" + esc(t("feed_hint")) + "</p>";
    html += '<p class="formula">' + esc(t("formula_lead")) + ": views × 0.01 + likes or reactions + comments × 2 + shares. " + esc(t("top_keep")) + "</p>";
    html += feedChips();
    html += '<label class="chk"><input id="feed-public" type="checkbox"' + (state.feedPublic ? " checked" : "") + "> <span>" + esc(t("include_public")) + "</span></label>";
    const ranked = posts.filter(function (item) { return engagementOf(item); }).sort(function (a, b) {
      return Number(engagementOf(b).display) - Number(engagementOf(a).display);
    }).slice(0, 8);
    html += "<h3>" + esc(t("top_posts")) + "</h3>";
    html += ranked.length ? '<div class="top-row">' + ranked.map(function (item) { return feedCard(item, true); }).join("") + "</div>" : "<p>" + nodata() + "</p>";
    const ordered = posts.slice().sort(function (a, b) { return String(b.datetime || b.date || "").localeCompare(String(a.datetime || a.date || "")); });
    html += "<h3>" + esc(t("post_feed")) + "</h3>";
    html += ordered.length ? '<div class="feed-grid">' + ordered.map(function (item) { return feedCard(item, false); }).join("") + "</div>" : "<p>" + nodata() + "</p>";
    html += brandCards();
    root.innerHTML = html;
  }
  function feedPosts() {
    return state.data.items.filter(function (item) {
      if (item.kind !== "post") return false;
      if (item.channel !== "facebook" && item.channel !== "tiktok" && item.channel !== "x") return false;
      if (!state.brands.has(item.brand)) return false;
      if (state.feedBrand !== "all" && item.brand !== state.feedBrand) return false;
      if (state.channel !== "all" && item.channel !== state.channel) return false;
      if (state.feedPlat !== "all" && item.channel !== state.feedPlat) return false;
      if (state.feedWindow !== "all" && (item.window || "") !== state.feedWindow) return false;
      if (item.channel === "x" && !item.official) return state.feedPublic && !!item.mention_keep;
      return true;
    });
  }
  function feedChips() {
    function chip(attr, value, label, on) {
      return '<button type="button" class="chip' + (on ? " on" : "") + '" data-' + attr + '="' + esc(value) + '">' + esc(label) + "</button>";
    }
    let html = '<div class="chips">';
    html += chip("feed-window", "current", t("window_current"), state.feedWindow === "current");
    html += chip("feed-window", "previous", t("window_previous"), state.feedWindow === "previous");
    html += chip("feed-window", "all", t("window_all"), state.feedWindow === "all");
    const win = (state.data.meta.windows || {})[state.feedWindow];
    if (win) html += '<span class="hint">' + when(win.start) + " – " + when(win.end) + "</span>";
    return html + "</div>";
  }
  function feedCard(item, compact) {
    const eng = engagementOf(item);
    const fmt = formatLabel(item.format);
    const play = item.format === "video" ? '<span class="play" aria-hidden="true"></span>' : "";
    const img = item.image
      ? '<img src="' + esc(item.image) + '" alt="">'
      : "";
    const cap = item.title || "";
    const long = cap.length > 140;
    const open = state.openCaps[item.id];
    const counts = countBits(item);
    const media = item.image
      ? '<a class="fmedia" href="' + esc(item.url) + '" target="_blank" rel="noopener">' + img + play + "</a>"
      : '<a class="fmedia text-card" href="' + esc(item.url) + '" target="_blank" rel="noopener">' + (cap ? quote(cap, itemSources(item)) : esc(t("no_data"))) + "</a>";
    return '<article class="fcard">' +
      media +
      '<div class="fbody"><div class="post-top"><strong>' + esc(brandName(item.brand)) + "</strong>" + when(item.date) +
      "<span>" + esc(channelName(item.channel)) + "</span>" + (fmt ? '<span class="pill">' + esc(fmt) + "</span>" : "") + "</div>" +
      (cap ? '<div class="cap' + (open || !long ? "" : " clamp") + '">' + quote(cap, itemSources(item)) + "</div>" : "") +
      (long ? '<button type="button" class="ghost" data-more="' + esc(item.id) + '">' + esc(open ? t("less") : t("more")) + "</button>" : "") +
      (counts ? '<div class="mrow">' + counts + "</div>" : '<p>' + nodata() + "</p>") +
      (eng ? '<p class="pair"><span class="k">' + esc(t("eng_score")) + "</span> " + metric(eng) + "</p>" : "") +
      '<p><a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a></p></div></article>";
  }
  function countBits(item) {
    const fields = item.channel === "x"
      ? [["likes", "likes"], ["replies", "replies"], ["reposts", "reposts"], ["quotes", "quotes"], ["impressions", "impressions"]]
      : item.channel === "tiktok"
      ? [["views", "views"], ["likes", "likes"], ["comments", "comments"], ["shares", "shares"]]
      : [["reactions", "reactions"], ["comments", "comments"], ["shares", "shares"], ["views_display", "views_as_shown"]];
    return fields.map(function (pair) {
      const entry = item.metrics && item.metrics[pair[0]];
      if (!entry) return "";
      return '<span class="pair"><span class="k">' + esc(t(pair[1])) + "</span> " + metric(entry) + "</span>";
    }).join("");
  }
  function formatLabel(fmt) {
    const key = { video: "format_video", photo: "format_photo", album: "format_album", carousel: "format_carousel", text: "format_text" }[fmt];
    return key ? t(key) : "";
  }
  function brandCards() {
    const rows = (state.data.social_accounts || []).filter(function (row) {
      if (row.brand && !state.brands.has(row.brand)) return false;
      if (state.feedBrand !== "all" && row.brand !== state.feedBrand) return false;
      if (state.channel !== "all" && row.channel !== state.channel) return false;
      if (state.feedPlat !== "all" && row.channel !== state.feedPlat) return false;
      return true;
    });
    let html = "<h3>" + esc(t("brand_cards")) + "</h3>";
    if (!rows.length) return html + "<p>" + nodata() + "</p>";
    const byBrand = new Map();
    rows.forEach(function (row) {
      if (!byBrand.has(row.brand)) byBrand.set(row.brand, []);
      byBrand.get(row.brand).push(row);
    });
    html += '<div class="stack">';
    selectedBrands().forEach(function (brand) {
      const mine = byBrand.get(brand.id) || [];
      if (!mine.length) return;
      html += '<article class="card"><h3>' + esc(brand.name) + "</h3>";
      mine.forEach(function (row) {
        const quiet = row.last_post_date && row.last_post_date < "2026-10-31";
        const noteSources = row.counts_url && row.counts_collected && row.counts_method
          ? [{ url: row.counts_url, collected_at: row.counts_collected, method: row.counts_method, label: "" }]
          : (row.followers_url && row.followers_collected && row.followers_method
            ? [{ url: row.followers_url, collected_at: row.followers_collected, method: row.followers_method, label: "" }]
            : []);
        html += '<div class="slot"><strong>' + platformIcon(row.channel, channelName(row.channel)) + esc(channelName(row.channel)) + "</strong> " +
          (row.handle ? "<span>@" + esc(row.handle) + "</span>" : "") +
          (row.partial_previous ? '<span class="pill partial">' + esc(t("partial_bound")) + "</span>" : "") + "</div>" +
          '<p class="pair"><span class="k">' + esc(t("followers")) + "</span> " + metric(row.metrics.followers) +
          ' <span class="k">' + esc(t("posts_now")) + "</span> " + metric(row.metrics.posts_current) +
          ' <span class="k">' + esc(t("posts_prev")) + "</span> " + metric(row.metrics.posts_previous) + "</p>" +
          "<p>" + esc(brand.name) + " " + esc(channelName(row.channel)) + ": " + esc(t("quiet_last")) + " " +
          (row.last_post_date ? when(row.last_post_date) : nodata()) + "</p>" +
          (quiet ? '<p class="hint">' + esc(t("quiet_account")) + "</p>" : "") +
          (row.note ? "<p class=\"hint\">" + sourcedText(row.note, noteSources) + "</p>" : "");
      });
      html += "</article>";
    });
    return html + "</div>";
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
        html += '<div class="slot"><strong>' + platformIcon(row.channel, channelName(row.channel)) + esc(channelName(row.channel)) + '</strong><span class="pill ' + esc(row.status) + '">' + esc(statusLabel(row.status)) + "</span>" +
          (row.evidence_url ? '<a href="' + esc(row.evidence_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>" : "") +
          "</div>" + reasonHtml;
      });
      html += "</article>";
    });
    const prevRows = (state.data.coverage_previous || []).filter(function (row) {
      if (row.brand && row.brand !== "all" && !state.brands.has(row.brand)) return false;
      if (state.channel !== "all" && row.channel !== state.channel) return false;
      return true;
    });
    if (prevRows.length) {
      html += "<h3>" + esc(t("coverage_prev_title")) + "</h3><p class=\"caveat\">" + esc(t("coverage_prev_note")) + "</p>";
      prevRows.forEach(function (row) {
        const sources = row.source_url && String(row.source_url).indexOf("http") === 0 && row.collected_at
          ? [{ url: row.source_url, collected_at: row.collected_at, method: "coverage_previous.csv", label: row.status || "" }]
          : [];
        const statusKey = String(row.status || "").toLowerCase();
        const statusText = statusKey === "partial" ? t("status_partial") : statusKey === "complete" ? t("status_complete") : (statusKey === "no data" || statusKey === "no_data") ? t("no_data") : (row.status || t("no_data"));
        html += '<article class="slot"><strong>' + esc(row.brand === "all" ? t("all") : brandName(row.brand)) + "</strong> <span>" + esc(channelName(row.channel)) + '</span> <span class="pill ' + (statusKey === "partial" ? "partial" : esc(statusKey.replace(" ", "_"))) + '">' + esc(statusText) + "</span>" +
          (row.note ? "<p class=\"reason\">" + sourcedText(row.note, sources) + "</p>" : "") + "</article>";
      });
    }
    root.innerHTML = html;
  }

  function renderTopPosts() {
    const root = document.getElementById("top-posts");
    if (!root) return;
    const posts = state.data.items.filter(function (item) {
      if (item.kind !== "post") return false;
      if (item.channel !== "facebook" && item.channel !== "tiktok") return false;
      if (!state.brands.has(item.brand)) return false;
      if (state.channel !== "all" && item.channel !== state.channel) return false;
      if ((item.window || "") !== "current") return false;
      if (!inDates(item.date)) return false;
      return !!engagementOf(item);
    }).sort(function (a, b) {
      return Number(engagementOf(b).display) - Number(engagementOf(a).display);
    }).slice(0, 4);
    let html = "<h2>" + esc(t("top_posts_title")) + "</h2>";
    if (!posts.length) {
      root.innerHTML = html + "<p>" + nodata() + "</p>";
      return;
    }
    html += '<div class="feed">';
    posts.forEach(function (item) {
      const src = itemSources(item);
      const cap = item.title || "";
      const caption = !cap ? esc(t("no_data")) : (!hasMeasurement(cap) ? esc(cap) : (src.length && src.every(goodSource) ? '<span class="ev" data-evidence="' + enc(src) + '">' + esc(cap) + "</span>" : nodata()));
      const inner = item.image
        ? '<img src="' + esc(item.image) + '" alt="">'
        : '<span class="thumb-copy">' + caption + "</span>";
      html += '<a class="thumb' + (item.image ? "" : " text-card") + '" href="' + esc(item.url) + '" target="_blank" rel="noopener">' +
        inner + '<span class="thumb-meta">' + esc(brandName(item.brand)) + " · " + esc(channelName(item.channel)) + " " + when(item.date) + "</span></a>";
    });
    html += "</div>";
    root.innerHTML = html;
  }
  function renderSections() {
    clearCharts();
    clearTrendCharts();
    paintStatic();
    const collected = document.getElementById("collected-date");
    collected.textContent = fmtDate(state.data.meta.collected_date);
    collected.setAttribute("datetime", String(state.data.meta.collected_date || "").slice(0, 10));
    const zone = state.data.meta.timezone || "";
    document.getElementById("tz").textContent = zone;
    const footDate = document.getElementById("collected-foot");
    if (footDate) {
      footDate.textContent = fmtDate(state.data.meta.collected_date);
      footDate.setAttribute("datetime", String(state.data.meta.collected_date || "").slice(0, 10));
    }
    const footZone = document.getElementById("tz-foot");
    if (footZone) footZone.textContent = zone;
    document.querySelectorAll("#score-switch [data-score-mode]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-score-mode") === activeMode() ? "true" : "false");
    });
    const range = document.getElementById("range");
    range.innerHTML = esc(t("showing")) + " " + when(state.from) + " – " + when(state.to);

    const visible = state.data.items.filter(itemVisible);
    const postOnly = visible.filter(function (item) { return item.kind === "post"; });
    const comments = visible.filter(function (item) { return item.kind === "comment"; });
    const ads = visible.filter(function (item) { return item.kind === "ad"; });
    const labeled = visible.filter(function (item) { return item.label; });

    renderActions(document.getElementById("summary"));
    renderBoard();
    renderTopPosts();
    renderTrends();
    renderDetail();
    renderFrequency(postOnly, comments, ads);
    renderActivities(document.getElementById("timeline"));
    renderPrices(document.getElementById("prices"));
    renderSentiment(labeled);
    renderFeed();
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
    pop.innerHTML = '<div class="pop-h"><strong>' + esc(t("sources_link")) + '</strong><button type="button" class="ghost" id="pop-close">' + esc(t("close")) + "</button></div>" +
      sources.map(function (source) {
        const words = String(source.label || "").trim();
        const title = words ? '<p class="pop-title">' + esc(words.slice(0, 140)) + "</p>" : "";
        return "<article>" + title +
          "<p><a href=\"" + esc(source.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(source.url) + "</a></p>" +
          "<p><span class=\"k\">" + esc(t("collected")) + '</span> <span class="when">' + esc(source.collected_at) + "</span></p>" +
          '<p class="muted"><span class="k">' + esc(t("technical")) + "</span> " + esc(t("method")) + ": " + esc(source.method) + "</p>" +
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
  function csvCell(value) {
    const text = String(value == null ? "" : value).replace(/"/g, '""');
    return '"' + text + '"';
  }
  function exportMentions() {
    const rows = state.mentionRows || [];
    const header = ["date", "brand", "platform", "type", "sentiment", "topics", "window", "quote_th", "translation_en", "url", "checky_status", "checky_batch"];
    const lines = [header.join(",")].concat(rows.map(function (item) {
      return [
        item.date || "",
        item.brand || "",
        item.channel || "",
        item.type || "",
        (item.label && item.label.sentiment) || "",
        ((item.label && item.label.topics) || []).join("|"),
        (item.label && item.label.window) || item.window || "",
        (item.label && item.label.evidence_quote) || item.title || "",
        (item.label && item.label.translation_en) || "",
        item.url || "",
        (item.label && item.label.checky_status) || "",
        (item.label && item.label.checky_batch) || ""
      ].map(csvCell).join(",");
    }));
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "malee-mentions.csv";
    link.click();
  }
  document.body.addEventListener("click", function (event) {
    if (event.target.id === "pop-close") { closePop(); return; }
    const modeBtn = event.target.closest ? event.target.closest("[data-score-mode]") : null;
    if (modeBtn) { state.scoreMode = modeBtn.getAttribute("data-score-mode"); renderSections(); return; }
    const trendBtn = event.target.closest ? event.target.closest("[data-trend-channel]") : null;
    if (trendBtn) { state.trendChannel = trendBtn.getAttribute("data-trend-channel") || "all"; state.tab = "scores"; renderSections(); return; }
    const spanBtn = event.target.closest ? event.target.closest("[data-trend-span]") : null;
    if (spanBtn) { state.trendSpan = spanBtn.getAttribute("data-trend-span") === "recent" ? "recent" : "all"; state.tab = "scores"; renderSections(); return; }
    const numbersBtn = event.target.closest ? event.target.closest("[data-trend-numbers]") : null;
    if (numbersBtn) { state.trendNumbers = !state.trendNumbers; state.tab = "scores"; renderSections(); return; }
    const monthSpanBtn = event.target.closest ? event.target.closest("[data-month-span]") : null;
    if (monthSpanBtn) { state.monthSpan = monthSpanBtn.getAttribute("data-month-span") === "all" ? "all" : "six"; state.tab = "scores"; renderSections(); return; }
    const monthChannelBtn = event.target.closest ? event.target.closest("[data-month-channel]") : null;
    if (monthChannelBtn) { state.monthChannel = monthChannelBtn.getAttribute("data-month-channel") || "all"; state.tab = "scores"; renderSections(); return; }
    const alertMore = event.target.closest ? event.target.closest("[data-alert-more]") : null;
    if (alertMore) { state.alertAll = !state.alertAll; state.tab = "scores"; renderSections(); return; }
    const feedBrand = event.target.closest ? event.target.closest("[data-feed-brand]") : null;
    if (feedBrand) { state.feedBrand = feedBrand.getAttribute("data-feed-brand"); renderSections(); return; }
    const feedPlat = event.target.closest ? event.target.closest("[data-feed-plat]") : null;
    if (feedPlat) { state.feedPlat = feedPlat.getAttribute("data-feed-plat"); renderSections(); return; }
    const feedWindow = event.target.closest ? event.target.closest("[data-feed-window]") : null;
    if (feedWindow) { state.feedWindow = feedWindow.getAttribute("data-feed-window"); renderSections(); return; }
    const more = event.target.closest ? event.target.closest("[data-more]") : null;
    if (more) {
      const id = more.getAttribute("data-more");
      state.openCaps[id] = !state.openCaps[id];
      renderSections();
      return;
    }
    const keyword = event.target.closest ? event.target.closest("[data-keyword]") : null;
    if (keyword) { state.keyword = keyword.getAttribute("data-keyword") || ""; state.tab = "sentiment"; renderSections(); return; }
    if (event.target.id === "mention-csv") { exportMentions(); return; }
    if (event.target.id === "mention-print") { document.body.dataset.print = "mentions"; window.print(); document.body.dataset.print = ""; return; }
    const sentBrand = event.target.closest ? event.target.closest("[data-sent-brand]") : null;
    if (sentBrand && !(event.target.closest("button") || event.target.closest("a"))) {
      state.sentFocus = state.sentFocus === sentBrand.getAttribute("data-sent-brand") ? "" : sentBrand.getAttribute("data-sent-brand");
      renderSections();
      return;
    }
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

  document.body.addEventListener("change", function (event) {
    if (event.target.id === "feed-public") { state.feedPublic = event.target.checked; renderSections(); }
    if (event.target.id === "mention-sort") { state.mentionSort = event.target.value; renderSections(); }
  });
  document.body.addEventListener("input", function (event) {
    if (event.target.id !== "mention-q") return;
    state.mentionQuery = event.target.value;
    renderSections();
    const box = document.getElementById("mention-q");
    if (box) { box.focus(); box.selectionStart = box.selectionEnd = box.value.length; }
  });
  const filtersToggle = document.getElementById("filters-toggle");
  if (filtersToggle) {
    filtersToggle.addEventListener("click", function () {
      const panel = document.getElementById("filter-panel");
      const open = panel.hidden;
      panel.hidden = !open;
      filtersToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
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

  document.body.addEventListener("error", function (event) {
    const img = event.target;
    if (!img || !img.classList || !img.classList.contains("brand-logo")) return;
    const badge = document.createElement("span");
    badge.className = "logo-fallback";
    badge.textContent = img.getAttribute("data-fallback") || "";
    badge.style.background = img.getAttribute("data-color") || "#0A6B38";
    img.replaceWith(badge);
  }, true);

  function renderWeekNumbers(weeks, brands, series, meta) {
    const root = document.getElementById("trend-numbers");
    if (!root) return;
    root.hidden = !state.trendNumbers;
    if (!state.trendNumbers) {
      root.innerHTML = "";
      return;
    }
    const indexes = [];
    weeks.forEach(function (_week, index) {
      if (brands.some(function (brand) { return series[brand.id][index] > 0; })) indexes.push(index);
    });
    if (!indexes.length) {
      root.innerHTML = "<p>" + esc(t("no_data_yet")) + "</p>";
      return;
    }
    let html = '<div class="table-scroll"><table class="num-table"><thead><tr><th>' + esc(state.lang === "th" ? "สัปดาห์" : "Week") + "</th>";
    brands.forEach(function (brand) { html += "<th>" + esc(brand.name) + "</th>"; });
    html += "</tr></thead><tbody>";
    indexes.forEach(function (index) {
      html += "<tr><th>" + when(weeks[index]) + "</th>";
      brands.forEach(function (brand) {
        const value = series[brand.id][index];
        const point = meta[brand.id][index];
        if (value > 0 && point && point.sources && point.sources.length) {
          html += '<td><button type="button" class="ev metric" data-week-count data-week="' + weeks[index] + '" data-brand="' + esc(brand.id) + '" data-count="' + value + '" data-evidence="' + enc(point.sources) + '">' + value + "</button></td>";
        } else html += "<td></td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    root.innerHTML = html;
  }

  init().catch(function () {
    document.getElementById("summary").innerHTML = "<p>" + nodata() + "</p>";
    document.body.dataset.ready = "error";
  });
})();
