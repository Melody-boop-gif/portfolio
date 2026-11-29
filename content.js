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
    name: D("Melody Tsai"),        // preferred public display name — confirm
    wordmark: "Melody Tsai",                       // short name in the top-left header
    role: "Data Engineer & Data Analyst",
    location: "Taipei, Taiwan",

    // Profile photo shown in the About section ("" to hide)
    photo: "assets/images/profile.jpg",

    // Leave "" to hide a link.
    email: "yijentsai76@gmail.com",
    linkedin: "https://www.linkedin.com/in/yi-jen-tsai-938903372/",
    github: "https://github.com/Melody-boop-gif",

    // Resume: a PDF inside assets/resume/ (e.g. "assets/resume/Melody_Tsai_Resume.pdf")
    // or an online link (Google Drive). Currently the Google Drive link from your Notion page.
    resume: "https://drive.google.com/file/d/1XMuqRAL_R0RRiwwljPmWR9kskjM1CrWz/view?usp=sharing",
  },

  /* ---------------------------------------------------------------- */
  /* HERO (top of page)                                                */
  /* ---------------------------------------------------------------- */
  hero: {
    status: "Open to Data Engineer, Data Analyst & BI roles · Taipei / New Taipei / Remote",
    title: "Turning complex data into reliable pipelines and actionable insights.",
    // word(s) in the title to highlight (must match exactly)
    highlight: "reliable pipelines",
    intro: "
I am a data engineer with hands-on experience in SQL Server, Python, data automation, and business intelligence, supported by a background in international trade and business operations.

My professional experience includes developing and maintaining stored procedures, automating data extraction, troubleshooting scheduled workflows, and validating data across multiple databases to support business reporting and customer analytics.

With a combination of technical skills and business knowledge, I focus on improving data reliability, streamlining workflows, and transforming data into meaningful business insights.

I am continuously expanding my knowledge of data engineering, data pipelines, and modern data technologies.",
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
    quote: "I bring an operations background into data engineering, so the pipelines I build stay close to the business questions they answer.",
    paragraphs: [
      "Before data, I spent years in customer service, international sales support and export operations, working daily with ERP, order fulfillment and e-commerce processes.",
      "Most recently, as a Junior Data Engineer in fashion e-commerce, I worked on SQL Server development, Python automation and the datasets behind Tableau and Power BI reporting.",
    ],
    facts: [
      { label: "Based in",  value: "Taipei, Taiwan" },
      { label: "Education",   value: "B.A. International Trade, Overseas Chinese University" },
      { label: "English", value: "TOEIC 815" },
      { label: "Target roles", value: "Data Engineer · Data Analyst · BI" },
    ],
    domain: {
      title: "Business domain knowledge",
      items: [
        "ERP",
        "Order fulfillment",
        "International trade",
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
    status: "Core application complete · ongoing refinements",
    title: "Taiwan Historical Weather Analytics",
    summary: "An interactive Streamlit application that turns historical temperature and rainfall data for 11 Taiwan city locations into trends and seasonal signals — built to help apparel retailers time seasonal launches with real weather patterns instead of calendar dates alone.",
    liveDemo: "https://taiwan-weather-analytics-dfjzsacmihbymrm68nvcnl.streamlit.app",
    source: D("https://github.com/Melody-boop-gif/taiwan-weather-analytics"),   // confirm this repository URL exists
    stack: ["Python", "Streamlit", "pandas", "Plotly", "Open-Meteo Archive API", "Streamlit Cloud"],
    highlights: [
      { value: "11", label: "Taiwan city locations" },
      { value: "Weekly · Monthly", label: "trend views" },
      { value: "Asia/Taipei", label: "timezone-aware data" },
    ],

    problem: "Apparel retailers often plan seasonal launches by calendar date, even when the actual weather arrives earlier or later than usual. A jacket launch timed for 'November' may land in a warm week. Historical weather patterns can support better timing for seasonal launches and merchandising decisions.",
    objectives: [
      { icon: "target", title: "Business objective",
        text: "Give merchandising and planning teams a historical weather reference for timing seasonal launches." },
      { icon: "flow", title: "Data objective",
        text: "Pull historical daily temperature and rainfall for 11 city locations into one consistent, Asia/Taipei-timezone dataset." },
      { icon: "chart", title: "Analytics objective",
        text: "Make year-over-year comparisons, weekly and monthly trends and seasonal temperature signals easy to explore." },
    ],
    solution: "A Taiwan-focused interactive web app built in Python. Historical observations are requested from the Open-Meteo Archive API, transformed and aggregated with pandas, visualised with Plotly and served through Streamlit. The app is deployed on Streamlit Cloud.",
    architecture: [
      { icon: "cloud", title: "Open-Meteo Archive API", detail: "Historical daily weather source" },
      { icon: "code",  title: "Python ingestion",             detail: "Requests per city & date range" },
      { icon: "flow",  title: "pandas transform",                 detail: "Cleaning, timezone, weekly / monthly aggregation" },
      { icon: "chart", title: "Plotly",                                detail: "Interactive trend & comparison charts" },
      { icon: "app",   title: "Streamlit app",                 detail: "Deployed on Streamlit Cloud" },
    ],
    architectureNote: D("Conceptual data flow — confirm against the source code before publishing."),
    features: [
      "Historical temperature and rainfall comparisons",
      "Weekly and monthly trend views",
      "Seasonal temperature signals",
      "11 city locations across Taiwan",
      "Asia/Taipei timezone handling",
      "Publicly deployed on Streamlit Cloud",
    ],
    limitations: [
      "Historical analysis only — the app does not forecast weather.",
      "Covers 11 city locations, not every region of Taiwan.",
      "Results depend on the coverage and accuracy of the Open-Meteo archive.",
      "Built as a planning aid; commercial impact has not been measured.",
    ],
    future: [
      D("Configurable seasonal thresholds, launch lead times and historical date ranges"),
      D("AI-assisted Q&A over the historical data (explored)"),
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
  building: [
    {
      status: "Planned",
      planned: true,
      title: "Data Engineering & Automation Case Study",
      summary: "A reproducible pipeline on public or synthetic data covering ingestion, transformation, SQL storage, scheduling, logging, validation and BI consumption.",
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
      company: D("Fashion e-commerce company"),   // employer name — only if approved
      period: D("2026"),                                 // exact dates — only if approved
      highlight: true,
      // Your verified responsibilities, grouped into four themes.
      highlights: [
        { icon: "db", title: "SQL Development",
          items: [
            "Developed and maintained SQL Server stored procedures for customer analytics, repurchase-rate analysis and retail reporting.",
            "Transformed data across multiple databases for operational and financial reporting.",
          ] },
        { icon: "bolt", title: "Data Automation",
          items: [
            "Developed Python scripts to automate Tableau data extraction, process Hyper files and export datasets to CSV.",
            "Supported scheduled data processing workflows and investigated job execution failures.",
          ] },
        { icon: "users", title: "Customer Analytics",
          items: [
            "Worked on customer segmentation, membership lifecycle analysis and channel-level reporting.",
            "Worked on GA4 product-view data ingestion and SKU / path normalization using Python and SQL.",
          ] },
        { icon: "shield", title: "Data Quality",
          items: [
            "Validated and reconciled data across databases, investigated data inconsistencies and validated reporting outputs.",
            "Prepared and maintained underlying datasets for Tableau and Power BI reporting, with a focus on analytics data quality.",
          ] },
      ],
      tech: ["SQL Server", "T-SQL", "Python", "pandas", "Tableau Hyper API", "Tableau", "Power BI", "GA4"],
    },
    {
      role: "Export Operations",
      company: "",   // add employer name when confirmed
      period: D("2023 – 2025"),
      bullets: [],
      tech: [],
    },
    {
      role: "International Sales Support",
      company: "",   // add employer name when confirmed
      period: D("2021 – 2022"),
      bullets: [],
      tech: [],
    },
    {
      role: "Customer Service",
      company: "",   // add employer name when confirmed
      period: D("2018 – 2021"),
      bullets: [],
      tech: [],
    },
  ],

  /* ---------------------------------------------------------------- */
  /* SKILLS (demonstrated)  +  LEARNING (kept separate)                */
  /* ---------------------------------------------------------------- */
  skills: [
    { icon: "db", title: "Data Engineering & SQL",
      text: "Stored procedures, reconciliation and scheduled workflows on SQL Server.",
      items: ["SQL Server", "T-SQL", "Stored procedures", "CTEs", "Window functions",
              "Joins & conditional logic", "Date logic",
              "Data validation & reconciliation", "Scheduled data workflows"] },
    { icon: "code", title: "Programming & Automation",
      text: "Python scripts for extraction, transformation, export and automation.",
      items: ["Python", "pandas", "pyodbc", "requests", "Tableau Hyper API", "REST APIs", "Git / GitHub"] },
    { icon: "chart", title: "Analytics & BI",
      text: "Dashboards and the datasets behind them.",
      items: ["Tableau", "Tableau Server / Cloud", "Looker Studio", "Power BI (foundational DAX)",
              "Excel", "Power Query", "Pivot tables", "XLOOKUP"] },
    { icon: "app", title: "Apps & Data Platforms",
      text: "Interactive data apps and analytics platforms.",
      items: ["Streamlit", "Plotly", "GA4", "BigQuery (foundational)"] },
  ],
  learning: {
    title: "Currently learning",
    note: "Learning interests — not production experience.",
    items: ["Airflow", "Docker", "Kubernetes", "Spark", "PostgreSQL"],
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
};
