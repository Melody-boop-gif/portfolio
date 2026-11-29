/* =====================================================================
   content.js — ALL personal information and project details live here.
   You normally only need to edit this file (plus add images / PDF).

   HOW VALUES WORK
   • Bilingual text:   { en: "English", zh: "繁體中文" }
   • D("English", "繁中") = a DRAFT value that still needs your
     confirmation. While `showDraftMarkers: true`, drafts get an amber
     dashed outline and are counted in the badge at the bottom-left.
     Once a value is correct, change D("…","…") to { en: "…", zh: "…" }.
   • Links / files left as "" (empty) are hidden on the public site.
     While draft markers are on, they appear as highlighted placeholders.

   BEFORE PUBLISHING
   1. Replace or remove every D(...)            (search this file for "D(")
   2. Fill in email / linkedin / github / resume
   3. Set showDraftMarkers to false
   ===================================================================== */

const D = (en, zh) => ({ en, zh: zh ?? en, todo: true });

window.SITE = {
  showDraftMarkers: true,

  /* ---------------------------------------------------------------- */
  /* PROFILE & LINKS                                                   */
  /* ---------------------------------------------------------------- */
  profile: {
    name: D("Melody Tsai", "Melody Tsai"),        // preferred public display name — confirm
    wordmark: "Melody Tsai",                       // short name in the top-left header
    role: { en: "Data Engineer & Data Analyst", zh: "資料工程師 & 資料分析師" },
    location: { en: "Taipei, Taiwan", zh: "台灣 台北" },

    // Profile photo shown in the About section ("" to hide)
    photo: "assets/images/profile.jpg",

    // Leave "" to hide a link.
    email: "yijentsai76@gmail.com",
    linkedin: "https://www.linkedin.com/in/yi-jen-tsai-938903372/",
    github: "https://github.com/Melody-boop-gif",

    // Resume: a PDF inside assets/resume/ (e.g. "assets/resume/Melody_Tsai_Resume.pdf")
    // or an online link (Google Drive). Currently the Google Drive link from your Notion page.
    resume: {
      en: "https://drive.google.com/file/d/1XMuqRAL_R0RRiwwljPmWR9kskjM1CrWz/view?usp=sharing",
      zh: "https://drive.google.com/file/d/1XMuqRAL_R0RRiwwljPmWR9kskjM1CrWz/view?usp=sharing",
    },
  },

  /* ---------------------------------------------------------------- */
  /* HERO (top of page)                                                */
  /* ---------------------------------------------------------------- */
  hero: {
    status: { en: "Open to Data Engineer, Data Analyst & BI roles · Taipei / New Taipei / Remote",
              zh: "尋找資料工程師、資料分析師與 BI 職缺 · 台北 / 新北 / 遠端" },
    title: { en: "Turning complex data into reliable pipelines and actionable insights.",
             zh: "將複雜資料轉化為可靠的資料管線與可行動的洞察。" },
    // word(s) in the title to highlight (must match exactly)
    highlight: { en: "reliable pipelines", zh: "可靠的資料管線" },
    intro: {
      en: "I'm Melody, a data engineer and analyst based in Taipei. I work with SQL Server, Python and ETL workflows, and prepare the datasets behind Tableau and Power BI reporting — with a background in international trade and e-commerce operations that keeps the business question in view.",
      zh: "我是 Melody，現居台北的資料工程師暨資料分析師。熟悉 SQL Server、Python 與 ETL 流程，並負責準備 Tableau 與 Power BI 報表背後的資料集；過去在國際貿易與電商營運的經驗，讓我始終以商業問題為出發點。",
    },
    pillars: [
      { icon: "db",    title: "SQL Server",          text: { en: "T-SQL · Stored procedures", zh: "T-SQL · 預存程序" } },
      { icon: "code",  title: "Python",              text: { en: "pandas · Automation", zh: "pandas · 自動化" } },
      { icon: "flow",  title: "ETL",                 text: { en: "Validation · Reconciliation", zh: "資料驗證 · 對帳" } },
      { icon: "chart", title: "Tableau · Power BI",  text: { en: "Reporting datasets", zh: "報表資料集" } },
    ],
  },

  /* ---------------------------------------------------------------- */
  /* ABOUT                                                             */
  /* ---------------------------------------------------------------- */
  about: {
    quote: { en: "I bring an operations background into data engineering, so the pipelines I build stay close to the business questions they answer.",
             zh: "我把營運背景帶進資料工程，讓我建立的資料流程始終貼近它要回答的商業問題。" },
    paragraphs: [
      { en: "Before data, I spent years in customer service, international sales support and export operations, working daily with ERP, order fulfillment and e-commerce processes.",
        zh: "轉職資料領域前，我累積了多年客服、國際業務支援與出口作業經驗，每天接觸 ERP、訂單履行與電商營運流程。" },
      { en: "Most recently, as a Junior Data Engineer in fashion e-commerce, I worked on SQL Server development, Python automation and the datasets behind Tableau and Power BI reporting.",
        zh: "最近在時尚電商產業擔任初階資料工程師，負責 SQL Server 開發、Python 自動化，以及 Tableau 與 Power BI 報表背後的資料集。" },
    ],
    facts: [
      { label: { en: "Based in", zh: "所在地" },  value: { en: "Taipei, Taiwan", zh: "台灣 台北" } },
      { label: { en: "Education", zh: "學歷" },   value: { en: "B.A. International Trade, Overseas Chinese University", zh: "僑光科技大學 國際貿易系 學士" } },
      { label: { en: "English", zh: "英語能力" }, value: { en: "TOEIC 815", zh: "多益 815 分" } },
      { label: { en: "Target roles", zh: "目標職位" }, value: { en: "Data Engineer · Data Analyst · BI", zh: "資料工程 · 資料分析 · BI" } },
    ],
    domain: {
      title: { en: "Business domain knowledge", zh: "商業領域知識" },
      items: [
        { en: "ERP", zh: "ERP 系統" },
        { en: "Order fulfillment", zh: "訂單履行" },
        { en: "International trade", zh: "國際貿易" },
        { en: "E-commerce operations", zh: "電商營運" },
        { en: "Retail & membership analytics", zh: "零售與會員分析" },
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  /* PROJECTS                                                          */
  /* ---------------------------------------------------------------- */
  featured: {
    number: "01",
    status: { en: "Core application complete · ongoing refinements", zh: "核心功能已完成 · 持續優化中" },
    title: { en: "Taiwan Historical Weather Analytics", zh: "台灣歷史氣象分析" },
    summary: {
      en: "An interactive Streamlit application that turns historical temperature and rainfall data for 11 Taiwan city locations into trends and seasonal signals — built to help apparel retailers time seasonal launches with real weather patterns instead of calendar dates alone.",
      zh: "一個互動式 Streamlit 應用程式，將台灣 11 個城市地點的歷史氣溫與雨量資料轉化為趨勢與季節訊號，協助服飾零售業者依據實際天氣型態、而非僅憑日曆日期，規劃季節性商品上市時機。",
    },
    liveDemo: "https://taiwan-weather-analytics-dfjzsacmihbymrm68nvcnl.streamlit.app",
    source: D("https://github.com/Melody-boop-gif/taiwan-weather-analytics"),   // confirm this repository URL exists
    stack: ["Python", "Streamlit", "pandas", "Plotly", "Open-Meteo Archive API", "Streamlit Cloud"],
    highlights: [
      { value: "11", label: { en: "Taiwan city locations", zh: "台灣城市地點" } },
      { value: { en: "Weekly · Monthly", zh: "每週 · 每月" }, label: { en: "trend views", zh: "趨勢檢視" } },
      { value: "Asia/Taipei", label: { en: "timezone-aware data", zh: "時區處理" } },
    ],

    problem: {
      en: "Apparel retailers often plan seasonal launches by calendar date, even when the actual weather arrives earlier or later than usual. A jacket launch timed for 'November' may land in a warm week. Historical weather patterns can support better timing for seasonal launches and merchandising decisions.",
      zh: "服飾零售業者常依日曆日期規劃季節性上市，但實際天氣可能比往年更早或更晚到來，例如排定「十一月」上市的外套，可能剛好遇上溫暖的一週。歷史氣象型態能協助更精準地安排季節性上市與商品企劃決策。",
    },
    objectives: [
      { icon: "target", title: { en: "Business objective", zh: "商業目標" },
        text: { en: "Give merchandising and planning teams a historical weather reference for timing seasonal launches.",
                zh: "為商品企劃與規劃團隊提供歷史氣象參考，作為季節性上市時機的依據。" } },
      { icon: "flow", title: { en: "Data objective", zh: "資料目標" },
        text: { en: "Pull historical daily temperature and rainfall for 11 city locations into one consistent, Asia/Taipei-timezone dataset.",
                zh: "將 11 個城市地點的每日歷史氣溫與雨量，整合為一致、採用 Asia/Taipei 時區的資料集。" } },
      { icon: "chart", title: { en: "Analytics objective", zh: "分析目標" },
        text: { en: "Make year-over-year comparisons, weekly and monthly trends and seasonal temperature signals easy to explore.",
                zh: "讓年度比較、每週與每月趨勢及季節溫度訊號都能輕鬆探索。" } },
    ],
    solution: {
      en: "A Taiwan-focused interactive web app built in Python. Historical observations are requested from the Open-Meteo Archive API, transformed and aggregated with pandas, visualised with Plotly and served through Streamlit. The app is deployed on Streamlit Cloud.",
      zh: "以 Python 打造、聚焦台灣的互動式網頁應用。透過 Open-Meteo Archive API 取得歷史觀測資料，以 pandas 進行轉換與彙總，使用 Plotly 視覺化，並透過 Streamlit 呈現；應用程式已部署於 Streamlit Cloud。",
    },
    architecture: [
      { icon: "cloud", title: { en: "Open-Meteo Archive API", zh: "Open-Meteo Archive API" }, detail: { en: "Historical daily weather source", zh: "每日歷史氣象資料來源" } },
      { icon: "code",  title: { en: "Python ingestion", zh: "Python 資料擷取" },             detail: { en: "Requests per city & date range", zh: "依城市與日期區間請求資料" } },
      { icon: "flow",  title: { en: "pandas transform", zh: "pandas 轉換" },                 detail: { en: "Cleaning, timezone, weekly / monthly aggregation", zh: "清理、時區處理、每週／每月彙總" } },
      { icon: "chart", title: { en: "Plotly", zh: "Plotly" },                                detail: { en: "Interactive trend & comparison charts", zh: "互動式趨勢與比較圖表" } },
      { icon: "app",   title: { en: "Streamlit app", zh: "Streamlit 應用" },                 detail: { en: "Deployed on Streamlit Cloud", zh: "部署於 Streamlit Cloud" } },
    ],
    architectureNote: D("Conceptual data flow — confirm against the source code before publishing.",
                        "概念性資料流程 — 發布前請與原始碼核對。"),
    features: [
      { en: "Historical temperature and rainfall comparisons", zh: "歷史氣溫與雨量比較" },
      { en: "Weekly and monthly trend views", zh: "每週與每月趨勢檢視" },
      { en: "Seasonal temperature signals", zh: "季節溫度訊號" },
      { en: "11 city locations across Taiwan", zh: "涵蓋台灣 11 個城市地點" },
      { en: "Asia/Taipei timezone handling", zh: "Asia/Taipei 時區處理" },
      { en: "Publicly deployed on Streamlit Cloud", zh: "公開部署於 Streamlit Cloud" },
    ],
    limitations: [
      { en: "Historical analysis only — the app does not forecast weather.", zh: "僅提供歷史分析，不做天氣預報。" },
      { en: "Covers 11 city locations, not every region of Taiwan.", zh: "涵蓋 11 個城市地點，並非台灣所有地區。" },
      { en: "Results depend on the coverage and accuracy of the Open-Meteo archive.", zh: "分析結果取決於 Open-Meteo 歷史資料的涵蓋範圍與準確度。" },
      { en: "Built as a planning aid; commercial impact has not been measured.", zh: "定位為規劃輔助工具，尚未衡量實際商業成效。" },
    ],
    future: [
      D("Configurable seasonal thresholds, launch lead times and historical date ranges", "可自訂季節門檻、上市前置時間與歷史日期區間"),
      D("AI-assisted Q&A over the historical data (explored)", "針對歷史資料的 AI 問答功能（已初步探索）"),
      D("Current-weather panel alongside historical context (explored)", "結合歷史脈絡的即時天氣面板（已初步探索）"),
    ],
    // Save your REAL screenshots into assets/images/weather/ using these file names
    // (or change the names here). A missing file shows a placeholder frame in draft
    // mode and is hidden automatically on the public site.
    // The first screenshot is shown large; captions should describe what is on screen.
    screenshots: [
      { src: "assets/images/weather/01-overview.png",
        caption: D("App overview — city and date-range selection", "應用程式總覽 — 選擇城市與日期區間") },
      { src: "assets/images/weather/02-temperature-trends.png",
        caption: D("Weekly / monthly temperature trends", "每週／每月氣溫趨勢") },
      { src: "assets/images/weather/03-rainfall-comparison.png",
        caption: D("Historical rainfall comparison", "歷史雨量比較") },
      { src: "assets/images/weather/04-seasonal-signals.png",
        caption: D("Seasonal temperature signals", "季節溫度訊號") },
    ],
  },

  // Other projects — shown as cards with an expandable case study.
  // image: screenshot in assets/images/projects/   link: live dashboard / repository
  projects: [
    {
      number: "02",
      status: { en: "SQL · BI project", zh: "SQL · BI 專案" },
      title: { en: "Brazil E-Commerce Revenue Analysis", zh: "巴西電商營收分析" },
      summary: { en: "KPI dashboard analysing order performance and revenue drivers, built on SQL Server and Tableau.",
                 zh: "以 SQL Server 與 Tableau 建立 KPI 儀表板，分析訂單表現與營收驅動因素。" },
      tags: ["SQL Server", "Tableau"],
      image: "assets/images/projects/brazil-ecommerce.jpg",
      link: "https://github.com/Melody-boop-gif/brazil-ecommerce-sql-analysis",
      linkLabel: { en: "View on GitHub", zh: "於 GitHub 查看" },
      details: [
        { label: { en: "Key analysis", zh: "分析重點" },
          list: [
            { en: "Revenue validation between item-level and payment-level data", zh: "比對商品層級與付款層級資料，驗證營收一致性" },
            { en: "KPI scorecard for order performance", zh: "訂單表現 KPI 計分卡" },
            { en: "Product category revenue distribution", zh: "商品類別營收分布" },
            { en: "Geographic sales insights", zh: "地區銷售洞察" },
          ] },
      ],
    },
    {
      number: "03",
      status: { en: "Tableau dashboard", zh: "Tableau 儀表板" },
      title: { en: "Freelance Tech Job Market Dashboard", zh: "自由接案科技人才市場儀表板" },
      summary: { en: "Interactive dashboard exploring how roles, skills, education paths and experience levels relate to freelance tech income.",
                 zh: "互動式儀表板，探討職務、技能、學歷背景與經驗等級和自由接案科技人才收入之間的關係。" },
      tags: ["Tableau"],
      image: "assets/images/projects/freelance-tech.jpg",
      link: "https://public.tableau.com/app/profile/melody.tsai2764/viz/AnalyzeFreelanceTechJob/Intro?publish=yes",
      linkLabel: { en: "Open on Tableau Public", zh: "於 Tableau Public 開啟" },
      details: [
        { label: { en: "Key findings", zh: "主要發現" },
          list: [
            { en: "Income grows roughly 2.5× from junior to senior level", zh: "從初階到資深，收入約成長 2.5 倍" },
            { en: "Four skills account for nearly half of the freelance talent distribution", zh: "四項技能佔自由接案人才分布近一半" },
            { en: "Experience appears to outweigh formal credentials", zh: "實務經驗的影響似乎大於正式學歷" },
            { en: "Skill composition varies across roles; self-learning can contribute to income growth", zh: "不同職務的技能組成各異，自學也能帶動收入成長" },
          ] },
        { label: { en: "Data note", zh: "資料說明" },
          text: { en: "The dataset is synthetically generated to simulate the global freelance tech market.", zh: "資料集為模擬全球自由接案科技市場的合成資料。" } },
      ],
    },
    {
      number: "04",
      status: { en: "Tableau dashboard", zh: "Tableau 儀表板" },
      title: { en: "Chocolate Sales Performance", zh: "巧克力銷售表現分析" },
      summary: { en: "Sales performance and trends across countries from 2022 to 2024 — revenue, boxes shipped and top products by market.",
                 zh: "分析 2022–2024 年各國銷售表現與趨勢，包含營收、出貨箱數與各市場熱銷商品。" },
      tags: ["Tableau", "LOD"],
      image: "assets/images/projects/chocolate-sales.jpg",
      link: "https://public.tableau.com/views/ChocolateSales_17703478897170/Dashboard2",
      linkLabel: { en: "Open on Tableau Public", zh: "於 Tableau Public 開啟" },
      details: [
        { label: { en: "Key analysis", zh: "分析重點" },
          list: [
            { en: "Total sales by country to compare market performance", zh: "依國家彙總銷售額，比較市場表現" },
            { en: "FIXED LOD calculations to find the top-selling product in each country", zh: "以 FIXED LOD 計算找出各國熱銷商品" },
            { en: "Quarterly revenue trends for seasonal and year-over-year changes", zh: "季度營收趨勢，觀察季節性與年度變化" },
            { en: "Area charts showing revenue evolution and growth patterns", zh: "以面積圖呈現營收變化與成長型態" },
          ] },
        { label: { en: "Result", zh: "結論" },
          text: { en: "Product preferences vary significantly by country, and sales show clear seasonal fluctuations.",
                  zh: "各國的商品偏好差異明顯，銷售也呈現清楚的季節性波動。" } },
      ],
    },
    {
      number: "05",
      status: { en: "Looker Studio dashboard", zh: "Looker Studio 儀表板" },
      title: { en: "Coffee Shop Sales Dashboard", zh: "咖啡店銷售儀表板" },
      summary: { en: "Interactive dashboard on a Kaggle dataset (Mar 2024 – Mar 2025): orders, revenue, top coffee items and consumption by time of day and weekday.",
                 zh: "以 Kaggle 資料集（2024/03–2025/03）建立互動式儀表板：訂單數、營收、熱銷咖啡品項，以及各時段與星期的消費型態。" },
      tags: ["Looker Studio"],
      image: "assets/images/projects/coffee-shop.jpg",
      link: "https://lookerstudio.google.com/u/0/reporting/c8364931-4be0-45c1-9b0d-82f3aa893777/page/p_3pmrctrgwd",
      linkLabel: { en: "Open dashboard", zh: "開啟儀表板" },
      details: [
        { label: { en: "Purpose", zh: "目的" },
          text: { en: "Identify sales peaks and the most popular products.", zh: "找出銷售高峰時段與最受歡迎的商品。" } },
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  /* CURRENTLY BUILDING (planned / in-progress work, kept separate)    */
  /* ---------------------------------------------------------------- */
  building: [
    {
      status: { en: "Planned", zh: "規劃中" },
      planned: true,
      title: { en: "Data Engineering & Automation Case Study", zh: "資料工程與自動化案例" },
      summary: { en: "A reproducible pipeline on public or synthetic data covering ingestion, transformation, SQL storage, scheduling, logging, validation and BI consumption.",
                 zh: "以公開或合成資料建立可重現的資料管線，涵蓋擷取、轉換、SQL 儲存、排程、日誌、驗證與 BI 應用。" },
      tags: ["Python", "SQL", "Scheduling", "BI"],
      image: "",
      link: "",
      details: [],
    },
  ],

  /* ---------------------------------------------------------------- */
  /* DATA ENGINEERING WORKFLOW — stages + tools you have actually used */
  /* ---------------------------------------------------------------- */
  workflow: [
    { icon: "download", title: { en: "Ingestion", zh: "資料擷取" },
      text: { en: "Pull data from APIs, databases and analytics sources.", zh: "從 API、資料庫與分析平台取得資料。" },
      tools: ["Python", "requests", "REST APIs", "GA4"] },
    { icon: "flow", title: { en: "Transformation", zh: "資料轉換" },
      text: { en: "Clean, reshape and aggregate data for analysis.", zh: "清理、重整並彙總資料以供分析。" },
      tools: ["pandas", "T-SQL", "CTEs", { en: "Window functions", zh: "視窗函數" }] },
    { icon: "shield", title: { en: "Validation", zh: "資料驗證" },
      text: { en: "Reconcile sources and check outputs before they reach reports.", zh: "在資料進入報表前核對來源並檢查產出。" },
      tools: [{ en: "Reconciliation", zh: "資料核對" }, { en: "Data quality checks", zh: "資料品質檢查" }] },
    { icon: "db", title: { en: "Storage", zh: "資料儲存" },
      text: { en: "Model and serve data from relational databases.", zh: "在關聯式資料庫中建模並提供資料。" },
      tools: ["SQL Server", { en: "Stored procedures", zh: "預存程序" }] },
    { icon: "bolt", title: { en: "Automation", zh: "流程自動化" },
      text: { en: "Script and schedule repeatable data jobs.", zh: "以腳本與排程執行可重複的資料作業。" },
      tools: [{ en: "Python scripts", zh: "Python 腳本" }, { en: "Scheduled workflows", zh: "排程流程" }, "Tableau Hyper API"] },
    { icon: "chart", title: { en: "Business Intelligence", zh: "商業智慧" },
      text: { en: "Deliver dashboards and apps people can act on.", zh: "交付可直接用於決策的儀表板與應用。" },
      tools: ["Tableau", "Power BI", "Looker Studio", "Streamlit"] },
  ],

  /* ---------------------------------------------------------------- */
  /* EXPERIENCE (newest first)                                         */
  /* ---------------------------------------------------------------- */
  experience: [
    {
      role: { en: "Junior Data Engineer", zh: "初階資料工程師" },
      company: D("Fashion e-commerce company", "時尚電商公司"),   // employer name — only if approved
      period: D("2026", "2026"),                                 // exact dates — only if approved
      highlight: true,
      // Your verified responsibilities, grouped into four themes.
      highlights: [
        { icon: "db", title: { en: "SQL Development", zh: "SQL 開發" },
          items: [
            { en: "Developed and maintained SQL Server stored procedures for customer analytics, repurchase-rate analysis and retail reporting.",
              zh: "開發與維護 SQL Server 預存程序，支援顧客分析、回購率分析與零售報表。" },
            { en: "Transformed data across multiple databases for operational and financial reporting.",
              zh: "跨多個資料庫進行資料轉換，支援營運與財務報表。" },
          ] },
        { icon: "bolt", title: { en: "Data Automation", zh: "資料自動化" },
          items: [
            { en: "Developed Python scripts to automate Tableau data extraction, process Hyper files and export datasets to CSV.",
              zh: "開發 Python 腳本自動化 Tableau 資料擷取、處理 Hyper 檔案並匯出為 CSV。" },
            { en: "Supported scheduled data processing workflows and investigated job execution failures.",
              zh: "支援排程資料處理流程，並調查作業執行失敗問題。" },
          ] },
        { icon: "users", title: { en: "Customer Analytics", zh: "顧客分析" },
          items: [
            { en: "Worked on customer segmentation, membership lifecycle analysis and channel-level reporting.",
              zh: "參與顧客分群、會員生命週期分析與通路層級報表。" },
            { en: "Worked on GA4 product-view data ingestion and SKU / path normalization using Python and SQL.",
              zh: "以 Python 與 SQL 處理 GA4 商品瀏覽資料匯入，以及 SKU／路徑正規化。" },
          ] },
        { icon: "shield", title: { en: "Data Quality", zh: "資料品質" },
          items: [
            { en: "Validated and reconciled data across databases, investigated data inconsistencies and validated reporting outputs.",
              zh: "跨資料庫驗證與核對資料，調查資料不一致並驗證報表產出。" },
            { en: "Prepared and maintained underlying datasets for Tableau and Power BI reporting, with a focus on analytics data quality.",
              zh: "準備並維護 Tableau 與 Power BI 報表的底層資料集，重視分析資料品質。" },
          ] },
      ],
      tech: ["SQL Server", "T-SQL", "Python", "pandas", "Tableau Hyper API", "Tableau", "Power BI", "GA4"],
    },
    {
      role: { en: "Export Operations", zh: "出口作業" },
      company: "",   // add employer name when confirmed
      period: D("2023 – 2025", "2023 – 2025"),
      bullets: [],
      tech: [],
    },
    {
      role: { en: "International Sales Support", zh: "國際業務支援" },
      company: "",   // add employer name when confirmed
      period: D("2021 – 2022", "2021 – 2022"),
      bullets: [],
      tech: [],
    },
    {
      role: { en: "Customer Service", zh: "客戶服務" },
      company: "",   // add employer name when confirmed
      period: D("2018 – 2021", "2018 – 2021"),
      bullets: [],
      tech: [],
    },
  ],

  /* ---------------------------------------------------------------- */
  /* SKILLS (demonstrated)  +  LEARNING (kept separate)                */
  /* ---------------------------------------------------------------- */
  skills: [
    { icon: "db", title: { en: "Data Engineering & SQL", zh: "資料工程與 SQL" },
      text: { en: "Stored procedures, reconciliation and scheduled workflows on SQL Server.", zh: "在 SQL Server 上撰寫預存程序、資料核對與排程流程。" },
      items: ["SQL Server", "T-SQL", { en: "Stored procedures", zh: "預存程序" }, "CTEs", { en: "Window functions", zh: "視窗函數" },
              { en: "Joins & conditional logic", zh: "Join 與條件邏輯" }, { en: "Date logic", zh: "日期邏輯" },
              { en: "Data validation & reconciliation", zh: "資料驗證與核對" }, { en: "Scheduled data workflows", zh: "排程資料流程" }] },
    { icon: "code", title: { en: "Programming & Automation", zh: "程式與自動化" },
      text: { en: "Python scripts for extraction, transformation, export and automation.", zh: "以 Python 進行資料擷取、轉換、匯出與自動化。" },
      items: ["Python", "pandas", "pyodbc", "requests", "Tableau Hyper API", "REST APIs", "Git / GitHub"] },
    { icon: "chart", title: { en: "Analytics & BI", zh: "分析與商業智慧" },
      text: { en: "Dashboards and the datasets behind them.", zh: "儀表板以及其背後的資料集。" },
      items: ["Tableau", "Tableau Server / Cloud", "Looker Studio", { en: "Power BI (foundational DAX)", zh: "Power BI（基礎 DAX）" },
              "Excel", "Power Query", { en: "Pivot tables", zh: "樞紐分析表" }, "XLOOKUP"] },
    { icon: "app", title: { en: "Apps & Data Platforms", zh: "應用與資料平台" },
      text: { en: "Interactive data apps and analytics platforms.", zh: "互動式資料應用與分析平台。" },
      items: ["Streamlit", "Plotly", "GA4", { en: "BigQuery (foundational)", zh: "BigQuery（基礎）" }] },
  ],
  learning: {
    title: { en: "Currently learning", zh: "持續學習中" },
    note: { en: "Learning interests — not production experience.", zh: "學習中的技術，尚非正式工作經驗。" },
    items: ["Airflow", "Docker", "Kubernetes", "Spark", "PostgreSQL"],
  },

  /* ---------------------------------------------------------------- */
  /* EDUCATION & CERTIFICATIONS                                        */
  /* ---------------------------------------------------------------- */
  education: [
    { degree: { en: "Bachelor's Degree, International Trade", zh: "國際貿易系 學士" },
      school: { en: "Overseas Chinese University", zh: "僑光科技大學" },
      period: "" },   // e.g. "2014 – 2018"
  ],
  // Verify exact titles and add credential links (url) before publishing.
  certifications: [
    { name: { en: "TOEIC — Score 815", zh: "多益測驗 — 815 分" }, issuer: "ETS", date: "", url: "" },
    { name: { en: "Google Data Analytics", zh: "Google Data Analytics 資料分析證照" }, issuer: "Google", date: "2025",
      badge: "assets/images/badges/google-data-analytics.jpg",
      url: "" },   // paste your Coursera / Credly verification link here,
    { name: { en: "Tableau Desktop Foundations", zh: "Tableau Desktop Foundations" }, issuer: "Tableau", date: "2025",
      badge: "assets/images/badges/tableau-desktop-foundations.jpg",
      url: "" },   // paste your Credly / Trailhead verification link here,
  ],

  /* ---------------------------------------------------------------- */
  /* INTERFACE TEXT (menus, buttons, headings)                         */
  /* ---------------------------------------------------------------- */
  ui: {
    en: {
      skip: "Skip to content",
      nav: { about: "About", projects: "Projects", experience: "Experience", skills: "Skills", contact: "Contact", resume: "Résumé", menu: "Menu" },
      hero: { cta1: "View Projects", demo: "Live Demo", resume: "Résumé", open: "Open to work", recent: "Most recent role", live: "Live app", stack: "Core stack" },
      about: { eyebrow: "About", title: "Operations background. Engineering mindset.", facts: "At a glance" },
      exp: { focus: "Core work areas", stack: "Tools used" },
      creds2: { verify: "Verify credential", issued: "Issued" },
      workflow: { eyebrow: "How I work", title: "From raw data to business decisions", lead: "The stages of the data workflow I work across, and the tools I have used at each one." },
      projects: {
        eyebrow: "Projects", title: "Selected work", lead: "One deployed data application, plus analytics projects built on SQL, Tableau and Looker Studio.",
        featured: "Featured project", demo: "Live Demo", source: "Source Code", caseStudy: "Read case study", details: "View details",
        objective: "Business objective", stack: "Tech stack", flow: "Data flow", problem: "Business problem", objectives: "Objectives",
        solution: "Implementation", architecture: "Technical architecture", features: "Key features", screenshots: "Application screenshots",
        limitations: "Limitations", future: "Next improvements", close: "Close",
      },
      building: { eyebrow: "In progress", title: "Currently building", learning: "Learning next", learningNote: "Learning interests, not production experience." },
      experience: { eyebrow: "Career", title: "Experience", lead: "Data engineering first, built on years of trade and e-commerce operations.", earlier: "Earlier career" },
      skills: { eyebrow: "Toolkit", title: "Technical skills", lead: "Grouped by how I use them. Only tools I have worked with are listed here." },
      creds: { eyebrow: "Credentials", title: "Education & certifications", education: "Education", certification: "Certification", view: "View credential" },
      contact: { eyebrow: "Contact", title: "Let's work together.", lead: "Open to Data Engineer, Data Analyst and BI roles in Taipei / New Taipei or remote.",
                 email: "Email me", linkedin: "LinkedIn", github: "GitHub", resume: "Résumé", view: "View résumé",
                 phEmail: "your.email@example.com", phLinkedin: "LinkedIn URL", phGithub: "GitHub URL", phResume: "Résumé link" },
      footer: { built: "Built with HTML, CSS & JavaScript · Hosted on GitHub Pages", top: "Back to top" },
      draft: { badge: "items to confirm", tip: "Draft — confirm or replace in content.js" },
      lightbox: { close: "Close", prev: "Previous", next: "Next" },
    },
    zh: {
      skip: "跳至主要內容",
      nav: { about: "關於我", projects: "專案", experience: "經歷", skills: "技能", contact: "聯絡", resume: "履歷", menu: "選單" },
      hero: { cta1: "查看專案", demo: "線上展示", resume: "履歷", open: "開放求職中", recent: "最近職務", live: "線上應用", stack: "核心技能" },
      about: { eyebrow: "關於我", title: "營運背景，工程思維。", facts: "快速了解" },
      exp: { focus: "核心工作領域", stack: "使用工具" },
      creds2: { verify: "驗證證照", issued: "取得" },
      workflow: { eyebrow: "工作方式", title: "從原始資料到商業決策", lead: "我參與過的資料流程各階段，以及在每個階段實際使用過的工具。" },
      projects: {
        eyebrow: "專案", title: "精選作品", lead: "一個已上線的資料應用程式，以及運用 SQL、Tableau 與 Looker Studio 完成的分析專案。",
        featured: "精選專案", demo: "線上展示", source: "原始碼", caseStudy: "閱讀完整案例", details: "查看細節",
        objective: "商業目標", stack: "技術組合", flow: "資料流程", problem: "商業問題", objectives: "專案目標",
        solution: "實作方式", architecture: "技術架構", features: "主要功能", screenshots: "畫面截圖",
        limitations: "限制", future: "下一步改進", close: "關閉",
      },
      building: { eyebrow: "進行中", title: "正在建置", learning: "持續學習", learningNote: "學習中的技術，尚非正式工作經驗。" },
      experience: { eyebrow: "職涯", title: "工作經歷", lead: "以資料工程為主軸，奠基於多年貿易與電商營運經驗。", earlier: "早期經歷" },
      skills: { eyebrow: "工具", title: "技術能力", lead: "依實際使用方式分類，只列出實際使用過的工具。" },
      creds: { eyebrow: "學歷證照", title: "學歷與證照", education: "學歷", certification: "證照", view: "查看證照" },
      contact: { eyebrow: "聯絡", title: "期待與你合作。", lead: "歡迎台北／新北或遠端的資料工程師、資料分析師與 BI 職缺洽詢。",
                 email: "寄信給我", linkedin: "LinkedIn", github: "GitHub", resume: "履歷", view: "查看履歷",
                 phEmail: "your.email@example.com", phLinkedin: "LinkedIn 網址", phGithub: "GitHub 網址", phResume: "履歷連結" },
      footer: { built: "以 HTML、CSS 與 JavaScript 打造 · 架設於 GitHub Pages", top: "回到頂端" },
      draft: { badge: "項待確認", tip: "草稿 — 請在 content.js 確認或替換" },
      lightbox: { close: "關閉", prev: "上一張", next: "下一張" },
    },
  },
};
