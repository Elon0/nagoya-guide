/* ==========================================================================
   NAGOYA SOLO FIELD GUIDE — Interactive Logic (Vanilla ES6, Zero Dependencies)
   Optimized v2026.8:
   - Schema-safe localStorage version migration (rebases updates while keeping custom stops)
   - O(1) targeted DOM check toggling (no full innerHTML destruction or focus loss)
   - Chronological HH:MM sorting for added/imported stops
   - Sub-tab aware progress tracking (Prep / Souvenirs / Car Fragrances)
   - CSP-compliant async font promotion & offline Service Worker registration
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    DATA: "nagoya_guide_custom_data_v1",
    CHECKS: "nagoya_guide_checks_v1",
    THEME: "nagoya_guide_theme_v1"
  };

  const CATEGORY_META = {
    industrial: { label: "工业遗产", cls: "cat-industrial" },
    coffee: { label: "精品咖啡", cls: "cat-coffee" },
    landmark: { label: "商圈地标", cls: "cat-landmark" },
    food: { label: "美食", cls: "cat-food" }
  };

  const PREP_TAB_META = {
    prep: { key: "prepChecklist", label: "行前准备完成度", countElId: "prep-tab-count-prep" },
    souvenirs: { key: "souvenirList", label: "伴手礼采购完成度", countElId: "prep-tab-count-souvenirs" },
    gifts: { key: "carFragranceList", label: "车载香薰采购完成度", countElId: "prep-tab-count-gifts" }
  };

  /* ------------------------------------------------------------------------
     Pure Data Helpers (exported on window.__NAGOYA_GUIDE_APP__ for testing)
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseMinutes(timeStr) {
    const m = /^(\d{1,2}):(\d{2})/.exec(String(timeStr || "").trim());
    if (!m) return 24 * 60 + 59;
    return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
  }

  function sortStopsByTime(stops) {
    if (!Array.isArray(stops)) return [];
    return stops
      .map(function (item, idx) { return { item: item, idx: idx }; })
      .sort(function (a, b) {
        const diff = parseMinutes(a.item && a.item.time) - parseMinutes(b.item && b.item.time);
        return diff !== 0 ? diff : a.idx - b.idx;
      })
      .map(function (entry) { return entry.item; });
  }

  function cloneDefaultData() {
    return JSON.parse(JSON.stringify(window.NAGOYA_GUIDE_DATA || { meta: {}, categories: [], days: [] }));
  }

  function sanitizeStop(raw, fallbackIdx) {
    const name = String((raw && raw.name) || "").trim();
    return {
      id: String((raw && raw.id) || ("imp-" + Date.now() + "-" + fallbackIdx)),
      time: String((raw && raw.time) || "待定").trim(),
      name: name,
      jpName: String((raw && raw.jpName) || "").trim(),
      category: CATEGORY_META[raw && raw.category] ? raw.category : "landmark",
      hours: String((raw && raw.hours) || "").trim(),
      closed: String((raw && raw.closed) || "").trim(),
      transit: String((raw && raw.transit) || "").trim(),
      tip: String((raw && raw.tip) || "").trim(),
      backupCoffee: String((raw && raw.backupCoffee) || "").trim(),
      mapQuery: String((raw && raw.mapQuery) || (name + " Nagoya")).trim(),
      custom: Boolean(raw && raw.custom)
    };
  }

  function normalizeGuideSchema(candidate, defaults) {
    const base = defaults || cloneDefaultData();
    if (!candidate || !Array.isArray(candidate.days) || candidate.days.length === 0) {
      return base;
    }
    return {
      meta: Object.assign({}, base.meta, candidate.meta || {}),
      categories: Array.isArray(candidate.categories) && candidate.categories.length > 0
        ? candidate.categories
        : base.categories,
      days: candidate.days.map(function (d, dIdx) {
        const fallbackDay = base.days[dIdx] || {};
        const stops = Array.isArray(d && d.stops)
          ? d.stops.filter(function (s) { return s && s.name; }).map(sanitizeStop)
          : [];
        return {
          id: String((d && d.id) || fallbackDay.id || ("day" + (dIdx + 1))),
          shortLabel: String((d && d.shortLabel) || fallbackDay.shortLabel || ("D" + (dIdx + 1))),
          code: String((d && d.code) || fallbackDay.code || ""),
          title: String((d && d.title) || fallbackDay.title || ""),
          summary: String((d && d.summary) || fallbackDay.summary || ""),
          transitHint: String((d && d.transitHint) || fallbackDay.transitHint || ""),
          stops: stops,
          backupCoffees: Array.isArray(d && d.backupCoffees) ? d.backupCoffees : (fallbackDay.backupCoffees || [])
        };
      }),
      prepChecklist: Array.isArray(candidate.prepChecklist) ? candidate.prepChecklist : (base.prepChecklist || []),
      souvenirList: Array.isArray(candidate.souvenirList) ? candidate.souvenirList : (base.souvenirList || []),
      carFragranceList: Array.isArray(candidate.carFragranceList) ? candidate.carFragranceList : (base.carFragranceList || []),
      geminiPromptTemplate: String(candidate.geminiPromptTemplate || base.geminiPromptTemplate || "")
    };
  }

  /**
   * Rebases outdated localStorage snapshots onto the latest official NAGOYA_GUIDE_DATA
   * whenever `meta.version` changes, preserving all user-created `custom: true` stops.
   */
  function mergeSavedWithDefaults(saved, defaults) {
    const fresh = JSON.parse(JSON.stringify(defaults));
    if (!saved || !Array.isArray(saved.days) || saved.days.length === 0) {
      return fresh;
    }

    const savedVersion = saved.meta && saved.meta.version;
    const latestVersion = fresh.meta && fresh.meta.version;

    if (savedVersion === latestVersion) {
      return normalizeGuideSchema(saved, fresh);
    }

    // Version upgraded: rebase onto fresh official itinerary and transplant custom stops
    saved.days.forEach(function (oldDay) {
      if (!oldDay || !Array.isArray(oldDay.stops)) return;
      const customStops = oldDay.stops.filter(function (s) { return s && s.custom && s.name; });
      if (customStops.length === 0) return;

      const targetDay = fresh.days.find(function (d) { return d.id === oldDay.id; }) || fresh.days[0];
      const existingIds = new Set(targetDay.stops.map(function (s) { return s.id; }));
      customStops.forEach(function (cs, idx) {
        const clean = sanitizeStop(Object.assign({}, cs, { custom: true }), idx);
        if (!existingIds.has(clean.id)) {
          targetDay.stops.push(clean);
          existingIds.add(clean.id);
        }
      });
      targetDay.stops = sortStopsByTime(targetDay.stops);
    });

    return fresh;
  }

  /* ------------------------------------------------------------------------
     Persistence Helpers
     ------------------------------------------------------------------------ */
  function loadItineraryData() {
    const defaults = cloneDefaultData();
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DATA);
      if (raw) {
        const parsed = JSON.parse(raw);
        const resolved = mergeSavedWithDefaults(parsed, defaults);
        if (!parsed.meta || parsed.meta.version !== (defaults.meta && defaults.meta.version)) {
          localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(resolved));
        }
        return resolved;
      }
    } catch (err) {
      console.warn("Failed to load saved itinerary data, using defaults:", err);
    }
    return defaults;
  }

  function loadChecks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CHECKS);
      const parsed = saved ? JSON.parse(saved) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (err) {
      return {};
    }
  }

  // Application State
  const state = {
    data: loadItineraryData(),
    checks: loadChecks(),
    activeNav: "day1",     // 'day1'..'day4' | 'prep' | 'toolbox'
    activeDayId: "day1",
    activeCategory: "all",
    activePrepTab: "prep"  // 'prep' | 'souvenirs' | 'gifts'
  };

  // Cached DOM Elements
  const els = {
    googleFontsCss: document.getElementById("google-fonts-css"),
    themeToggle: document.getElementById("theme-toggle"),
    themeIcon: document.getElementById("theme-icon"),
    progressLabel: document.getElementById("progress-label"),
    progressCount: document.getElementById("progress-count"),
    progressFill: document.getElementById("progress-fill"),
    progressBar: document.getElementById("progress-bar"),

    itineraryView: document.getElementById("itinerary-view"),
    prepView: document.getElementById("prep-view"),
    toolboxView: document.getElementById("toolbox-view"),

    closureText: document.getElementById("closure-text"),
    dayTag: document.getElementById("day-tag"),
    dayRouteCode: document.getElementById("day-route-code"),
    dayTitle: document.getElementById("day-title"),
    daySummary: document.getElementById("day-summary"),
    dayTransitHint: document.getElementById("day-transit-hint"),
    coffeeTriggerLabel: document.getElementById("coffee-trigger-label"),
    openCoffeeDrawer: document.getElementById("open-coffee-drawer"),
    coffeeDrawerTopBtn: document.getElementById("coffee-drawer-top-btn"),

    filterBar: document.getElementById("filter-bar"),
    timelineList: document.getElementById("timeline-list"),
    prepSubtabs: document.getElementById("prep-subtabs"),
    prepPanelPrep: document.getElementById("prep-panel-prep"),
    prepPanelSouvenirs: document.getElementById("prep-panel-souvenirs"),
    prepPanelGifts: document.getElementById("prep-panel-gifts"),
    prepList: document.getElementById("prep-list"),
    souvenirList: document.getElementById("souvenir-list"),
    giftList: document.getElementById("gift-list"),

    promptTextarea: document.getElementById("prompt-textarea"),
    copyPromptBtn: document.getElementById("copy-prompt-btn"),
    quickAddForm: document.getElementById("quick-add-form"),
    importJsonInput: document.getElementById("import-json-input"),
    importJsonBtn: document.getElementById("import-json-btn"),
    importFileInput: document.getElementById("import-file-input"),
    exportJsonBtn: document.getElementById("export-json-btn"),
    copyJsonBtn: document.getElementById("copy-json-btn"),
    resetDataBtn: document.getElementById("reset-data-btn"),

    coffeeDrawerBackdrop: document.getElementById("coffee-drawer-backdrop"),
    coffeeDrawer: document.getElementById("coffee-drawer"),
    coffeeDrawerTitle: document.getElementById("coffee-drawer-title"),
    coffeeDrawerBody: document.getElementById("coffee-drawer-body"),
    closeCoffeeDrawer: document.getElementById("close-coffee-drawer"),

    bottomNavInner: document.getElementById("bottom-nav-inner"),
    toast: document.getElementById("toast")
  };

  function saveItineraryData() {
    try {
      localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(state.data));
    } catch (err) {
      showToast("本地存储空间不足，无法保存更改");
    }
  }

  function saveChecks() {
    try {
      localStorage.setItem(STORAGE_KEYS.CHECKS, JSON.stringify(state.checks));
    } catch (err) {
      console.warn("Failed to save checks:", err);
    }
  }

  /* ------------------------------------------------------------------------
     Theme & Non-Blocking Font Upgrade
     ------------------------------------------------------------------------ */
  function promoteAsyncFonts() {
    if (els.googleFontsCss && els.googleFontsCss.media === "print") {
      els.googleFontsCss.media = "all";
    }
  }

  function registerOfflineWorker() {
    if ("serviceWorker" in navigator && window.location && /^https?:$/i.test(window.location.protocol)) {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#141311" : "#F6F3EC");
    }
    if (!els.themeIcon) return;
    if (theme === "dark") {
      els.themeIcon.innerHTML =
        '<circle cx="12" cy="12" r="5"></circle>' +
        '<line x1="12" y1="1" x2="12" y2="3"></line>' +
        '<line x1="12" y1="21" x2="12" y2="23"></line>' +
        '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>' +
        '<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>' +
        '<line x1="1" y1="12" x2="3" y2="12"></line>' +
        '<line x1="21" y1="12" x2="23" y2="12"></line>' +
        '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>' +
        '<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
    } else {
      els.themeIcon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEYS.THEME, next);
    applyTheme(next);
    showToast(next === "dark" ? "已切换深色胶片模式" : "已切换浅色和纸模式");
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function buildGoogleMapsUrl(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query || "Nagoya Station");
  }

  function getActiveDay() {
    return state.data.days.find(function (d) { return d.id === state.activeDayId; }) || state.data.days[0];
  }

  function getPrepListByTab(tabId) {
    const meta = PREP_TAB_META[tabId] || PREP_TAB_META.prep;
    return state.data[meta.key] || [];
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.remove("show");
    }, 2200);
  }

  /* ------------------------------------------------------------------------
     Rendering: Progress Bar & Sub-tab Badges
     ------------------------------------------------------------------------ */
  function updatePrepTabCounts() {
    Object.keys(PREP_TAB_META).forEach(function (tabKey) {
      const cfg = PREP_TAB_META[tabKey];
      const el = document.getElementById(cfg.countElId);
      if (!el) return;
      const items = state.data[cfg.key] || [];
      const done = items.filter(function (item) { return !!state.checks[item.id]; }).length;
      el.textContent = done > 0 ? (done + "/" + items.length) : String(items.length);
    });
  }

  function renderProgress() {
    let done = 0;
    let total = 0;
    let label = "";

    if (state.activeNav === "prep") {
      const cfg = PREP_TAB_META[state.activePrepTab] || PREP_TAB_META.prep;
      const list = getPrepListByTab(state.activePrepTab);
      total = list.length;
      done = list.filter(function (item) { return !!state.checks[item.id]; }).length;
      label = cfg.label;
    } else {
      const day = getActiveDay();
      total = day.stops.length;
      done = day.stops.filter(function (s) { return !!state.checks[s.id]; }).length;
      label = day.shortLabel + " 动线完成度";
    }

    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    els.progressLabel.textContent = label;
    els.progressCount.textContent = done + " / " + total;
    els.progressFill.style.width = pct + "%";
    els.progressBar.setAttribute("aria-valuenow", String(pct));
  }

  /* ------------------------------------------------------------------------
     Rendering: Itinerary View
     ------------------------------------------------------------------------ */
  function renderItinerary() {
    const day = getActiveDay();
    els.closureText.textContent = (state.data.meta && state.data.meta.closureSummary) || "";
    els.dayTag.textContent = "DAY 0" + (state.data.days.indexOf(day) + 1);
    els.dayRouteCode.textContent = day.code || "";
    els.dayTitle.textContent = day.title;
    els.daySummary.textContent = day.summary;
    els.dayTransitHint.textContent = day.transitHint || "";

    const coffeeCount = (day.backupCoffees || []).length;
    els.coffeeTriggerLabel.textContent = "当日顺路备选咖啡 (" + coffeeCount + ")";

    renderFilterBar(day);
    renderTimeline(day);
    renderProgress();
  }

  function renderFilterBar(day) {
    const categories = state.data.categories || [];
    const counts = { all: day.stops.length };
    day.stops.forEach(function (s) {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });

    els.filterBar.innerHTML = categories.map(function (cat) {
      const count = cat.id === "all" ? counts.all : (counts[cat.id] || 0);
      const isActive = state.activeCategory === cat.id;
      return (
        '<button type="button" class="filter-chip' + (isActive ? " active" : "") + '" ' +
        'role="tab" aria-selected="' + isActive + '" data-cat="' + escapeHtml(cat.id) + '">' +
        escapeHtml(cat.label) +
        '<span class="chip-count">' + count + "</span>" +
        "</button>"
      );
    }).join("");
  }

  function renderTimeline(day) {
    const stops = state.activeCategory === "all"
      ? day.stops
      : day.stops.filter(function (s) { return s.category === state.activeCategory; });

    if (stops.length === 0) {
      els.timelineList.innerHTML =
        '<div class="empty-state">' +
        "<p>当前分类在 " + escapeHtml(day.shortLabel) + " 暂无点位</p>" +
        '<button type="button" class="btn btn-outline" data-clear-filter="1">查看当日全部行程</button>' +
        "</div>";
      return;
    }

    els.timelineList.innerHTML = stops.map(function (stop) {
      const isDone = !!state.checks[stop.id];
      const catInfo = CATEGORY_META[stop.category] || { label: "点位", cls: "cat-landmark" };
      const mapUrl = buildGoogleMapsUrl(stop.mapQuery || (stop.name + " Nagoya"));
      const hasClosedWarning = stop.closed && !/无休|无定休/.test(stop.closed);

      return (
        '<article class="stop-card' + (isDone ? " is-done" : "") + '" data-stop-id="' + escapeHtml(stop.id) + '">' +
          '<div class="stop-top">' +
            '<div class="stop-check-wrap">' +
              '<button type="button" class="check-btn" data-toggle-stop="' + escapeHtml(stop.id) + '" ' +
              'aria-label="标记完成：' + escapeHtml(stop.name) + '" aria-pressed="' + isDone + '">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                  '<polyline points="20 6 9 17 4 12"></polyline>' +
                "</svg>" +
              "</button>" +
              '<div class="stop-heading">' +
                '<div class="stop-meta-row">' +
                  '<span class="stop-time">' + escapeHtml(stop.time || "--:--") + "</span>" +
                  '<span class="cat-badge ' + catInfo.cls + '">' + escapeHtml(catInfo.label) + "</span>" +
                "</div>" +
                '<h3 class="stop-name">' + escapeHtml(stop.name) + "</h3>" +
                (stop.jpName ? '<div class="stop-jp">' + escapeHtml(stop.jpName) + "</div>" : "") +
              "</div>" +
            "</div>" +
            '<a class="map-btn" href="' + mapUrl + '" target="_blank" rel="noopener noreferrer" aria-label="在 Google Maps 导航至 ' + escapeHtml(stop.name) + '">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>' +
              "</svg>" +
              "<span>导航</span>" +
            "</a>" +
          "</div>" +

          '<div class="stop-facts">' +
            (stop.hours ? (
              '<div class="fact-row">' +
                '<span class="fact-label">营业</span>' +
                '<span class="fact-value">' + escapeHtml(stop.hours) +
                  (stop.closed ? '<span class="' + (hasClosedWarning ? "closed-alert" : "stop-jp") + '">' + escapeHtml(stop.closed) + "</span>" : "") +
                "</span>" +
              "</div>"
            ) : "") +
            (stop.transit ? (
              '<div class="fact-row">' +
                '<span class="fact-label">交通</span>' +
                '<span class="fact-value">' + escapeHtml(stop.transit) + "</span>" +
              "</div>"
            ) : "") +
          "</div>" +

          '<div class="stop-footer">' +
            (stop.tip ? (
              '<div class="solo-tip"><strong>独行贴士：</strong>' + escapeHtml(stop.tip) + "</div>"
            ) : "") +
            (stop.backupCoffee ? (
              '<div class="inline-backup">' +
                "<span>☕ " + escapeHtml(stop.backupCoffee) + "</span>" +
                '<button type="button" class="inline-backup-link" data-open-coffee="1">备选库</button>' +
              "</div>"
            ) : "") +
            (stop.custom ? (
              '<div class="stop-custom-actions">' +
                '<button type="button" class="delete-stop-btn" data-delete-stop="' + escapeHtml(stop.id) + '">移除此自定义点位</button>' +
              "</div>"
            ) : "") +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ------------------------------------------------------------------------
     Rendering: Pre-trip Checklist, Souvenirs & Car Fragrance Lists
     ------------------------------------------------------------------------ */
  function renderCheckableList(targetEl, items) {
    if (!targetEl) return;
    targetEl.innerHTML = (items || []).map(function (item) {
      const isDone = !!state.checks[item.id];
      const badgeHtml = item.badge
        ? '<span class="cat-badge cat-food prep-badge">' + escapeHtml(item.badge) + "</span>"
        : "";
      return (
        '<li class="prep-item' + (isDone ? " is-done" : "") + '" data-toggle-prep="' + escapeHtml(item.id) + '">' +
          '<button type="button" class="check-btn" aria-label="勾选 ' + escapeHtml(item.text) + '" aria-pressed="' + isDone + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<polyline points="20 6 9 17 4 12"></polyline>' +
            "</svg>" +
          "</button>" +
          '<div class="prep-text">' +
            "<strong>" + badgeHtml + escapeHtml(item.text) + "</strong>" +
            (item.note ? '<span class="prep-note">' + escapeHtml(item.note) + "</span>" : "") +
          "</div>" +
        "</li>"
      );
    }).join("");
  }

  function switchPrepTab(tab) {
    state.activePrepTab = PREP_TAB_META[tab] ? tab : "prep";
    if (els.prepPanelPrep) els.prepPanelPrep.hidden = state.activePrepTab !== "prep";
    if (els.prepPanelSouvenirs) els.prepPanelSouvenirs.hidden = state.activePrepTab !== "souvenirs";
    if (els.prepPanelGifts) els.prepPanelGifts.hidden = state.activePrepTab !== "gifts";
    if (els.prepSubtabs) {
      const btns = els.prepSubtabs.querySelectorAll("[data-prep-tab]");
      btns.forEach(function (btn) {
        const isActive = btn.getAttribute("data-prep-tab") === state.activePrepTab;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });
    }
    if (state.activeNav === "prep") {
      renderProgress();
    }
  }

  function renderPrepList() {
    renderCheckableList(els.prepList, state.data.prepChecklist || []);
    renderCheckableList(els.souvenirList, state.data.souvenirList || []);
    renderCheckableList(els.giftList, state.data.carFragranceList || []);
    updatePrepTabCounts();
    switchPrepTab(state.activePrepTab);
  }

  /* ------------------------------------------------------------------------
     Rendering: Backup Coffee Drawer
     ------------------------------------------------------------------------ */
  function openCoffeeDrawer() {
    const day = getActiveDay();
    const list = day.backupCoffees || [];
    els.coffeeDrawerTitle.textContent = day.shortLabel + " 顺路备选咖啡（防排队 / 店休）";

    if (list.length === 0) {
      els.coffeeDrawerBody.innerHTML = '<div class="empty-state"><p>当日暂无备选咖啡记录。</p></div>';
    } else {
      els.coffeeDrawerBody.innerHTML = list.map(function (c) {
        const url = buildGoogleMapsUrl(c.name + " Nagoya");
        return (
          '<div class="coffee-card">' +
            '<div class="coffee-card-top">' +
              "<div>" +
                '<h4 class="coffee-name">' + escapeHtml(c.name) + "</h4>" +
                '<div class="coffee-area">' + escapeHtml(c.area) + "</div>" +
              "</div>" +
              '<a class="map-btn" href="' + url + '" target="_blank" rel="noopener noreferrer">导航</a>' +
            "</div>" +
            '<div class="coffee-meta">营业：' + escapeHtml(c.hours) + "</div>" +
            '<div class="coffee-note">' + escapeHtml(c.note) + "</div>" +
          "</div>"
        );
      }).join("");
    }

    els.coffeeDrawerBackdrop.classList.add("open");
    els.coffeeDrawer.classList.add("open");
    els.coffeeDrawerBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCoffeeDrawer() {
    els.coffeeDrawerBackdrop.classList.remove("open");
    els.coffeeDrawer.classList.remove("open");
    els.coffeeDrawerBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ------------------------------------------------------------------------
     Navigation Switching
     ------------------------------------------------------------------------ */
  function switchNav(target) {
    state.activeNav = target;

    const navBtns = els.bottomNavInner.querySelectorAll(".nav-item");
    navBtns.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === target);
    });

    els.itineraryView.classList.remove("is-active");
    els.prepView.classList.remove("is-active");
    els.toolboxView.classList.remove("is-active");

    if (target.startsWith("day")) {
      state.activeDayId = target;
      state.activeCategory = "all";
      els.itineraryView.classList.add("is-active");
      renderItinerary();
    } else if (target === "prep") {
      els.prepView.classList.add("is-active");
      updatePrepTabCounts();
      renderProgress();
    } else if (target === "toolbox") {
      els.toolboxView.classList.add("is-active");
      renderProgress();
    }

    if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  /* ------------------------------------------------------------------------
     Toolbox: Quick Add & JSON Import/Export
     ------------------------------------------------------------------------ */
  function handleQuickAdd(e) {
    e.preventDefault();
    const dayId = document.getElementById("add-day").value;
    const category = document.getElementById("add-category").value;
    const time = document.getElementById("add-time").value.trim() || "15:00";
    const name = document.getElementById("add-name").value.trim();
    const hours = document.getElementById("add-hours").value.trim() || "以地图实时营业时间为准";
    const closed = document.getElementById("add-closed").value.trim() || "无定休";
    const transit = document.getElementById("add-transit").value.trim() || "Google Maps 步行导航";
    const tip = document.getElementById("add-tip").value.trim();

    if (!name) {
      showToast("请填写点位名称");
      return;
    }

    const day = state.data.days.find(function (d) { return d.id === dayId; });
    if (!day) return;

    day.stops.push(sanitizeStop({
      id: "custom-" + Date.now(),
      time: time,
      name: name,
      category: category,
      hours: hours,
      closed: closed,
      transit: transit,
      tip: tip,
      mapQuery: name + " Nagoya",
      custom: true
    }, day.stops.length));
    day.stops = sortStopsByTime(day.stops);

    saveItineraryData();
    els.quickAddForm.reset();
    showToast("已按时间轴插入 " + day.shortLabel + "，正在跳转");
    switchNav(dayId);
  }

  function importJsonPayload(rawText) {
    if (!rawText || !rawText.trim()) {
      showToast("请先粘贴 JSON 内容");
      return false;
    }

    let parsed;
    try {
      const cleaned = rawText.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
      parsed = JSON.parse(cleaned);
    } catch (err) {
      showToast("JSON 格式有误，请检查括号与引号");
      return false;
    }

    // Case 1: Array of stop nodes (from Gemini Prompt)
    if (Array.isArray(parsed)) {
      let addedCount = 0;
      const touchedDays = new Set();

      parsed.forEach(function (item, idx) {
        if (!item || !String(item.name || "").trim()) return;
        const targetDayId = item.dayId || state.activeDayId || "day1";
        const day = state.data.days.find(function (d) { return d.id === targetDayId; }) || state.data.days[0];
        day.stops.push(sanitizeStop(Object.assign({}, item, { custom: true }), idx));
        touchedDays.add(day);
        addedCount++;
      });

      if (addedCount === 0) {
        showToast("未识别到有效点位（需包含 name 字段）");
        return false;
      }

      touchedDays.forEach(function (day) {
        day.stops = sortStopsByTime(day.stops);
      });

      saveItineraryData();
      els.importJsonInput.value = "";
      showToast("成功按时间轴追加 " + addedCount + " 个行程点位");
      renderItinerary();
      return true;
    }

    // Case 2: Full guide backup object (defensively normalized)
    if (parsed && Array.isArray(parsed.days) && parsed.days.length > 0) {
      state.data = normalizeGuideSchema(parsed, cloneDefaultData());
      if (parsed.savedChecks && typeof parsed.savedChecks === "object" && !Array.isArray(parsed.savedChecks)) {
        state.checks = parsed.savedChecks;
        saveChecks();
      }
      saveItineraryData();
      els.importJsonInput.value = "";
      renderPrepList();
      showToast("已导入完整路书配置");
      switchNav(state.data.days[0].id);
      return true;
    }

    showToast("无法识别的 JSON 结构");
    return false;
  }

  function exportJsonFile() {
    const payload = Object.assign({}, state.data, { savedChecks: state.checks });
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nagoya-solo-guide-backup.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("已导出路书 JSON 备份");
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (err) {
      showToast("复制失败，请手动长按复制");
    }
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     Event Binding (with O(1) Targeted DOM Check Updates)
     ------------------------------------------------------------------------ */
  function bindEvents() {
    els.themeToggle.addEventListener("click", toggleTheme);

    els.bottomNavInner.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-nav]");
      if (!btn) return;
      switchNav(btn.getAttribute("data-nav"));
    });

    els.filterBar.addEventListener("click", function (e) {
      const chip = e.target.closest("[data-cat]");
      if (!chip) return;
      state.activeCategory = chip.getAttribute("data-cat");
      renderItinerary();
    });

    els.timelineList.addEventListener("click", function (e) {
      if (e.target.closest("[data-clear-filter]")) {
        state.activeCategory = "all";
        renderItinerary();
        return;
      }

      const checkBtn = e.target.closest("[data-toggle-stop]");
      if (checkBtn) {
        const stopId = checkBtn.getAttribute("data-toggle-stop");
        const isDone = !state.checks[stopId];
        if (isDone) {
          state.checks[stopId] = true;
        } else {
          delete state.checks[stopId];
        }
        saveChecks();

        // O(1) targeted DOM update without rebuilding timeline innerHTML
        const card = checkBtn.closest(".stop-card");
        if (card) card.classList.toggle("is-done", isDone);
        checkBtn.setAttribute("aria-pressed", String(isDone));
        renderProgress();
        showToast(isDone ? "已打卡完成" : "已取消打卡");
        return;
      }

      if (e.target.closest("[data-open-coffee]")) {
        openCoffeeDrawer();
        return;
      }

      const delBtn = e.target.closest("[data-delete-stop]");
      if (delBtn) {
        const stopId = delBtn.getAttribute("data-delete-stop");
        const day = getActiveDay();
        day.stops = day.stops.filter(function (s) { return s.id !== stopId; });
        delete state.checks[stopId];
        saveItineraryData();
        saveChecks();
        renderItinerary();
        showToast("已移除该自定义点位");
      }
    });

    if (els.prepSubtabs) {
      els.prepSubtabs.addEventListener("click", function (e) {
        const btn = e.target.closest("[data-prep-tab]");
        if (!btn) return;
        switchPrepTab(btn.getAttribute("data-prep-tab"));
      });
    }

    els.prepView.addEventListener("click", function (e) {
      const itemEl = e.target.closest("[data-toggle-prep]");
      if (!itemEl) return;
      const id = itemEl.getAttribute("data-toggle-prep");
      const isDone = !state.checks[id];
      if (isDone) {
        state.checks[id] = true;
      } else {
        delete state.checks[id];
      }
      saveChecks();

      // O(1) targeted DOM update preserving keyboard focus
      itemEl.classList.toggle("is-done", isDone);
      const btn = itemEl.querySelector(".check-btn");
      if (btn) btn.setAttribute("aria-pressed", String(isDone));
      updatePrepTabCounts();
      renderProgress();
    });

    els.openCoffeeDrawer.addEventListener("click", openCoffeeDrawer);
    els.coffeeDrawerTopBtn.addEventListener("click", openCoffeeDrawer);
    els.closeCoffeeDrawer.addEventListener("click", closeCoffeeDrawer);
    els.coffeeDrawerBackdrop.addEventListener("click", closeCoffeeDrawer);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && els.coffeeDrawer.classList.contains("open")) {
        closeCoffeeDrawer();
      }
    });

    els.copyPromptBtn.addEventListener("click", function () {
      copyToClipboard(els.promptTextarea.value, "已复制 Gemini 提纯 Prompt");
    });

    els.quickAddForm.addEventListener("submit", handleQuickAdd);

    els.importJsonBtn.addEventListener("click", function () {
      importJsonPayload(els.importJsonInput.value);
    });

    els.importFileInput.addEventListener("change", function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        importJsonPayload(String(ev.target.result || ""));
        els.importFileInput.value = "";
      };
      reader.readAsText(file, "utf-8");
    });

    els.exportJsonBtn.addEventListener("click", exportJsonFile);

    els.copyJsonBtn.addEventListener("click", function () {
      const payload = Object.assign({}, state.data, { savedChecks: state.checks });
      copyToClipboard(JSON.stringify(payload, null, 2), "已复制完整路书 JSON");
    });

    els.resetDataBtn.addEventListener("click", function () {
      if (!window.confirm("确定要恢复默认的 4 天 3 晚官方路书并清空打卡记录吗？")) return;
      localStorage.removeItem(STORAGE_KEYS.DATA);
      localStorage.removeItem(STORAGE_KEYS.CHECKS);
      state.data = cloneDefaultData();
      state.checks = {};
      renderPrepList();
      switchNav("day1");
      showToast("已恢复默认路书");
    });
  }

  /* ------------------------------------------------------------------------
     Init & Test Hook Exposure
     ------------------------------------------------------------------------ */
  function init() {
    promoteAsyncFonts();
    initTheme();
    els.promptTextarea.value = state.data.geminiPromptTemplate || "";
    bindEvents();
    renderItinerary();
    renderPrepList();
    registerOfflineWorker();
  }

  window.__NAGOYA_GUIDE_APP__ = {
    state: state,
    escapeHtml: escapeHtml,
    parseMinutes: parseMinutes,
    sortStopsByTime: sortStopsByTime,
    normalizeGuideSchema: normalizeGuideSchema,
    mergeSavedWithDefaults: mergeSavedWithDefaults,
    importJsonPayload: importJsonPayload,
    switchNav: switchNav,
    switchPrepTab: switchPrepTab
  };

  init();
})();
