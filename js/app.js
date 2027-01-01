/* NTB TOOLS — CLEAN CORPORATE SPA + BILINGUAL VI/EN + LIVE GOOGLE SHEET API */
(function () {
  "use strict";

  const CFG = window.NTB_CONFIG;
  const DATA = window.NTB_DATA;
  const I18N = window.NTB_I18N;

  const state = {
    lang: "vi",
    view: "overview",
    slide: 0,
    toolCat: "all",
    toolSearch: "",
    shareCat: "all",
    tutCat: "all",
    tutSearch: "",
    cycle: "yearly",
    serverStatus: "checking",
    appInfo: { revit: null, connector: null }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const validViews = ["overview", "tools", "consultant", "pricing", "downloads", "share", "tutorials", "contact", "account"];

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.vi[key] || key;
  const pick = (obj, field) => (state.lang === "en" && obj[`${field}_en`] !== undefined ? obj[`${field}_en`] : obj[field]);

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function toast(msg) {
    const c = $("#toastContainer");
    const d = document.createElement("div");
    d.className = "toast";
    d.textContent = msg;
    c.appendChild(d);
    setTimeout(() => d.remove(), 2600);
  }

  function normalizeDriveUrl(raw) {
    if (!raw) return "";
    const m = raw.trim().match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^&]*&)*id=)([a-zA-Z0-9_-]{15,})/);
    return m ? `https://drive.google.com/uc?export=download&confirm=t&id=${m[1]}` : raw.trim();
  }

  function ytEmbed(raw) {
    if (!raw) return "";
    const m = raw.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/);
    return m ? `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0` : "";
  }

  function updateServerBadge() {
    const dot = $("#serverStatusDot");
    const txt = $("#serverStatusText");
    if (state.serverStatus === "online") {
      dot.className = "status-dot online";
      txt.textContent = t("srvOnline");
    } else if (state.serverStatus === "offline") {
      dot.className = "status-dot warn";
      txt.textContent = t("srvOffline");
    } else {
      dot.className = "status-dot";
      txt.textContent = t("srvChecking");
    }
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");
    const descMeta = $('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", t("pageDesc"));

    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$("[data-i18n-ph]").forEach((el) => { el.setAttribute("placeholder", t(el.dataset.i18nPh)); });
    $$("#langSwitch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
    updateServerBadge();
  }

  function setLanguage(lang) {
    state.lang = lang === "en" ? "en" : "vi";
    try { localStorage.setItem("ntb_lang", state.lang); } catch {}
    applyStaticI18n();
    const liveAnn = state.lang === "vi" && state.appInfo.revit?.announcements?.length
      ? state.appInfo.revit.announcements
      : null;
    renderTicker(liveAnn);
    renderHomeGuidesPreview();
    renderToolChips();
    renderTools();
    renderTutorialChips();
    renderTutorials();
    renderPricing();
    renderFaqs();
    renderDownloads();
    renderShareChips();
    renderShare();
  }

  function navigate(view, opts = {}) {
    if (!validViews.includes(view)) view = "overview";
    state.view = view;

    $$(".view").forEach(v => v.classList.toggle("active", v.id === `view-${view}`));
    $$(".main_menu > li > a[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === view));
    $("#mobileMenu").classList.remove("open");

    if (opts.toolCat) {
      state.toolCat = opts.toolCat;
      renderToolChips();
      renderTools();
    }
    if (opts.accountTab) switchAccountTab(opts.accountTab);

    if (window.location.hash !== `#${view}`) history.replaceState(null, "", `#${view}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showSlide(idx) {
    const slides = $$(".hero-slide");
    const dots = $$(".slide-dots button");
    if (!slides.length) return;
    state.slide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === state.slide));
    dots.forEach((d, i) => d.classList.toggle("active", i === state.slide));
  }

  function renderTicker(items) {
    const fallback = state.lang === "en" && CFG.defaultAnnouncements_en ? CFG.defaultAnnouncements_en : CFG.defaultAnnouncements;
    const list = (items && items.length ? items : fallback).filter(Boolean);
    const full = list.concat(list);
    $("#tickerContent").innerHTML = full.map(item => `<span>${esc(item)}</span>`).join('<span class="ticker-sep">•</span>');
  }

  function renderHomeGuidesPreview() {
    const picks = [DATA.tutorials[0], DATA.tutorials[4], DATA.tutorials[8]].filter(Boolean);
    $("#homeGuidesPreview").innerHTML = picks.map(g => `
      <article class="item-card" data-open-tut="${esc(g.id)}">
        <div class="item-icon"><img src="${esc(g.icon)}" alt="" /></div>
        <div>
          <span class="guide-tag">${esc(pick(g, "badge"))} • ${esc(pick(g, "duration"))}</span>
          <h4>${esc(pick(g, "title"))}</h4>
          <p>${esc(pick(g, "subtitle"))}</p>
        </div>
      </article>
    `).join("");
  }

  function renderToolChips() {
    $("#toolCategoryChips").innerHTML = DATA.toolCategories
      .map(c => `<button class="chip ${state.toolCat === c.id ? "active" : ""}" data-tool-cat-chip="${esc(c.id)}">${esc(pick(c, "label"))}</button>`)
      .join("");
  }

  function renderTools() {
    const q = state.toolSearch.trim().toLowerCase();
    const list = DATA.toolsCatalog.filter(item => {
      if (state.toolCat !== "all" && item.category !== state.toolCat) return false;
      const desc = pick(item, "desc");
      if (q && !`${item.name} ${item.desc} ${item.desc_en || ""} ${item.enName}`.toLowerCase().includes(q)) return false;
      return Boolean(desc);
    });
    $("#toolsGrid").innerHTML = list.length
      ? list.map(item => `
          <article class="item-card" data-open-tool="${esc(item.id)}">
            <div class="item-icon"><img src="${esc(item.icon)}" alt="" loading="lazy" /></div>
            <div>
              <h4>${esc(item.name)}</h4>
              <p>${esc(pick(item, "desc"))}</p>
            </div>
          </article>
        `).join("")
      : `<div class="api-alert error" style="grid-column:1/-1;">${esc(t("noToolMatch"))} "${esc(state.toolSearch)}".</div>`;
  }

  function renderTutorialChips() {
    $("#tutorialCategoryChips").innerHTML = DATA.tutorialCategories
      .map(c => `<button class="chip ${state.tutCat === c.id ? "active" : ""}" data-tut-cat="${esc(c.id)}">${esc(pick(c, "label"))}</button>`)
      .join("");
  }

  function renderTutorials() {
    const q = state.tutSearch.trim().toLowerCase();
    const list = DATA.tutorials.filter(g => {
      if (state.tutCat !== "all" && g.category !== state.tutCat) return false;
      if (q) {
        const hay = `${g.title} ${g.title_en || ""} ${g.subtitle} ${g.subtitle_en || ""} ${(g.steps || []).join(" ")} ${(g.steps_en || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    $("#tutorialsGrid").innerHTML = list.length
      ? list.map(g => `
          <article class="item-card" data-open-tut="${esc(g.id)}">
            <div class="item-icon"><img src="${esc(g.icon)}" alt="" loading="lazy" /></div>
            <div>
              <span class="guide-tag">${esc(pick(g, "badge"))} • ${esc(pick(g, "duration"))}</span>
              <h4>${esc(pick(g, "title"))}</h4>
              <p>${esc(pick(g, "subtitle"))}</p>
            </div>
          </article>
        `).join("")
      : `<div class="api-alert error" style="grid-column:1/-1;">${esc(t("noTutMatch"))} "${esc(state.tutSearch)}".</div>`;
  }

  function openDetailModal({ title, subtitle, badge, icon, steps, youtubeUrl, previewImg, actionHtml }) {
    const yt = ytEmbed(youtubeUrl);
    const footerActions = actionHtml || `
      <button class="btn-dce-solid sm" id="modalRegBtn">${esc(t("btnTrial14"))}</button>
      <a class="btn-dce-outline sm" href="${esc(CFG.admin.zaloUrl)}" target="_blank" rel="noopener">Zalo: ${esc(CFG.admin.phoneDisplay)}</a>
    `;
    $("#detailModalBody").innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;padding-right:28px;">
        <div class="item-icon"><img src="${esc(icon)}" alt="" /></div>
        <div>
          <span class="guide-tag">${esc(badge)}</span>
          <h3 style="margin:0;font-size:18px;color:#222;">${esc(title)}</h3>
        </div>
      </div>
      ${yt ? `<iframe class="yt-frame" src="${esc(yt)}" allow="autoplay; encrypted-media" allowfullscreen></iframe>` : (previewImg ? `<div class="modal-preview"><img src="${esc(previewImg)}" alt="${esc(title)}" /></div>` : "")}
      <p style="margin:0 0 12px;color:#475569;font-size:13.5px;">${esc(subtitle)}</p>
      <strong style="font-size:12px;color:#1f5fa8;">${esc(t("modalStepsTitle"))}</strong>
      <ol class="modal-steps">${(steps || []).map(s => `<li>${esc(s)}</li>`).join("")}</ol>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        ${footerActions}
      </div>
    `;
    const regBtn = $("#modalRegBtn");
    if (regBtn) {
      regBtn.onclick = () => {
        closeDetailModal();
        navigate("account", { accountTab: "register" });
      };
    }
    $("#detailModal").classList.add("open");
    $("#detailModal").setAttribute("aria-hidden", "false");
  }

  function closeDetailModal() {
    $("#detailModal").classList.remove("open");
    $("#detailModal").setAttribute("aria-hidden", "true");
    $("#detailModalBody").innerHTML = "";
  }

  function renderPricing() {
    $("#pricingNoteText").textContent = pick(CFG, "pricingNote");
    $("#pricingGrid").innerHTML = CFG.pricing.map(p => {
      const pr = p.prices[state.cycle];
      const feats = pick(p, "features") || p.features;
      return `
        <article class="price-card ${p.featured ? "featured" : ""}">
          <span class="price-badge">${esc(pick(p, "badge"))}</span>
          <h3>${esc(pick(p, "name"))}</h3>
          <div class="price-amt">${esc(pick(pr, "amount"))} <span class="price-unit">${esc(pick(pr, "unit"))}</span></div>
          <div class="price-note">${esc(pick(pr, "note"))}</div>
          <ul class="price-list">${feats.slice(0, 4).map(f => `<li>${esc(f)}</li>`).join("")}</ul>
          ${p.ctaType === "zalo"
            ? `<a class="${p.featured ? "btn-dce-solid" : "btn-dce-outline"} sm" href="${esc(CFG.admin.zaloUrl)}" target="_blank" rel="noopener">${esc(pick(p, "ctaLabel"))}</a>`
            : `<button class="${p.featured ? "btn-dce-solid" : "btn-dce-outline"} sm" data-price-cta="${esc(p.ctaType)}">${esc(pick(p, "ctaLabel"))}</button>`}
        </article>
      `;
    }).join("");
  }

  function renderFaqs() {
    $("#faqList").innerHTML = DATA.faqs
      .map(f => `<div class="faq-item"><strong>${esc(pick(f, "q"))}</strong><span>${esc(pick(f, "a"))}</span></div>`)
      .join("");
  }

  function renderDownloads() {
    const card = (key, title, icon) => {
      const live = state.appInfo[key];
      const fb = CFG.fallbackDownloads[key];
      const ver = live?.latestVersion || fb.version;
      const dlUrl = normalizeDriveUrl(live?.downloadUrl || fb.url);
      const notes = state.lang === "en"
        ? (fb.notes_en || live?.releaseNotes || fb.notes)
        : (live?.releaseNotes || fb.notes);
      const isDrive = /drive\.google\.com/i.test(dlUrl);
      const dlBtn = !dlUrl
        ? `<a class="btn-dce-solid sm" href="${esc(CFG.admin.zaloUrl)}" target="_blank" rel="noopener">${esc(t("btnDlZalo"))}</a>`
        : isDrive
          ? `<a class="btn-dce-solid sm" href="${esc(dlUrl)}" target="_blank" rel="noopener">${esc(t("btnDlDrive"))}</a>`
          : `<a class="btn-dce-solid sm" href="${esc(dlUrl)}" download="${esc(fb.fileName)}">${esc(t("btnDlExe"))}</a>`;
      return `
        <article class="dl-card">
          <div class="dl-head">
            <img src="${esc(icon)}" alt="" />
            <div>
              <h3>${esc(title)}</h3>
              <div class="dl-meta">${esc(t("dlVerPrefix"))} ${esc(ver)} • ${esc(fb.sizeLabel)}</div>
            </div>
          </div>
          ${fb.previewImg ? `<div class="dl-preview"><img src="${esc(fb.previewImg)}" alt="${esc(title)}" /></div>` : ""}
          <p>${esc(notes)}</p>
          ${fb.sha256 ? `<div class="dl-sha" title="${esc(t("shaTitle"))}">SHA-256: ${esc(fb.sha256)}</div>` : ""}
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${dlBtn}
            <button class="btn-dce-outline sm" data-goto="account" data-account-tab="register">${esc(t("btnTrial14"))}</button>
          </div>
        </article>
      `;
    };
    $("#downloadsGrid").innerHTML =
      card("revit", "NTB TOOLS for Revit (2020–2027)", "assets/icons/SteelFrame.png") +
      card("connector", "NTB AI Connector Hub (2020–2027)", "assets/icons/McpServer.png");
  }

  function renderShareChips() {
    const el = $("#shareCategoryChips");
    if (!el || !DATA.shareCategories) return;
    el.innerHTML = DATA.shareCategories
      .map(c => `<button class="chip ${state.shareCat === c.id ? "active" : ""}" data-share-cat="${esc(c.id)}">${esc(pick(c, "label"))}</button>`)
      .join("");
  }

  function renderShare() {
    const el = $("#shareGrid");
    if (!el || !DATA.sharedTools) return;
    const list = DATA.sharedTools.filter(item => state.shareCat === "all" || item.category === state.shareCat);
    el.innerHTML = list.map(item => {
      const bullets = pick(item, "bullets") || [];
      return `
        <article class="dl-card share-card">
          <div class="dl-head">
            <img src="${esc(item.icon)}" alt="" />
            <div>
              <span class="share-badge">${esc(pick(item, "badge"))}</span>
              <h3>${esc(pick(item, "title"))}</h3>
              <div class="dl-meta">${esc(item.fileName)} • ${esc(pick(item, "meta"))}</div>
            </div>
          </div>
          ${item.previewImg ? `<div class="share-preview" data-open-share="${esc(item.id)}"><img src="${esc(item.previewImg)}" alt="${esc(pick(item, "title"))}" loading="lazy" /></div>` : ""}
          <p>${esc(pick(item, "summary"))}</p>
          <ul class="share-bullets">${bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>
          ${item.sha256 ? `<div class="dl-sha" title="${esc(t("shaTitle"))}">SHA-256: ${esc(item.sha256)}</div>` : ""}
          <div class="share-actions">
            <a class="btn-dce-solid sm" href="${esc(item.url)}" download="${esc(item.fileName)}">${esc(t("btnShareDl"))} (${esc(item.fileName)})</a>
            <button type="button" class="btn-dce-outline sm" data-open-share="${esc(item.id)}">${esc(t("btnShareGuide"))}</button>
          </div>
        </article>
      `;
    }).join("");
  }

  async function apiGet(params) {
    const res = await fetch(`${CFG.googleScriptUrl}?${new URLSearchParams(params).toString()}`, { method: "GET", redirect: "follow" });
    return JSON.parse(await res.text());
  }

  async function apiPost(payload) {
    const res = await fetch(CFG.googleScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow"
    });
    return JSON.parse(await res.text());
  }

  async function loadLiveAppInfo() {
    try {
      const [rev, conn] = await Promise.all([
        apiGet({ action: "appInfo", product: "revit" }),
        apiGet({ action: "appInfo", product: "connector" })
      ]);
      state.appInfo.revit = rev?.appInfoEndpoint ? rev : null;
      state.appInfo.connector = conn?.appInfoEndpoint ? conn : null;

      if (state.lang === "vi" && state.appInfo.revit?.announcements?.length) {
        renderTicker(state.appInfo.revit.announcements);
      }
      state.serverStatus = "online";
      updateServerBadge();
      renderDownloads();
    } catch {
      state.serverStatus = "offline";
      updateServerBadge();
      renderDownloads();
    }
  }

  function switchAccountTab(tab) {
    $$("#accountTabs button").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    $$(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `panel-${tab}`));
  }

  function showAlert(id, ok, msg) {
    const el = $(id);
    el.className = `api-alert ${ok ? "success" : "error"}`;
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  async function handleCheck(e) {
    e.preventDefault();
    const email = $("#checkEmail").value.trim().toLowerCase();
    const password = $("#checkPassword").value.trim();
    if (!email || !password) return;
    const btn = $("#btnCheckSubmit");
    btn.disabled = true;
    btn.textContent = t("btnChecking");
    try {
      const [revit, conn] = await Promise.all([
        apiPost({ action: "check", email, password, product: "revit" }),
        apiPost({ action: "check", email, password, product: "connector" })
      ]);
      const card = (name, d) => {
        const st = d.status || (d.success ? "ACTIVE" : "NOT_FOUND");
        const daysStr = typeof d.daysRemaining === "number" ? ` ${I18N[state.lang].daysLeftFmt(d.daysRemaining)}` : "";
        return `
          <div class="lic-box">
            <h4><span>${esc(name)}</span><span class="lic-status ${esc(st)}">${esc(st)}</span></h4>
            ${d.customer ? `<p><strong>${esc(t("lblCustomer"))}</strong> ${esc(d.customer)}</p>` : ""}
            ${d.plan ? `<p><strong>${esc(t("lblPlan"))}</strong> ${esc(d.plan)}</p>` : ""}
            ${d.expiry ? `<p><strong>${esc(t("lblExpiry"))}</strong> ${esc(d.expiry)}${esc(daysStr)}</p>` : ""}
            <p>${esc(d.message || "")}</p>
          </div>
        `;
      };
      $("#checkResults").innerHTML = card("NTB TOOLS Revit", revit) + card("NTB AI Connector Hub", conn);
    } catch (err) {
      $("#checkResults").innerHTML = `<div class="api-alert error full">${esc(err.message)}</div>`;
    } finally {
      btn.disabled = false;
      btn.textContent = t("btnCheck");
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    const name = $("#regName").value.trim();
    const phone = $("#regPhone").value.trim();
    const email = $("#regEmail").value.trim().toLowerCase();
    const password = $("#regPassword").value.trim();
    const wantRev = $("#regPkgRevit").checked;
    const wantCon = $("#regPkgConnector").checked;
    if (!wantRev && !wantCon) return showAlert("#registerResult", false, t("errSelectPkg"));

    const btn = $("#btnRegSubmit");
    btn.disabled = true;
    btn.textContent = t("btnRegBusy");
    try {
      const msgs = [];
      let ok = true;
      if (wantRev) {
        const r = await apiPost({ action: "register", email, password, name, phone, machineId: "", product: "revit" });
        msgs.push(`Revit: ${r.message}`);
        if (!r.success) ok = false;
      }
      if (wantCon) {
        const c = await apiPost({ action: "register", email, password, name, phone, machineId: "", product: "connector" });
        msgs.push(`AI Hub: ${c.message}`);
        if (!c.success) ok = false;
      }
      showAlert("#registerResult", ok, msgs.join(" | "));
      if (ok) { toast(t("toastTrialOk")); $("#checkEmail").value = email; $("#checkPassword").value = password; }
    } catch (err) {
      showAlert("#registerResult", false, err.message);
    } finally {
      btn.disabled = false;
      btn.textContent = t("btnRegSubmit");
    }
  }

  async function handleSendOtp() {
    const email = $("#otpEmail").value.trim().toLowerCase();
    const product = $("#otpPackage").value;
    if (!email) return showAlert("#resetResult", false, t("errNeedEmail"));
    const btn = $("#btnSendOtp");
    btn.disabled = true;
    try {
      const r = await apiGet({ action: "sendOtp", email, product });
      showAlert("#resetResult", Boolean(r.success), r.message || "");
    } catch (err) {
      showAlert("#resetResult", false, err.message);
    } finally {
      btn.disabled = false;
    }
  }

  async function handleReset(e) {
    e.preventDefault();
    const email = $("#otpEmail").value.trim().toLowerCase();
    const product = $("#otpPackage").value;
    const otp = $("#otpCode").value.trim();
    const newPassword = $("#otpNewPass").value.trim();
    if (!email || !otp || !newPassword) return showAlert("#resetResult", false, t("errNeedOtpFields"));
    const btn = $("#btnResetSubmit");
    btn.disabled = true;
    try {
      const r = await apiPost({ action: "resetPassword", email, otp, newPassword, product });
      showAlert("#resetResult", Boolean(r.success), r.message || "");
    } catch (err) {
      showAlert("#resetResult", false, err.message);
    } finally {
      btn.disabled = false;
    }
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const langBtn = e.target.closest("#langSwitch button[data-lang]");
      if (langBtn) {
        setLanguage(langBtn.dataset.lang);
        return;
      }

      const go = e.target.closest("[data-goto]");
      if (go) {
        e.preventDefault();
        navigate(go.dataset.goto, { toolCat: go.dataset.toolCat, accountTab: go.dataset.accountTab });
        return;
      }

      const nav = e.target.closest("[data-nav]");
      if (nav) {
        e.preventDefault();
        navigate(nav.dataset.nav);
        return;
      }

      const toolCard = e.target.closest("[data-open-tool]");
      if (toolCard) {
        const tool = DATA.toolsCatalog.find(x => x.id === toolCard.dataset.openTool);
        if (!tool) return;
        const guide = DATA.tutorials.find(g => g.id === tool.tutorialId);
        openDetailModal({
          title: tool.name,
          subtitle: pick(tool, "desc"),
          badge: tool.enName,
          icon: tool.icon,
          steps: guide ? pick(guide, "steps") : [t("modalDefaultStep")],
          youtubeUrl: guide?.youtubeUrl || "",
          previewImg: guide?.previewImg || ""
        });
        return;
      }

      const tutCard = e.target.closest("[data-open-tut]");
      if (tutCard) {
        const g = DATA.tutorials.find(x => x.id === tutCard.dataset.openTut);
        if (g) {
          openDetailModal({
            title: pick(g, "title"),
            subtitle: pick(g, "subtitle"),
            badge: pick(g, "badge"),
            icon: g.icon,
            steps: pick(g, "steps"),
            youtubeUrl: g.youtubeUrl,
            previewImg: g.previewImg || ""
          });
        }
        return;
      }

      const tc = e.target.closest("[data-tool-cat-chip]");
      if (tc) { state.toolCat = tc.dataset.toolCatChip; renderToolChips(); renderTools(); return; }

      const sc = e.target.closest("[data-share-cat]");
      if (sc) { state.shareCat = sc.dataset.shareCat; renderShareChips(); renderShare(); return; }

      const shareCard = e.target.closest("[data-open-share]");
      if (shareCard) {
        const item = (DATA.sharedTools || []).find(x => x.id === shareCard.dataset.openShare);
        if (item) {
          openDetailModal({
            title: `${pick(item, "title")} — ${item.fileName}`,
            subtitle: pick(item, "summary"),
            badge: pick(item, "badge"),
            icon: item.icon,
            steps: pick(item, "steps"),
            previewImg: item.previewImg || "",
            actionHtml: `
              <a class="btn-dce-solid sm" href="${esc(item.url)}" download="${esc(item.fileName)}">${esc(t("shareModalCta"))} (${esc(item.fileName)})</a>
              <a class="btn-dce-outline sm" href="${esc(CFG.admin.zaloUrl)}" target="_blank" rel="noopener">Zalo: ${esc(CFG.admin.phoneDisplay)}</a>
            `
          });
        }
        return;
      }

      const gc = e.target.closest("[data-tut-cat]");
      if (gc) { state.tutCat = gc.dataset.tutCat; renderTutorialChips(); renderTutorials(); return; }

      const pc = e.target.closest("[data-price-cta]");
      if (pc) {
        $("#regPkgRevit").checked = true;
        $("#regPkgConnector").checked = pc.dataset.priceCta === "register_combo";
        navigate("account", { accountTab: "register" });
      }
    });

    $("#btnMobileMenu").onclick = () => $("#mobileMenu").classList.toggle("open");
    $("#btnPrevSlide").onclick = () => showSlide(state.slide - 1);
    $("#btnNextSlide").onclick = () => showSlide(state.slide + 1);
    $$(".slide-dots button").forEach(b => { b.onclick = () => showSlide(Number(b.dataset.slide)); });
    setInterval(() => { if (state.view === "overview") showSlide(state.slide + 1); }, 6500);

    $("#toolSearchInput").addEventListener("input", (e) => { state.toolSearch = e.target.value; renderTools(); });
    $("#tutSearchInput").addEventListener("input", (e) => { state.tutSearch = e.target.value; renderTutorials(); });

    $$("#billingToggle button").forEach(b => {
      b.onclick = () => {
        state.cycle = b.dataset.cycle;
        $$("#billingToggle button").forEach(x => x.classList.toggle("active", x === b));
        renderPricing();
      };
    });

    $$("#accountTabs button").forEach(b => { b.onclick = () => switchAccountTab(b.dataset.tab); });

    $("#btnRefreshDownloads").onclick = () => { toast(t("toastRefresh")); loadLiveAppInfo(); };
    $("#btnCloseModal").onclick = closeDetailModal;
    $("#detailModal").addEventListener("click", (e) => { if (e.target === $("#detailModal")) closeDetailModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDetailModal(); });

    $("#formCheckLicense").addEventListener("submit", handleCheck);
    $("#formRegister").addEventListener("submit", handleRegister);
    $("#btnSendOtp").addEventListener("click", handleSendOtp);
    $("#formResetOtp").addEventListener("submit", handleReset);
  }

  document.addEventListener("DOMContentLoaded", () => {
    let initLang = "vi";
    try {
      const qLang = new URLSearchParams(window.location.search).get("lang");
      const savedLang = localStorage.getItem("ntb_lang");
      if (qLang === "en" || qLang === "vi") initLang = qLang;
      else if (savedLang === "en" || savedLang === "vi") initLang = savedLang;
    } catch {}

    setLanguage(initLang);
    bindEvents();

    const hash = window.location.hash.replace("#", "");
    navigate(validViews.includes(hash) ? hash : "overview");
    loadLiveAppInfo();
  });
})();
