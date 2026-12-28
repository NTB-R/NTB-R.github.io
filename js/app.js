/* NTB TOOLS — CLEAN CORPORATE SPA + LIVE GOOGLE SHEET INTEGRATION */
(function () {
  "use strict";

  const CFG = window.NTB_CONFIG;
  const DATA = window.NTB_DATA;

  const state = {
    view: "overview",
    slide: 0,
    toolCat: "all",
    toolSearch: "",
    tutCat: "all",
    tutSearch: "",
    cycle: "yearly",
    appInfo: { revit: null, connector: null }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const validViews = ["overview", "tools", "pricing", "downloads", "tutorials", "contact", "account"];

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

  // Hero 2-slide switcher (dcejsc.com style)
  function showSlide(idx) {
    const slides = $$(".hero-slide");
    const dots = $$(".slide-dots button");
    if (!slides.length) return;
    state.slide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === state.slide));
    dots.forEach((d, i) => d.classList.toggle("active", i === state.slide));
  }

  function renderTicker(items) {
    const list = (items && items.length ? items : CFG.defaultAnnouncements).filter(Boolean);
    const full = list.concat(list);
    $("#tickerContent").innerHTML = full.map(t => `<span>${esc(t)}</span>`).join('<span class="ticker-sep">•</span>');
  }

  function renderHomeGuidesPreview() {
    const picks = [DATA.tutorials[0], DATA.tutorials[4], DATA.tutorials[8]].filter(Boolean);
    $("#homeGuidesPreview").innerHTML = picks.map(g => `
      <article class="item-card" data-open-tut="${esc(g.id)}">
        <div class="item-icon"><img src="${esc(g.icon)}" alt="" /></div>
        <div>
          <span class="guide-tag">${esc(g.badge)} • ${esc(g.duration)}</span>
          <h4>${esc(g.title)}</h4>
          <p>${esc(g.subtitle)}</p>
        </div>
      </article>
    `).join("");
  }

  function renderToolChips() {
    $("#toolCategoryChips").innerHTML = DATA.toolCategories
      .map(c => `<button class="chip ${state.toolCat === c.id ? "active" : ""}" data-tool-cat-chip="${esc(c.id)}">${esc(c.label)}</button>`)
      .join("");
  }

  function renderTools() {
    const q = state.toolSearch.trim().toLowerCase();
    const list = DATA.toolsCatalog.filter(t => {
      if (state.toolCat !== "all" && t.category !== state.toolCat) return false;
      if (q && !`${t.name} ${t.desc} ${t.enName}`.toLowerCase().includes(q)) return false;
      return true;
    });
    $("#toolsGrid").innerHTML = list.length
      ? list.map(t => `
          <article class="item-card" data-open-tool="${esc(t.id)}">
            <div class="item-icon"><img src="${esc(t.icon)}" alt="" loading="lazy" /></div>
            <div>
              <h4>${esc(t.name)}</h4>
              <p>${esc(t.desc)}</p>
            </div>
          </article>
        `).join("")
      : `<div class="api-alert error" style="grid-column:1/-1;">Không tìm thấy công cụ "${esc(state.toolSearch)}".</div>`;
  }

  function renderTutorialChips() {
    $("#tutorialCategoryChips").innerHTML = DATA.tutorialCategories
      .map(c => `<button class="chip ${state.tutCat === c.id ? "active" : ""}" data-tut-cat="${esc(c.id)}">${esc(c.label)}</button>`)
      .join("");
  }

  function renderTutorials() {
    const q = state.tutSearch.trim().toLowerCase();
    const list = DATA.tutorials.filter(t => {
      if (state.tutCat !== "all" && t.category !== state.tutCat) return false;
      if (q && !`${t.title} ${t.subtitle} ${(t.steps || []).join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });
    $("#tutorialsGrid").innerHTML = list.length
      ? list.map(t => `
          <article class="item-card" data-open-tut="${esc(t.id)}">
            <div class="item-icon"><img src="${esc(t.icon)}" alt="" loading="lazy" /></div>
            <div>
              <span class="guide-tag">${esc(t.badge)} • ${esc(t.duration)}</span>
              <h4>${esc(t.title)}</h4>
              <p>${esc(t.subtitle)}</p>
            </div>
          </article>
        `).join("")
      : `<div class="api-alert error" style="grid-column:1/-1;">Không tìm thấy hướng dẫn "${esc(state.tutSearch)}".</div>`;
  }

  function openDetailModal({ title, subtitle, badge, icon, steps, youtubeUrl }) {
    const yt = ytEmbed(youtubeUrl);
    $("#detailModalBody").innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;padding-right:28px;">
        <div class="item-icon"><img src="${esc(icon)}" alt="" /></div>
        <div>
          <span class="guide-tag">${esc(badge)}</span>
          <h3 style="margin:0;font-size:18px;color:#222;">${esc(title)}</h3>
        </div>
      </div>
      ${yt ? `<iframe class="yt-frame" src="${esc(yt)}" allow="autoplay; encrypted-media" allowfullscreen></iframe>` : ""}
      <p style="margin:0 0 12px;color:#475569;font-size:13.5px;">${esc(subtitle)}</p>
      <strong style="font-size:12px;color:#1f5fa8;">CÁC BƯỚC THỰC HIỆN:</strong>
      <ol class="modal-steps">${(steps || []).map(s => `<li>${esc(s)}</li>`).join("")}</ol>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn-dce-solid sm" id="modalRegBtn">Dùng thử 14 ngày</button>
        <a class="btn-dce-outline sm" href="${esc(CFG.admin.zaloUrl)}" target="_blank" rel="noopener">Zalo: ${esc(CFG.admin.phoneDisplay)}</a>
      </div>
    `;
    $("#modalRegBtn").onclick = () => {
      closeDetailModal();
      navigate("account", { accountTab: "register" });
    };
    $("#detailModal").classList.add("open");
    $("#detailModal").setAttribute("aria-hidden", "false");
  }

  function closeDetailModal() {
    $("#detailModal").classList.remove("open");
    $("#detailModal").setAttribute("aria-hidden", "true");
    $("#detailModalBody").innerHTML = "";
  }

  function renderPricing() {
    $("#pricingNoteText").textContent = CFG.pricingNote;
    $("#pricingGrid").innerHTML = CFG.pricing.map(p => {
      const pr = p.prices[state.cycle];
      return `
        <article class="price-card ${p.featured ? "featured" : ""}">
          <span class="price-badge">${esc(p.badge)}</span>
          <h3>${esc(p.name)}</h3>
          <div class="price-amt">${esc(pr.amount)} <span class="price-unit">${esc(pr.unit)}</span></div>
          <div class="price-note">${esc(pr.note)}</div>
          <ul class="price-list">${p.features.slice(0, 4).map(f => `<li>${esc(f)}</li>`).join("")}</ul>
          ${p.ctaType === "zalo"
            ? `<a class="${p.featured ? "btn-dce-solid" : "btn-dce-outline"} sm" href="${esc(CFG.admin.zaloUrl)}" target="_blank" rel="noopener">${esc(p.ctaLabel)}</a>`
            : `<button class="${p.featured ? "btn-dce-solid" : "btn-dce-outline"} sm" data-price-cta="${esc(p.ctaType)}">${esc(p.ctaLabel)}</button>`}
        </article>
      `;
    }).join("");
  }

  function renderFaqs() {
    $("#faqList").innerHTML = DATA.faqs
      .map(f => `<div class="faq-item"><strong>${esc(f.q)}</strong><span>${esc(f.a)}</span></div>`)
      .join("");
  }

  function renderDownloads() {
    const card = (key, title, icon) => {
      const live = state.appInfo[key];
      const fb = CFG.fallbackDownloads[key];
      const ver = live?.latestVersion || fb.version;
      const dlUrl = normalizeDriveUrl(live?.downloadUrl || fb.url);
      const notes = live?.releaseNotes || fb.notes;
      const isDrive = /drive\.google\.com/i.test(dlUrl);
      const dlBtn = !dlUrl
        ? `<a class="btn-dce-solid sm" href="${esc(CFG.admin.zaloUrl)}" target="_blank" rel="noopener">Nhận link tải qua Zalo</a>`
        : isDrive
          ? `<a class="btn-dce-solid sm" href="${esc(dlUrl)}" target="_blank" rel="noopener">⬇ Tải từ Google Drive</a>`
          : `<a class="btn-dce-solid sm" href="${esc(dlUrl)}" download="${esc(fb.fileName)}">⬇ Tải bộ cài (.exe)</a>`;
      return `
        <article class="dl-card">
          <div class="dl-head">
            <img src="${esc(icon)}" alt="" />
            <div>
              <h3>${esc(title)}</h3>
              <div class="dl-meta">Phiên bản ${esc(ver)} • ${esc(fb.sizeLabel)}</div>
            </div>
          </div>
          <p>${esc(notes)}</p>
          ${fb.sha256 ? `<div class="dl-sha" title="Mã kiểm tra toàn vẹn tệp">SHA-256: ${esc(fb.sha256)}</div>` : ""}
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${dlBtn}
            <button class="btn-dce-outline sm" data-goto="account" data-account-tab="register">Dùng thử 14 ngày</button>
          </div>
        </article>
      `;
    };
    $("#downloadsGrid").innerHTML =
      card("revit", "NTB TOOLS for Revit (2020–2027)", "assets/icons/SteelFrame.png") +
      card("connector", "NTB AI Connector Hub (2020–2027)", "assets/icons/McpServer.png");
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
    const dot = $("#serverStatusDot");
    const txt = $("#serverStatusText");
    try {
      const [rev, conn] = await Promise.all([
        apiGet({ action: "appInfo", product: "revit" }),
        apiGet({ action: "appInfo", product: "connector" })
      ]);
      state.appInfo.revit = rev?.appInfoEndpoint ? rev : null;
      state.appInfo.connector = conn?.appInfoEndpoint ? conn : null;

      if (state.appInfo.revit?.announcements?.length) {
        renderTicker(state.appInfo.revit.announcements);
      }
      dot.className = "status-dot online";
      txt.textContent = "Google Sheet Online";
      renderDownloads();
    } catch {
      dot.className = "status-dot warn";
      txt.textContent = "Chế độ Offline";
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
    btn.textContent = "Đang kiểm tra…";
    try {
      const [revit, conn] = await Promise.all([
        apiPost({ action: "check", email, password, product: "revit" }),
        apiPost({ action: "check", email, password, product: "connector" })
      ]);
      const card = (name, d) => {
        const st = d.status || (d.success ? "ACTIVE" : "NOT_FOUND");
        return `
          <div class="lic-box">
            <h4><span>${esc(name)}</span><span class="lic-status ${esc(st)}">${esc(st)}</span></h4>
            ${d.customer ? `<p><strong>Khách hàng:</strong> ${esc(d.customer)}</p>` : ""}
            ${d.plan ? `<p><strong>Gói:</strong> ${esc(d.plan)}</p>` : ""}
            ${d.expiry ? `<p><strong>Hạn:</strong> ${esc(d.expiry)}${typeof d.daysRemaining === "number" ? ` (còn ${d.daysRemaining} ngày)` : ""}</p>` : ""}
            <p>${esc(d.message || "")}</p>
          </div>
        `;
      };
      $("#checkResults").innerHTML = card("NTB TOOLS Revit", revit) + card("NTB AI Connector Hub", conn);
    } catch (err) {
      $("#checkResults").innerHTML = `<div class="api-alert error full">${esc(err.message)}</div>`;
    } finally {
      btn.disabled = false;
      btn.textContent = "Kiểm tra";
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
    if (!wantRev && !wantCon) return showAlert("#registerResult", false, "Chọn ít nhất 1 gói muốn đăng ký.");

    const btn = $("#btnRegSubmit");
    btn.disabled = true;
    btn.textContent = "Đang đăng ký…";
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
      if (ok) { toast("Đã kích hoạt 14 ngày dùng thử!"); $("#checkEmail").value = email; $("#checkPassword").value = password; }
    } catch (err) {
      showAlert("#registerResult", false, err.message);
    } finally {
      btn.disabled = false;
      btn.textContent = "ĐĂNG KÝ & KÍCH HOẠT 14 NGÀY DÙNG THỬ";
    }
  }

  async function handleSendOtp() {
    const email = $("#otpEmail").value.trim().toLowerCase();
    const product = $("#otpPackage").value;
    if (!email) return showAlert("#resetResult", false, "Nhập Gmail trước.");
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
    if (!email || !otp || !newPassword) return showAlert("#resetResult", false, "Nhập đủ Gmail, mã OTP và mật khẩu mới.");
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
          subtitle: tool.desc,
          badge: tool.enName,
          icon: tool.icon,
          steps: guide ? guide.steps : ["Mở tab NTB TOOLS trên Revit và chạy lệnh tương ứng."],
          youtubeUrl: guide?.youtubeUrl || ""
        });
        return;
      }

      const tutCard = e.target.closest("[data-open-tut]");
      if (tutCard) {
        const g = DATA.tutorials.find(x => x.id === tutCard.dataset.openTut);
        if (g) openDetailModal(g);
        return;
      }

      const tc = e.target.closest("[data-tool-cat-chip]");
      if (tc) { state.toolCat = tc.dataset.toolCatChip; renderToolChips(); renderTools(); return; }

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

    $("#btnRefreshDownloads").onclick = () => { toast("Đang cập nhật từ server…"); loadLiveAppInfo(); };
    $("#btnCloseModal").onclick = closeDetailModal;
    $("#detailModal").addEventListener("click", (e) => { if (e.target === $("#detailModal")) closeDetailModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDetailModal(); });

    $("#formCheckLicense").addEventListener("submit", handleCheck);
    $("#formRegister").addEventListener("submit", handleRegister);
    $("#btnSendOtp").addEventListener("click", handleSendOtp);
    $("#formResetOtp").addEventListener("submit", handleReset);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderTicker(CFG.defaultAnnouncements);
    renderHomeGuidesPreview();
    renderToolChips();
    renderTools();
    renderTutorialChips();
    renderTutorials();
    renderPricing();
    renderFaqs();
    renderDownloads();
    bindEvents();

    const hash = window.location.hash.replace("#", "");
    navigate(validViews.includes(hash) ? hash : "overview");
    loadLiveAppInfo();
  });
})();
