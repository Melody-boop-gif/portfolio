/* =====================================================================
   script.js — renders content.js into the page: language switching,
   navigation, project modals, screenshot viewer and animations.
   You should not need to edit this file to update your information.
   ===================================================================== */
(() => {
  "use strict";

  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const showDraft = !!S.showDraftMarkers;

  /* ---------------- Language ---------------- */
  const LANGS = ["en", "zh"];
  const store = {
    get() { try { return localStorage.getItem("lang"); } catch { return null; } },
    set(v) { try { localStorage.setItem("lang", v); } catch { /* ignore */ } },
  };
  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = LANGS.includes(urlLang) ? urlLang : LANGS.includes(store.get()) ? store.get() : "en";

  /* ---------------- Helpers ---------------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
  const tr = (v) => (isObj(v) ? (v[lang] ?? v.en ?? "") : (v ?? ""));
  const isDraft = (v) => isObj(v) && v.todo;
  const ui = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), S.ui[lang]) ?? "";
  const T = (v) => {
    const s = esc(tr(v));
    return isDraft(v) && showDraft ? `<span class="draft" title="${esc(ui("draft.tip"))}">${s}</span>` : s;
  };
  const has = (v) => (typeof v === "string" ? v.trim() !== "" : !!v);
  const isUrl = (u) => /^https?:/i.test(u);
  const ext = (u) => (isUrl(u) ? ' target="_blank" rel="noopener noreferrer"' : "");
  const pretty = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const draftCls = (v) => (isDraft(v) && showDraft ? " draft" : "");

  /* ---------------- Images: only render files that really exist ---------------- */
  const okImages = new Set();
  function probe(src) {
    return new Promise((res) => {
      if (!has(src)) return res();
      const img = new Image();
      img.onload = () => { okImages.add(src); res(); };
      img.onerror = () => res();
      img.src = src;
    });
  }
  const imgOk = (src) => has(src) && okImages.has(src);
  const shots = () => S.featured.screenshots.filter((s) => imgOk(s.src));

  /* ---------------- Icons ---------------- */
  const ICONS = {
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    code: '<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m13.5 5-3 14"/>',
    flow: '<rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="15" width="6" height="6" rx="1.5"/><path d="M6 9v3a3 3 0 0 0 3 3h6"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-6"/>',
    app: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18"/><path d="M7 13h4M7 16h7"/>',
    cloud: '<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5Z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 19h16"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    ext: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.6v.1M12 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M12 10.5V16"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    school: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
    pin: '<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
    hammer: '<path d="m15 12-8.5 8.5a2.1 2.1 0 0 1-3-3L12 9"/><path d="M17.6 6.4 20 9l-3 3-6-6 3-3 2.6 2.4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18.5 14.5a6.5 6.5 0 0 1 3 5.5"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5Z"/><path d="M4 21.5V4.5"/>',
  };
  const icon = (name, cls = "") => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  const chips = (items, cls = "") => (items && items.length ? `<ul class="chips">${items.map((i) => `<li class="chip ${cls}">${T(i)}</li>`).join("")}</ul>` : "");
  const head = (id, key, lead = true) => `
    <header class="section-head reveal">
      <div><span class="eyebrow">${esc(ui(key + ".eyebrow"))}</span><h2 id="${id}-title">${esc(ui(key + ".title"))}</h2></div>
      ${lead && ui(key + ".lead") ? `<p>${esc(ui(key + ".lead"))}</p>` : ""}
    </header>`;
  const resumeHref = () => tr(S.profile.resume);

  /* ================= RENDERERS ================= */
  function renderStatic() {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    $$("[data-i18n]").forEach((el) => { el.textContent = ui(el.dataset.i18n); });
    $("#brand").textContent = S.profile.wordmark;
    $("#navToggle").setAttribute("aria-label", ui("nav.menu"));
    $$("#langSwitch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $(".modal__close").setAttribute("aria-label", ui("projects.close"));
    $$("#lightbox [data-lb]").forEach((b) => b.setAttribute("aria-label", ui("lightbox." + b.dataset.lb)));
    const r = resumeHref(), nr = $("#navResume");
    nr.href = has(r) ? r : "#contact";
    nr.toggleAttribute("target", isUrl(r)); if (isUrl(r)) { nr.target = "_blank"; nr.rel = "noopener noreferrer"; }
    document.title = `${tr(S.profile.name)} — ${tr(S.profile.role)}`;
  }

  function socials(cls = "icon-btn") {
    const p = S.profile, out = [];
    if (has(p.linkedin)) out.push(`<a class="${cls}" href="${esc(p.linkedin)}"${ext(p.linkedin)} aria-label="LinkedIn">${icon("linkedin")}</a>`);
    if (has(p.github)) out.push(`<a class="${cls}" href="${esc(p.github)}"${ext(p.github)} aria-label="GitHub">${icon("github")}</a>`);
    if (has(p.email)) out.push(`<a class="${cls}" href="mailto:${esc(p.email)}" aria-label="Email">${icon("mail")}</a>`);
    return out.join("");
  }

  function renderHero() {
    const h = S.hero, p = S.profile, f = S.featured, job = S.experience.find((j) => j.highlight) || S.experience[0];
    let title = esc(tr(h.title));
    const hl = esc(tr(h.highlight));
    if (hl && title.includes(hl)) title = title.replace(hl, `<span class="grad-text">${hl}</span>`);
    const resume = resumeHref();
    const hello = lang === "zh" ? `你好，我是 <b>${T(p.name)}</b>` : `Hi, I'm <b>${T(p.name)}</b>`;
    $("#hero").innerHTML = `
      <div class="hero__grid">
        <div>
          <span class="pill pill--status reveal"><span class="dot dot--live"></span>${T(h.status)}</span>
          <p class="hero__hello reveal" style="--d:.04s">${hello} · ${T(p.role)}</p>
          <h1 class="reveal" style="--d:.08s">${title}</h1>
          <p class="hero__intro reveal" style="--d:.12s">${T(h.intro)}</p>
          <div class="hero__ctas reveal" style="--d:.16s">
            <a class="btn btn--primary" href="#projects">${esc(ui("hero.cta1"))}${icon("arrow", "icon--move")}</a>
            ${has(f.liveDemo) ? `<a class="btn btn--ghost" href="${esc(f.liveDemo)}"${ext(f.liveDemo)}>${icon("app")}${esc(ui("hero.demo"))}</a>` : ""}
            ${has(resume) ? `<a class="btn btn--ghost" href="${esc(resume)}"${isUrl(resume) ? ext(resume) : " download"}>${icon("file")}${esc(ui("hero.resume"))}</a>` : ""}
          </div>
          <div class="hero__socials reveal" style="--d:.2s"><small>${icon("pin")} ${T(p.location)}</small>${socials()}</div>
        </div>

        <div class="portrait reveal" style="--d:.1s">
          ${imgOk(p.photo) ? `<div class="portrait__frame"><img class="portrait__img" src="${esc(p.photo)}" alt="${esc(tr(p.name))}"></div>` : ""}
          ${job ? `<div class="float float--role"><span class="card__icon">${icon("briefcase")}</span><div><span>${esc(ui("hero.recent"))}</span><b>${T(job.role)}</b></div></div>` : ""}
          ${has(f.liveDemo) ? `<a class="float float--live" href="${esc(f.liveDemo)}"${ext(f.liveDemo)}><span class="dot dot--live"></span><div><b>${T(f.title)}</b><span>${esc(ui("hero.live"))} ${icon("ext")}</span></div></a>` : ""}
        </div>
      </div>
      <div class="stackbar reveal" style="--d:.24s">
        <span class="card-label">${esc(ui("hero.stack"))}</span>
        ${chips(["SQL Server", "T-SQL", "Python", "pandas", "ETL", "Tableau", "Power BI", "Looker Studio", "Streamlit"], "chip--blue")}
      </div>`;
  }

  function renderAbout() {
    const a = S.about;
    $("#aboutContent").innerHTML = `
      <div class="about">
        <div class="reveal">
          <span class="eyebrow">${esc(ui("about.eyebrow"))}</span>
          <h2 id="about-title">${esc(ui("about.title"))}</h2>
          ${a.quote ? `<p class="quote">${T(a.quote)}</p>` : ""}
          <div class="about__text">${a.paragraphs.map((p) => `<p>${T(p)}</p>`).join("")}</div>
        </div>
        <div class="about-panel reveal" style="--d:.1s">
          <dl>${a.facts.map((f) => `<div><dt>${T(f.label)}</dt><dd>${T(f.value)}</dd></div>`).join("")}</dl>
          <div class="about-panel__domain"><span class="card-label">${T(a.domain.title)}</span>${chips(a.domain.items)}</div>
        </div>
      </div>`;
  }

  function renderWorkflow() {
    $("#workflowContent").innerHTML = `
      ${head("workflow", "workflow")}
      <ol class="flow">
        <span class="flow__line" aria-hidden="true"></span>
        ${S.workflow.map((s, i) => `
          <li class="step reveal" style="--d:${i * 0.06}s">
            <div class="step__top"><span class="card__icon">${icon(s.icon)}</span><span class="step__num">0${i + 1}</span></div>
            <h3>${T(s.title)}</h3>
            <p>${T(s.text)}</p>
            ${chips(s.tools, "chip--mono")}
          </li>`).join("")}
      </ol>`;
  }

  function linkBtn(val, label, iconName, cls) {
    const href = tr(val);
    if (!has(href) || (isDraft(val) && !showDraft)) return "";
    return `<a class="btn ${cls}${draftCls(val)}" href="${esc(href)}"${ext(href)}>${icon(iconName)}${esc(label)}${icon("ext", "icon--ext")}</a>`;
  }

  function renderProjects() {
    const f = S.featured, list = shots();
    const screens = list.length ? `
      <div class="feature__screens">
        <span class="card-label">${esc(ui("projects.screenshots"))}</span>
        <div class="browser">
          <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(pretty(tr(f.liveDemo) || ""))}</span></div>
          <button class="shot-main" type="button" data-shot="0" aria-label="${esc(tr(list[0].caption))}"><img src="${esc(list[0].src)}" alt="${esc(tr(list[0].alt || list[0].caption))}"></button>
        </div>
        ${list.length > 1 ? `<div class="thumbs">${list.slice(1).map((s, i) => `<button type="button" data-shot="${i + 1}" aria-label="${esc(tr(s.caption))}"><img src="${esc(s.src)}" alt="${esc(tr(s.alt || s.caption))}" loading="lazy"></button>`).join("")}</div>` : ""}
      </div>` : "";

    const cards = S.projects.map((p, i) => `
      <article class="card card--hover project reveal" style="--d:${(i % 2) * 0.08}s">
        ${imgOk(p.image) ? `<div class="project__media"><img src="${esc(p.image)}" alt="${esc(tr(p.title))}" loading="lazy"></div>` : ""}
        <div class="project__body">
          <span class="project__meta">${esc(p.number)} · ${T(p.status)}</span>
          <h3>${T(p.title)}</h3>
          <p>${T(p.summary)}</p>
          ${chips(p.tags, "chip--mono")}
          <div class="project__foot">
            <button class="project__btn" type="button" data-project="${i}">${esc(ui("projects.details"))}${icon("arrow")}</button>
            ${has(p.link) ? `<a class="project__ext" href="${esc(p.link)}"${ext(p.link)}>${T(p.linkLabel)}${icon("ext")}</a>` : ""}
          </div>
        </div>
      </article>`).join("");

    $("#projectsContent").innerHTML = `
      ${head("projects", "projects")}
      <article class="feature reveal" aria-labelledby="feature-title">
        <div class="feature__head">
          <div>
            <div class="feature__top">
              <span class="pill pill--dark"><span class="dot dot--live"></span>${esc(ui("projects.featured"))}</span>
              <span class="pill pill--dark">${T(f.status)}</span>
            </div>
            <h3 id="feature-title">${T(f.title)}</h3>
            <p class="feature__summary">${T(f.summary)}</p>
            <div class="feature__ctas">
              ${linkBtn(f.liveDemo, ui("projects.demo"), "app", "btn--primary")}
              <button class="btn btn--glass" type="button" data-project="featured">${esc(ui("projects.caseStudy"))}${icon("arrow", "icon--move")}</button>
              ${linkBtn(f.source, ui("projects.source"), "github", "btn--glass")}
            </div>
          </div>
          <div class="feature__side">
            <div class="objective-box"><span class="card-label">${esc(ui("projects.objective"))}</span><p>${T(f.objectives[0].text)}</p></div>
            <div class="feature__stats">${f.highlights.map((s) => `<div class="stat"><b>${T(s.value)}</b><span>${T(s.label)}</span></div>`).join("")}</div>
            <div><span class="card-label">${esc(ui("projects.stack"))}</span>${chips(f.stack, "chip--mono chip--dark")}</div>
          </div>
        </div>
        ${screens}
        <div class="feature__flow">
          <span class="card-label">${esc(ui("projects.architecture"))}</span>
          <ol class="arch-row" style="--n:${f.architecture.length}">${f.architecture.map((n) => `
            <li class="arch-node"><span class="arch-node__icon">${icon(n.icon)}</span><div><b>${T(n.title)}</b><span>${T(n.detail)}</span></div></li>`).join("")}
          </ol>
          ${f.architectureNote && (showDraft || !isDraft(f.architectureNote)) ? `<p class="arch-note">${T(f.architectureNote)}</p>` : ""}
        </div>
      </article>
      <div class="projects-grid">${cards}</div>`;
  }

  function renderBuilding() {
    const b = S.building || [], l = S.learning;
    const sec = $("#building");
    sec.hidden = !b.length && !(l && l.items.length);
    if (sec.hidden) return;
    $("#buildingContent").innerHTML = `
      <div class="buildbar reveal" aria-labelledby="building-title">
        <span class="buildbar__label" id="building-title">${icon("hammer")}${esc(ui("building.title"))}</span>
        ${b.map((p) => `
          <div class="buildbar__item">
            <span class="pill pill--planned">${T(p.status)}</span>
            <div><b>${T(p.title)}</b><p>${T(p.summary)}</p></div>
          </div>`).join("")}
        ${l && l.items.length ? `<div class="buildbar__learn" title="${esc(ui("building.learningNote"))}"><small>${esc(ui("building.learning"))}</small>${chips(l.items, "chip--mono chip--dashed")}</div>` : ""}
      </div>`;
  }

  function renderExperience() {
    const main = S.experience.filter((j) => j.highlight), rest = S.experience.filter((j) => !j.highlight);
    const company = (c) => (!has(tr(c)) || (isDraft(c) && !showDraft) ? "" : T(c));
    $("#experienceContent").innerHTML = `
      ${head("experience", "experience")}
      <div class="timeline">
        ${main.map((j) => `
          <div class="tl-item tl-item--main reveal">
            <article class="card job">
              <div class="job__head">
                <div><h3 class="job__role">${T(j.role)}</h3>${company(j.company) ? `<p class="job__company">${company(j.company)}</p>` : ""}</div>
                <span class="job__period">${T(j.period)}</span>
              </div>
              ${j.highlights ? `<div class="job__areas">${j.highlights.map((a) => `
                <section class="area">
                  <div class="area__head"><span class="card__icon">${icon(a.icon)}</span><h4>${T(a.title)}</h4></div>
                  <ul>${a.items.map((x) => `<li>${T(x)}</li>`).join("")}</ul>
                </section>`).join("")}</div>` : ""}
              ${j.tech && j.tech.length ? `<div class="job__stack"><span class="card-label">${esc(ui("exp.stack"))}</span>${chips(j.tech, "chip--mono chip--blue")}</div>` : ""}
            </article>
          </div>`).join("")}
        ${rest.length ? `<span class="tl-label reveal">${esc(ui("experience.earlier"))}</span>` : ""}
        ${rest.map((j, i) => `
          <div class="tl-item reveal" style="--d:${i * 0.05}s">
            <div class="card tl-row">
              <div><b>${T(j.role)}</b>${company(j.company) ? `<span>${company(j.company)}</span>` : ""}</div>
              <span class="job__period">${T(j.period)}</span>
            </div>
          </div>`).join("")}
      </div>`;
  }

  function renderSkills() {
    const n = S.skills.length;
    $("#skillsContent").innerHTML = `
      ${head("skills", "skills")}
      <div class="skills">${S.skills.map((g, i) => `
        <article class="card card--hover skill${i === 0 ? " skill--lead" : ""}${i === n - 1 && n === 4 ? " skill--wide" : ""} reveal" style="--d:${i * 0.06}s">
          <div class="skill__head"><span class="card__icon">${icon(g.icon)}</span><h3>${T(g.title)}</h3></div>
          ${g.text ? `<p>${T(g.text)}</p>` : ""}
          ${chips(g.items, "chip--mono")}
        </article>`).join("")}
      </div>`;
    $$(".skill").forEach((el) => el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`); el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }));
  }

  function renderCredentials() {
    const edu = S.education || [], certs = (S.certifications || []).filter((c) => showDraft || !isDraft(c.name));
    const sec = $("#credentials");
    sec.hidden = !edu.length && !certs.length;
    if (sec.hidden) return;
    const card = (visual, type, title, meta, url, i) => `
      <article class="card card--hover cred reveal" style="--d:${i * 0.06}s">
        ${visual}
        <span class="cred__type">${esc(type)}</span>
        <h3>${title}</h3>
        <span class="cred__meta">${meta}</span>
        ${has(url) ? `<a class="link" href="${esc(url)}"${ext(url)}>${esc(ui("creds2.verify"))}${icon("ext")}</a>` : ""}
      </article>`;
    $("#credentialsContent").innerHTML = `
      ${head("credentials", "creds", false)}
      <div class="creds">
        ${edu.map((e, i) => card(`<span class="card__icon">${icon("school")}</span>`, ui("creds.education"), T(e.degree), `${T(e.school)}${has(e.period) ? ` · ${esc(e.period)}` : ""}`, "", i)).join("")}
        ${certs.map((c, i) => card(imgOk(c.badge) ? `<img class="cred__badge" src="${esc(c.badge)}" alt="${esc(tr(c.name))} badge" loading="lazy">` : `<span class="card__icon">${icon("award")}</span>`,
          ui("creds.certification"), T(c.name), `${esc(c.issuer || "")}${has(c.date) ? ` · ${esc(ui("creds2.issued"))} ${esc(c.date)}` : ""}`, c.url, i + edu.length)).join("")}
      </div>`;
  }

  function renderContact() {
    const p = S.profile, r = resumeHref(), rows = [];
    const row = (href, iconName, label, value) => rows.push(`
      <a class="c-link" href="${esc(href)}"${ext(href)}>${icon(iconName)}<div><small>${esc(label)}</small><span>${esc(value)}</span></div>${icon("ext", "go")}</a>`);
    if (has(p.email)) row(`mailto:${p.email}`, "mail", ui("contact.email"), p.email);
    if (has(p.linkedin)) row(p.linkedin, "linkedin", ui("contact.linkedin"), pretty(p.linkedin).replace(/^linkedin\.com/, "linkedin.com"));
    if (has(p.github)) row(p.github, "github", ui("contact.github"), pretty(p.github));
    if (has(r)) row(r, "file", ui("contact.resume"), ui("contact.view"));
    $("#contactContent").innerHTML = `
      <div class="contact reveal">
        <div>
          <span class="eyebrow">${esc(ui("contact.eyebrow"))}</span>
          <h2 id="contact-title">${esc(ui("contact.title"))}</h2>
          <p class="contact__lead">${esc(ui("contact.lead"))}</p>
          ${has(p.email) ? `<div class="hero__ctas"><a class="btn btn--glass" href="mailto:${esc(p.email)}">${icon("mail")}${esc(p.email)}</a></div>` : ""}
        </div>
        <div class="contact__links">${rows.join("")}</div>
      </div>`;
    $("#footerContent").innerHTML = `
      <span>© ${new Date().getFullYear()} ${T(p.name)} · ${esc(ui("footer.built"))}</span>
      <a href="#top">${esc(ui("footer.top"))} ↑</a>`;
  }

  /* ---------------- Project modal ---------------- */
  const modal = $("#projectModal"), modalBody = $("#modalBody");
  let modalKey = null;

  function featuredModal() {
    const f = S.featured, list = shots();
    return `
      <header class="modal__hero">
        <span class="eyebrow">${esc(ui("projects.featured"))}</span>
        <h2 id="modalTitle">${T(f.title)}</h2>
        <p>${T(f.summary)}</p>
        ${chips(f.stack, "chip--mono")}
        <div class="modal__ctas">
          ${linkBtn(f.liveDemo, ui("projects.demo"), "app", "btn--primary")}
          ${linkBtn(f.source, ui("projects.source"), "github", "btn--ghost")}
        </div>
      </header>
      <div class="modal__content">
        <div class="m-two">
          <section class="m-block"><h3>${esc(ui("projects.problem"))}</h3><p>${T(f.problem)}</p></section>
          <section class="m-block"><h3>${esc(ui("projects.solution"))}</h3><p>${T(f.solution)}</p></section>
        </div>
        <section class="m-block"><h3>${esc(ui("projects.objectives"))}</h3>
          <div class="m-objectives">${f.objectives.map((o) => `<div class="m-obj"><b>${icon(o.icon)}${T(o.title)}</b><p>${T(o.text)}</p></div>`).join("")}</div>
        </section>
        <section class="m-block"><h3>${esc(ui("projects.architecture"))}</h3>
          <ol class="m-arch">${f.architecture.map((n, i) => `<li><span class="step-n">0${i + 1}</span><b>${T(n.title)}</b><span>${T(n.detail)}</span></li>`).join("")}</ol>
          ${f.architectureNote && (showDraft || !isDraft(f.architectureNote)) ? `<p class="m-note">${T(f.architectureNote)}</p>` : ""}
        </section>
        ${list.length ? `<section class="m-block"><h3>${esc(ui("projects.screenshots"))}</h3>
          <div class="m-gallery">${list.map((s, i) => `<figure><button type="button" data-shot="${i}"><img src="${esc(s.src)}" alt="${esc(tr(s.alt || s.caption))}" loading="lazy"></button><figcaption>${T(s.caption)}</figcaption></figure>`).join("")}</div>
        </section>` : ""}
        <section class="m-block"><h3>${esc(ui("projects.features"))}</h3><ul class="m-list">${f.features.map((x) => `<li>${T(x)}</li>`).join("")}</ul></section>
        <div class="m-two">
          <section class="m-block"><h3>${esc(ui("projects.limitations"))}</h3><ul class="m-list m-list--muted">${f.limitations.map((x) => `<li>${T(x)}</li>`).join("")}</ul></section>
          ${(() => { const fu = f.future.filter((x) => showDraft || !isDraft(x)); return fu.length ? `<section class="m-block"><h3>${esc(ui("projects.future"))}</h3><ul class="m-list m-list--muted">${fu.map((x) => `<li>${T(x)}</li>`).join("")}</ul></section>` : ""; })()}
        </div>
      </div>`;
  }

  function projectModal(p) {
    return `
      <header class="modal__hero">
        <span class="eyebrow">${esc(p.number)} · ${T(p.status)}</span>
        <h2 id="modalTitle">${T(p.title)}</h2>
        <p>${T(p.summary)}</p>
        ${chips(p.tags, "chip--mono")}
        ${has(p.link) ? `<div class="modal__ctas"><a class="btn btn--primary" href="${esc(p.link)}"${ext(p.link)}>${T(p.linkLabel)}${icon("ext", "icon--ext")}</a></div>` : ""}
      </header>
      <div class="modal__content">
        ${imgOk(p.image) ? `<button class="modal__img" type="button" data-img="${esc(p.image)}" data-cap="${esc(tr(p.title))}"><img src="${esc(p.image)}" alt="${esc(tr(p.title))}"></button>` : ""}
        ${(p.details || []).map((d) => `<section class="m-block"><h3>${T(d.label)}</h3>${d.list ? `<ul class="m-list">${d.list.map((x) => `<li>${T(x)}</li>`).join("")}</ul>` : `<p>${T(d.text)}</p>`}</section>`).join("")}
      </div>`;
  }

  function openModal(key, opener) {
    modalKey = key;
    modalBody.innerHTML = key === "featured" ? featuredModal() : projectModal(S.projects[+key]);
    modal._opener = opener || document.activeElement;
    if (!modal.open) modal.showModal();
    $(".modal__panel", modal).scrollTop = 0;
    document.body.style.overflow = "hidden";
    countDrafts();
  }
  function closeModal() { if (modal.open) modal.close(); }
  modal.addEventListener("close", () => { modalKey = null; document.body.style.overflow = ""; modal._opener?.focus?.(); countDrafts(); });
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest("[data-close]")) closeModal(); });

  /* ---------------- Lightbox ---------------- */
  const lb = $("#lightbox"), lbImg = $("#lightboxImg"), lbCap = $("#lightboxCap");
  let lbList = [], lbIndex = 0;
  function openLb(list, i) {
    lbList = list; lbIndex = (i + list.length) % list.length;
    const s = lbList[lbIndex];
    lbImg.src = s.src; lbImg.alt = s.cap; lbCap.textContent = s.cap;
    $$(".lightbox__prev, .lightbox__next", lb).forEach((b) => (b.hidden = lbList.length < 2));
    if (!lb.open) lb.showModal();
  }
  lb.addEventListener("click", (e) => {
    const act = e.target.closest("[data-lb]")?.dataset.lb;
    if (act === "close" || e.target === lb) lb.close();
    if (act === "prev") openLb(lbList, lbIndex - 1);
    if (act === "next") openLb(lbList, lbIndex + 1);
  });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") openLb(lbList, lbIndex - 1);
    if (e.key === "ArrowRight") openLb(lbList, lbIndex + 1);
  });

  document.addEventListener("click", (e) => {
    const pb = e.target.closest("[data-project]");
    if (pb) { openModal(pb.dataset.project, pb); return; }
    const sb = e.target.closest("[data-shot]");
    if (sb) { openLb(shots().map((s) => ({ src: s.src, cap: tr(s.caption) })), +sb.dataset.shot); return; }
    const ib = e.target.closest("[data-img]");
    if (ib) openLb([{ src: ib.dataset.img, cap: ib.dataset.cap }], 0);
  });

  /* ---------------- Draft badge ---------------- */
  let draftIndex = -1;
  const visibleDrafts = () => $$(".draft").filter((el) => !el.closest("[hidden]") && (modal.open ? modal.contains(el) : !modal.contains(el)));
  function countDrafts() {
    const badge = $("#draftBadge"), n = visibleDrafts().length;
    badge.hidden = !showDraft || !n || modal.open;
    if (!badge.hidden) { badge.innerHTML = `<b>${n}</b> ${esc(ui("draft.badge"))}`; badge.title = ui("draft.tip"); }
  }
  $("#draftBadge").addEventListener("click", () => {
    const list = visibleDrafts(); if (!list.length) return;
    draftIndex = (draftIndex + 1) % list.length;
    const el = list[draftIndex];
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    el.classList.remove("draft-flash"); void el.offsetWidth; el.classList.add("draft-flash");
  });

  /* ---------------- Reveal on scroll ---------------- */
  let revealObs;
  function setupReveal() {
    const els = $$(".reveal:not(.is-visible)");
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-visible")); return; }
    revealObs?.disconnect();
    revealObs = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); revealObs.unobserve(e.target); }
    }), { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    els.forEach((el) => revealObs.observe(el));
  }

  /* ---------------- Render all ---------------- */
  function renderAll(isSwitch) {
    renderStatic(); renderHero(); renderAbout(); renderWorkflow(); renderProjects();
    renderBuilding(); renderExperience(); renderSkills(); renderCredentials(); renderContact();
    if (isSwitch) $$(".reveal").forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 1.1) el.classList.add("is-visible"); });
    setupReveal(); observeSections(); countDrafts();
    if (modal.open && modalKey !== null) openModal(modalKey, modal._opener);
  }

  $$("#langSwitch button").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang; store.set(lang);
    const y = scrollY; renderAll(true); scrollTo(0, y);
  }));

  /* ---------------- Navigation ---------------- */
  const nav = $("#nav"), toggle = $("#navToggle"), links = $("#navLinks");
  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 10 || links.classList.contains("is-open"));
  addEventListener("scroll", onScroll, { passive: true });
  const closeMenu = () => { links.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); onScroll(); };
  toggle.addEventListener("click", () => {
    const open = !links.classList.contains("is-open");
    links.classList.toggle("is-open", open); toggle.setAttribute("aria-expanded", String(open)); onScroll();
  });
  links.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  let secObs;
  function observeSections() {
    secObs?.disconnect();
    const map = new Map($$("a", links).map((a) => [a.getAttribute("href").slice(1), a]));
    secObs = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const a = map.get(e.target.id);
      $$("a", links).forEach((x) => x.classList.toggle("is-active", x === a));
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => secObs.observe(s));
  }

  /* ---------------- Init: check which images exist, then render ---------------- */
  const srcs = [S.profile.photo, ...S.featured.screenshots.map((s) => s.src), ...S.projects.map((p) => p.image), ...(S.certifications || []).map((c) => c.badge)];
  Promise.all(srcs.map(probe)).then(() => { renderAll(false); onScroll(); });
})();
