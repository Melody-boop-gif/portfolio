# Melody Tsai — Data Engineer & Data Analyst Portfolio

A bilingual (English / 繁體中文) personal portfolio built with plain **HTML, CSS and JavaScript**.
No build step, no backend, no tracking, no API keys. It runs on **GitHub Pages** and can also be
opened directly from your computer by double-clicking `index.html`.

---

## 1. Project structure

```
portfolio/
├── index.html          Page skeleton (sections, header, pop-up windows). Rarely needs edits.
├── styles.css          All styling. Colours and fonts are variables at the top (:root).
├── script.js           Renders the content, language switch, menus, pop-ups, animations.
├── content.js          ★ ALL your text, links, projects, experience, skills and certifications (EN + 繁中).
├── assets/
│   ├── favicon.svg     Browser tab icon
│   ├── images/
│   │   ├── profile.jpg         Profile photo
│   │   ├── weather/            ★ Taiwan Weather Analytics screenshots go here (empty for now)
│   │   ├── projects/           Project dashboard images
│   │   └── badges/             Certification badge images
│   └── resume/                 Optional: put a résumé PDF here
├── .nojekyll           Tells GitHub Pages to serve the files as-is
├── .gitignore          Keeps private files (e.g. CLAUDE.md) out of Git
└── README.md
```

All paths are **relative** (e.g. `assets/images/profile.jpg`), so the site works both at
`https://<username>.github.io/` and at a project address such as `https://<username>.github.io/portfolio/`.

---

## 2. Preview on your computer

**Quickest:** double-click `index.html`. It opens in your browser and everything works.

**Recommended while editing (VS Code):**
1. Open the folder in VS Code (*File → Open Folder*).
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and choose **Open with Live Server**. The page refreshes every time you save.

Add `?lang=zh` to the address to open the Traditional Chinese version directly.

---

## 3. Before you publish — checklist

The site has a **draft mode** that highlights details still needing your confirmation
(yellow dotted underline, plus a counter badge in the bottom-left corner; click it to jump to each one).

1. Open `content.js` and search for `D(`. Each `D("…", "…")` is a draft value.
   When it's correct, change it to `{ en: "…", zh: "…" }`, or delete it.
   Current drafts: your display name, the most recent employer description and dates,
   the weather-app GitHub link, the "conceptual data flow" note, the weather-app future improvements
   and the screenshot captions.
2. Add the **weather-app screenshots** (see section 4).
3. Add **certification verification links** (`url: ""` under `certifications`), if you have them.
4. Add **earlier employer names** (`company: ""` under `experience`) only if you want them public.
   Empty values are hidden automatically.
5. Set `showDraftMarkers: false` near the top of `content.js`.
6. Preview again in both languages and in a narrow (phone-sized) window.

> Your email, LinkedIn, GitHub and résumé (Google Drive) links are already filled in from your
> Notion portfolio. They will be public once the site is published. Remove any you don't want shown.

---

## 4. How to update common things

Almost everything lives in **`content.js`**. Every text value has both languages:

```js
title: { en: "Taiwan Historical Weather Analytics", zh: "台灣歷史氣象分析" },
```

| What | Where |
|---|---|
| Email / LinkedIn / GitHub | `profile.email`, `profile.linkedin`, `profile.github` |
| Résumé | `profile.resume` (a Google Drive link, or a PDF path like `assets/resume/Melody_Tsai_Resume.pdf`) |
| Profile photo | Replace `assets/images/profile.jpg` (portrait, about 800×1000 px) |
| **Weather-app screenshots** | Save as `assets/images/weather/01-overview.png`, `02-temperature-trends.png`, `03-rainfall-comparison.png`, `04-seasonal-signals.png`. Edit captions in `featured.screenshots`. The first one becomes the large image |
| Weather-app links | `featured.liveDemo`, `featured.source` |
| Other projects | `projects` (title, summary, tags, `image`, `link`, `details`). Details open in a pop-up |
| Planned work | `building` (small "Currently building" bar) |
| Experience | `experience`. The job with `highlight: true` shows the four work areas in `highlights` |
| Skills | `skills` (demonstrated) and `learning` (kept separate on purpose) |
| Data workflow | `workflow` (6 stages and the tools used at each) |
| Certifications | `certifications` (`name`, `issuer`, `date`, `badge`, `url`) |
| Menu and button text | `ui.en` / `ui.zh` at the bottom of `content.js` |
| Colours / fonts | Variables at the top of `styles.css` |

**Images that don't exist are hidden automatically**, so you never get empty boxes.
Keep images under about 500 KB each. JPG or WEBP is best for screenshots.

---

## 5. Deploy to GitHub Pages (no command line needed)

1. Sign in to **github.com** and click **New repository**.
   - Name it `portfolio` (your site will be `https://<username>.github.io/portfolio/`),
     **or** name it `<username>.github.io` for the address `https://<username>.github.io/`.
   - Set it to **Public** and click **Create repository**.
2. On the new repository page, click **uploading an existing file**.
3. Unzip this package on your computer, open the folder, select **everything inside it**
   (`index.html`, `styles.css`, `script.js`, `content.js`, `assets`, `.nojekyll`, `.gitignore`, `README.md`)
   and drag it onto the upload area.
   > Upload the *contents* of the folder, so that `index.html` sits at the top level of the repository.
   > On macOS, files starting with a dot are hidden in Finder (press `Cmd + Shift + .` to show them).
   > `.nojekyll` is recommended but the site also works without it.
4. Click **Commit changes**.
5. Go to **Settings → Pages**. Under **Build and deployment**, choose **Source: Deploy from a branch**,
   **Branch: main**, folder **/ (root)**, then **Save**.
6. Wait 1–2 minutes and refresh the Pages settings page. Your live address appears at the top.

**To update later:** edit the file on your computer, then in the repository click
**Add file → Upload files**, drag the changed file(s) in and commit. Or click a file on GitHub,
then the ✏️ pencil icon, edit and commit. The site updates within a minute or two.

> **Privacy:** never upload `CLAUDE.md` or any file containing private notes, passwords or API keys.
> This package doesn't include any.

---

## 6. Accessibility & compatibility

- Semantic HTML landmarks, skip link, visible keyboard focus and alt text on images.
- Pop-up windows close with **Esc** and return focus to the button that opened them.
- Animations are turned off for visitors who enable *Reduce motion* on their device.
- Language choice is remembered in the browser (localStorage). Nothing else is stored.
- Fonts load from Google Fonts. Without internet, the site falls back to system fonts.

---

## 繁中快速說明

1. **本機預覽**：直接雙擊 `index.html`。
2. **修改內容**：只需編輯 `content.js`。搜尋 `D(` 找出所有待確認的內容。
3. **天氣 App 截圖**：存到 `assets/images/weather/`，檔名 `01-overview.png` 到 `04-seasonal-signals.png`。
4. **上線前**：把 `content.js` 開頭的 `showDraftMarkers` 改為 `false`。
5. **部署**：GitHub 建立公開 repository，選「uploading an existing file」，把資料夾**裡面的所有檔案**拖進去並 Commit，再到 Settings → Pages 選擇 main 分支、/ (root)，按 Save。
