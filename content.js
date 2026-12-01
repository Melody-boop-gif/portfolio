/* =====================================================================
   content.js — ALL personal information and project details live here.
   You normally only need to edit this file (plus add images / PDF).

   HOW VALUES WORK
   • Text values are plain strings:  "Your text"
   • D("English") = a DRAFT value that still needs your
     confirmation. While `showDraftMarkers: true`, drafts get an amber
     dashed outline and are counted in the badge at the bottom-left.
     Once a value is correct, change D("…") to "…".
   • Links / files left as "" (empty) are hidden on the public site.
     While draft markers are on, they appear as highlighted placeholders.

   BEFORE PUBLISHING
   1. Replace or remove every D(...)            (search this file for "D(")
   2. Fill in email / linkedin / github / resume
   3. Set showDraftMarkers to false
   ===================================================================== */

const D = (text) => ({ en: text, todo: true });

window.SITE = {
  showDraftMarkers: true,

  /* ---------------------------------------------------------------- */
  /* PROFILE & LINKS                                                   */
  /* ---------------------------------------------------------------- */
  profile: {
    name: "Yi-Jen Tsai",
    wordmark: "Yi-Jen Tsai",                       // short name in the top-left header
    role: "Data Engineer",
    location: "Taipei, Taiwan",

    // Profile photo shown in the About section ("" to hide)
    photo: "assets/images/profile.jpg",

    // Leave "" to hide a link.
    email: "yijentsai76@gmail.com",
    linkedin: "https://www.linkedin.com/in/yi-jen-tsai-938903372/",
    github: "https://github.com/Melody-boop-gif",

    // Resume: a PDF inside assets/resume/ (e.g. "assets/resume/Yi-Jen_Tsai_Resume.pdf")
    // or an online link (Google Drive). Currently the Google Drive link from your Notion page.
    resume: "https://drive.google.com/file/d/1XMuqRAL_R0RRiwwljPmWR9kskjM1CrWz/view?usp=sharing",
  },

  /* ---------------------------------------------------------------- */
  /* HERO (top of page)                                                */
  /* ---------------------------------------------------------------- */
  hero: {
    status: "Open to Data Engineer, Data Analyst & BI roles · Taipei / New Taipei / Remote",
    tagline: "Yi-Jen | Data Engineer",   // line above the big heading
    title: "Hi, I'm Yi-Jen",
    highlight: "Yi-Jen",
    intro: "I'm a data engineer working with SQL Server and Python. I build stored procedures, automate data extraction and validate data across databases, so the reports built on top of them can be trusted.",
    pillars: [
      { icon: "db",    title: "SQL Server",          text: "T-SQL · Stored procedures" },
      { icon: "code",  title: "Python",              text: "pandas · Automation" },
      { icon: "flow",  title: "ETL",                 text: "Validation · Reconciliation" },
      { icon: "chart", title: "Tableau · Power BI",  text: "Reporting datasets" },
    ],
  },

  /* ---------------------------------------------------------------- */
  /* ABOUT                                                             */
  /* ---------------------------------------------------------------- */
  about: {
    quote: "I focus on data workflows that are reliable, automated and easy to trust.",
    paragraphs: [
      "In my most recent role as a Junior Data Engineer in fashion e-commerce, I developed SQL Server stored procedures, automated Tableau data extraction with Python, and prepared reliable datasets for customer analytics and business reporting.",
      "Much of my work is making data trustworthy: reconciling numbers across databases, tracing why a report doesn't match its source, and fixing the logic upstream.",
      "Before moving into data, I worked in international trade operations, which gave me a practical sense of how the business uses its numbers.",
    ],
    facts: [
      { label: "Based in",  value: "Taipei, Taiwan" },
      { label: "Education",   value: "B.A. International Trade, Overseas Chinese University" },
      { label: "English", value: "TOEIC 815" },
      { label: "Target role", value: "Data Engineer" },
    ],
    domain: {
      title: "Business domain knowledge",
      items: [
        "ERP",
        "Order fulfillment",
        "E-commerce operations",
        "Retail & membership analytics",
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  /* PROJECTS                                                          */
  /* ---------------------------------------------------------------- */
  featured: {
    number: "01",
    status: "Deployed · ongoing refinements",
    title: "Taiwan Historical Weather Analytics",
    summary: "An interactive app that turns three years of daily temperature and rainfall for 22 cities and counties into season-change signals, year-over-year comparisons and monthly merchandise guidance, so apparel teams can time launches by real weather instead of the calendar.",
    liveDemo: "https://taiwan-weather-analytics-dfjzsacmihbymrm68nvcnl.streamlit.app",
    source: "https://github.com/Melody-boop-gif/taiwan-weather-analytics",
    stack: ["Python", "pandas", "Plotly", "Streamlit", "REST API"],
    highlights: [
      { value: "22", label: "cities & counties" },
      { value: "4", label: "seasons" },
    ],

    problem: "Apparel retailers often plan seasonal launches by calendar date, even when the actual weather arrives earlier or later than usual. A jacket launch timed for 'November' may land in a warm week. Historical weather patterns can support better timing for seasonal launches and merchandising decisions.",
    objectives: [
      { icon: "target", title: "Business objective",
        text: "Give merchandising and planning teams a weather-based reference for when to launch, push and stock each season's categories." },
      { icon: "flow", title: "Data objective",
        text: "Pull daily temperature and rainfall for 22 cities and counties since 2023 into one consistent, Asia/Taipei-timezone dataset." },
      { icon: "chart", title: "Analytics objective",
        text: "Detect season-change dates, compare each year against the historical average and translate temperature into product-mix guidance." },
    ],
    solution: "Daily temperature and rainfall are pulled from the Open-Meteo Archive API (ECMWF ERA5 reanalysis) and cached for six hours. pandas computes 7-day rolling means, monthly aggregates and year-over-year differences. A season signal is the first day the 7-day mean crosses a threshold and stays on that side for at least 5 of the next 7 days. Results are shown with Plotly in a bilingual Streamlit app, with an AI Q&A panel that answers from the computed metrics.",
    architecture: [
      { icon: "cloud", title: "Open-Meteo Archive API", detail: "ERA5 daily temperature & rainfall" },
      { icon: "code",  title: "Python ingestion",       detail: "Requests per city, cached for 6 hours" },
      { icon: "flow",  title: "pandas transform",       detail: "7-day means, season signals, YoY deltas" },
      { icon: "chart", title: "Plotly",                 detail: "Trend, comparison & timeline charts" },
      { icon: "app",   title: "Streamlit app",          detail: "Bilingual UI + AI Q&A on Streamlit Cloud" },
    ],
    architectureNote: "",
    features: [
      "Season-change signals for spring, summer, autumn and winter, with this year's dates against the historical average",
      "Last-30-day temperature, rainfall and rainy days compared with the same period last year",
      "Executive insight cards for campaign timing, rain gear and temperature extremes",
      "Weekly temperature range and rainfall trend, plus same-month year-over-year comparison",
      "Monthly temperature bands mapped to suggested apparel categories",
      "AI Q&A grounded in the computed metrics, with a daily usage cap",
    ],
    limitations: [
      "Historical analysis only: the app does not forecast weather, and this year's upcoming dates are estimates from past patterns.",
      "Uses one coordinate per city or county, so local variation within an area is not captured.",
      "Season thresholds are fixed temperature rules, not yet validated against sales data.",
      "Built as a planning aid; commercial impact has not been measured.",
    ],
    future: [
      D("Configurable seasonal thresholds, launch lead times and historical date ranges"),
      D("Current-weather panel alongside historical context (explored)"),
    ],
    // Save your REAL screenshots into assets/images/weather/ using these file names
    // (or change the names here). A missing file shows a placeholder frame in draft
    // mode and is hidden automatically on the public site.
    // The first screenshot is shown large; captions should describe what is on screen.
    screenshots: [
      { src: "assets/images/weather/01-overview.png",
        caption: D("App overview — city and date-range selection") },
      { src: "assets/images/weather/02-temperature-trends.png",
        caption: D("Weekly / monthly temperature trends") },
      { src: "assets/images/weather/03-rainfall-comparison.png",
        caption: D("Historical rainfall comparison") },
      { src: "assets/images/weather/04-seasonal-signals.png",
        caption: D("Seasonal temperature signals") },
    ],
  },

  // Other projects — shown as cards with an expandable case study.
  // image: screenshot in assets/images/projects/   link: live dashboard / repository
  projects: [
    {
      number: "02",
      status: "SQL · BI project",
      title: "Brazil E-Commerce Revenue Analysis",
      summary: "KPI dashboard analysing order performance and revenue drivers, built on SQL Server and Tableau.",
      tags: ["SQL Server", "Tableau"],
      image: "assets/images/projects/brazil-ecommerce.jpg",
      link: "https://github.com/Melody-boop-gif/brazil-ecommerce-sql-analysis",
      linkLabel: "View on GitHub",
      details: [
        { label: "Key analysis",
          list: [
            "Revenue validation between item-level and payment-level data",
            "KPI scorecard for order performance",
            "Product category revenue distribution",
            "Geographic sales insights",
          ] },
      ],
    },
    {
      number: "03",
      status: "Tableau dashboard",
      title: "Freelance Tech Job Market Dashboard",
      summary: "Interactive dashboard exploring how roles, skills, education paths and experience levels relate to freelance tech income.",
      tags: ["Tableau"],
      image: "assets/images/projects/freelance-tech.jpg",
      link: "https://public.tableau.com/app/profile/melody.tsai2764/viz/AnalyzeFreelanceTechJob/Intro?publish=yes",
      linkLabel: "Open on Tableau Public",
      details: [
        { label: "Key findings",
          list: [
            "Income grows roughly 2.5× from junior to senior level",
            "Four skills account for nearly half of the freelance talent distribution",
            "Experience appears to outweigh formal credentials",
            "Skill composition varies across roles; self-learning can contribute to income growth",
          ] },
        { label: "Data note",
          text: "The dataset is synthetically generated to simulate the global freelance tech market." },
      ],
    },
    {
      number: "04",
      status: "Tableau dashboard",
      title: "Chocolate Sales Performance",
      summary: "Sales performance and trends across countries from 2022 to 2024 — revenue, boxes shipped and top products by market.",
      tags: ["Tableau", "LOD"],
      image: "assets/images/projects/chocolate-sales.jpg",
      link: "https://public.tableau.com/views/ChocolateSales_17703478897170/Dashboard2",
      linkLabel: "Open on Tableau Public",
      details: [
        { label: "Key analysis",
          list: [
            "Total sales by country to compare market performance",
            "FIXED LOD calculations to find the top-selling product in each country",
            "Quarterly revenue trends for seasonal and year-over-year changes",
            "Area charts showing revenue evolution and growth patterns",
          ] },
        { label: "Result",
          text: "Product preferences vary significantly by country, and sales show clear seasonal fluctuations." },
      ],
    },
    {
      number: "05",
      status: "Looker Studio dashboard",
      title: "Coffee Shop Sales Dashboard",
      summary: "Interactive dashboard on a Kaggle dataset (Mar 2024 – Mar 2025): orders, revenue, top coffee items and consumption by time of day and weekday.",
      tags: ["Looker Studio"],
      image: "assets/images/projects/coffee-shop.jpg",
      link: "https://lookerstudio.google.com/u/0/reporting/c8364931-4be0-45c1-9b0d-82f3aa893777/page/p_3pmrctrgwd",
      linkLabel: "Open dashboard",
      details: [
        { label: "Purpose",
          text: "Identify sales peaks and the most popular products." },
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  /* CURRENTLY BUILDING (planned / in-progress work, kept separate)    */
  /* ---------------------------------------------------------------- */
  building: [],

  /* ---------------------------------------------------------------- */
  /* DATA ENGINEERING WORKFLOW — stages + tools you have actually used */
  /* ---------------------------------------------------------------- */
  workflow: [
    { icon: "download", title: "Ingestion",
      text: "Pull data from APIs, databases and analytics sources.",
      tools: ["Python", "requests", "REST APIs", "GA4"] },
    { icon: "flow", title: "Transformation",
      text: "Clean, reshape and aggregate data for analysis.",
      tools: ["pandas", "T-SQL", "CTEs", "Window functions"] },
    { icon: "shield", title: "Validation",
      text: "Reconcile sources and check outputs before they reach reports.",
      tools: ["Reconciliation", "Data quality checks"] },
    { icon: "db", title: "Storage",
      text: "Model and serve data from relational databases.",
      tools: ["SQL Server", "Stored procedures"] },
    { icon: "bolt", title: "Automation",
      text: "Script and schedule repeatable data jobs.",
      tools: ["Python scripts", "Scheduled workflows", "Tableau Hyper API"] },
    { icon: "chart", title: "Business Intelligence",
      text: "Deliver dashboards and apps people can act on.",
      tools: ["Tableau", "Power BI", "Looker Studio", "Streamlit"] },
  ],

  /* ---------------------------------------------------------------- */
  /* EXPERIENCE (newest first)                                         */
  /* ---------------------------------------------------------------- */
  experience: [
    {
      role: "Junior Data Engineer",
      company: "OB Design Bear INC.",
      period: "May 2026 – Nov 2026",
      highlight: true,
      // Your verified responsibilities, grouped into four themes.
      highlights: [
        { icon: "db", title: "SQL Development",
          items: [
            "Maintained SQL Server stored procedures and SQL Agent jobs feeding order, membership/CRM, P&L and inventory reports across five databases.",
            "Built procedures for RFM segmentation, VIP and birthday repurchase rates, and price-sensitivity member tags used in CRM outreach lists and Tableau dashboards.",
            "Updated routing, PIVOT and mapping logic across procedures when new stores opened, and fixed P&L logic that double-counted revenue for a duplicated department.",
          ] },
        { icon: "bolt", title: "Data Automation",
          items: [
            "Built new and maintained existing scheduled Python jobs that load store foot-traffic CSVs and Google Sheets sales targets into SQL Server.",
            "Automated Tableau Crosstab exports with Python and Playwright after finding that the REST API ignored date parameters, which Tableau applies through the browser session.",
            "Processed Tableau Hyper files and ingested GA4 product-view data with SKU / path normalization using Python and SQL.",
          ] },
        { icon: "shield", title: "Troubleshooting & Data Quality",
          items: [
            "Diagnosed failed or stalled scheduled jobs, e.g. traced a primary-key error to duplicate upstream member records and used DMVs to find Power BI sessions blocking the order pipeline.",
            "Reconciled Tableau and Power BI figures against SQL, fixing missing store returns, channel-mapping gaps and date misalignments.",
          ] },
        { icon: "chart", title: "BI Reporting",
          items: [
            "Maintained Power BI weekly and monthly store reports, adding new stores and features as the business changed.",
            "Prepared and maintained the underlying datasets for Tableau and Power BI reporting.",
          ] },
      ],
      tech: ["SQL Server", "T-SQL", "SQL Agent", "Python", "pandas", "Playwright", "Tableau Hyper API", "Tableau", "Power BI", "GA4"],
    },
    {
      role: "Foreign Sales Assistant",
      company: "FIGHTER INDUSTRIES INC.",
      period: "May 2023 – Jul 2025",
      bullets: [
        "Cut ordering lead time from one month to two weeks by analysing historical order and price data in Excel.",
        "Negotiated with key suppliers to hold prices, shorten lead times and improve quality.",
        "Prepared product samples for overseas clients.",
      ],
    },
    {
      role: "Foreign Sales Assistant",
      company: "Supertech Co., Ltd.",
      period: "Jul 2021 – Jan 2022",
      bullets: [
        "Handled daily ERP system operations and administrative tasks to support business processes.",
        "Processed orders, invoices and shipments while tracking payment schedules.",
        "Resolved overseas clients' machine issues through remote troubleshooting, step-by-step documentation and short videos.",
      ],
    },
    {
      role: "Customer Service Representative",
      company: "Trade-Van Co., Ltd.",
      period: "Mar 2018 – Jul 2021",
      bullets: [
        "Reduced the customer complaint rate by 20% by identifying common issues and resolving them faster.",
        "Guided users through company systems and resolved inquiries.",
        "Built the Q&A knowledge base.",
        "Collected customer issues and worked with engineers to improve the system.",
        "Managed monthly payment collection.",
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  /* SKILLS (demonstrated)  +  LEARNING (kept separate)                */
  /* ---------------------------------------------------------------- */
  skills: [],
  learning: {
    title: "Currently learning",
    note: "Learning interests — not production experience.",
    items: [],
  },

  /* ---------------------------------------------------------------- */
  /* EDUCATION & CERTIFICATIONS                                        */
  /* ---------------------------------------------------------------- */
  education: [
    { degree: "Bachelor's Degree, International Trade",
      school: "Overseas Chinese University",
      period: "" },   // e.g. "2014 – 2018"
  ],
  // Verify exact titles and add credential links (url) before publishing.
  certifications: [
    { name: "TOEIC — Score 815", issuer: "ETS", date: "", url: "" },
    { name: "Google Data Analytics", issuer: "Google", date: "2025",
      badge: "assets/images/badges/google-data-analytics.jpg",
      url: "" },   // paste your Coursera / Credly verification link here,
    { name: "Tableau Desktop Foundations", issuer: "Tableau", date: "2025",
      badge: "assets/images/badges/tableau-desktop-foundations.jpg",
      url: "" },   // paste your Credly / Trailhead verification link here,
  ],

  /* ---------------------------------------------------------------- */
  /* INTERFACE TEXT (menus, buttons, headings)                         */
  /* ---------------------------------------------------------------- */
  ui: {
    skip: "Skip to content",
    nav: { about: "About", projects: "Projects", experience: "Experience", skills: "Skills", contact: "Contact", resume: "Résumé", menu: "Menu" },
    hero: { cta1: "View Projects", demo: "Live Demo", resume: "Résumé", open: "Open to work", recent: "Most recent role", live: "Live app", stack: "Core stack" },
    about: { eyebrow: "About", title: "Reliable data, built for the business", facts: "At a glance" },
    exp: { focus: "Core work areas", stack: "Tools used" },
    creds2: { verify: "Verify credential", issued: "Issued" },
    workflow: { eyebrow: "How I work", title: "From raw data to business decisions", lead: "The stages of the data workflow I work across, and the tools I have used at each one." },
    projects: {
      eyebrow: "", title: "Projects", lead: "",
      featured: "Featured project", demo: "Live Demo", source: "Source Code", caseStudy: "Read case study", details: "View details",
      objective: "Business objective", stack: "Built with", flow: "Data flow", problem: "Business problem", objectives: "Objectives",
      solution: "Implementation", architecture: "Technical architecture", features: "Key features", screenshots: "Application screenshots",
      limitations: "Limitations", future: "Next improvements", close: "Close",
    },
    building: { eyebrow: "In progress", title: "Currently building", learning: "Learning next", learningNote: "Learning interests, not production experience." },
    experience: { eyebrow: "", title: "Experience", lead: "", earlier: "Earlier career" },
    skills: { eyebrow: "Toolkit", title: "Technical skills", lead: "Grouped by how I use them. Only tools I have worked with are listed here." },
    creds: { eyebrow: "Credentials", title: "Education & certifications", education: "Education", certification: "Certification", view: "View credential" },
    contact: { eyebrow: "Contact", title: "Let's work together.", lead: "",
               email: "Email me", linkedin: "LinkedIn", github: "GitHub", resume: "Résumé", view: "View résumé",
               phEmail: "your.email@example.com", phLinkedin: "LinkedIn URL", phGithub: "GitHub URL", phResume: "Résumé link" },
    footer: { built: "Built with HTML, CSS & JavaScript · Hosted on GitHub Pages", top: "Back to top" },
    draft: { badge: "items to confirm", tip: "Draft — confirm or replace in content.js" },
    lightbox: { close: "Close", prev: "Previous", next: "Next" },

  },
};
