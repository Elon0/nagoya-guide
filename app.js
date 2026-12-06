/* ==========================================================================
   NAGOYA SOLO FIELD GUIDE — Interactive Logic (Vanilla ES6, Zero Dependencies)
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

  /* ------------------------------------------------------------------------
     Persistence Helpers
     ------------------------------------------------------------------------ */
  function cloneDefaultData() {
    return JSON.parse(JSON.stringify(window.NAGOYA_GUIDE_DATA));
  }

  function loadItineraryData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DATA);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.days) && parsed.days.length > 0) {
          return parsed;
        }
      }
    } catch (err) {
      console.warn("Failed to load saved itinerary data, using defaults:", err);
    }
    return cloneDefaultData();
  }

  function saveItineraryData() {
    try {
      localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(state.data));
    } catch (err) {
      showToast("本地存储空间不足，无法保存更改");
    }
  }

  function loadChecks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CHECKS);
      return saved ? JSON.parse(saved) : {};
    } catch (err) {
      return {};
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
     Theme Management
     ------------------------------------------------------------------------ */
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
    // Update icon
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
  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildGoogleMapsUrl(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query || "Nagoya Station");
  }

  function getActiveDay() {
    return state.data.days.find(function (d) { return d.id === state.activeDayId; }) || state.data.days[0];
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.remove("show");
    }, 2200);
  }

  /* ------------------------------------------------------------------------
     Rendering: Progress Bar
     ------------------------------------------------------------------------ */
  function renderProgress() {
    let done = 0;
    let total = 0;
    let label = "";

    if (state.activeNav === "prep") {
      const list = state.data.prepChecklist || [];
      total = list.length;
      done = list.filter(function (item) { return !!state.checks[item.id]; }).length;
      label = "行前准备完成度";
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
    els.closureText.textContent = state.data.meta.closureSummary || "";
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
    const html = categories.map(function (cat) {
      const count = cat.id === "all"
        ? day.stops.length
        : day.stops.filter(function (s) { return s.category === cat.id; }).length;
      const isActive = state.activeCategory === cat.id;
      return (
        '<button type="button" class="filter-chip' + (isActive ? " active" : "") + '" ' +
        'role="tab" aria-selected="' + isActive + '" data-cat="' + escapeHtml(cat.id) + '">' +
        escapeHtml(cat.label) +
        '<span class="chip-count">' + count + "</span>" +
        "</button>"
      );
    }).join("");
    els.filterBar.innerHTML = html;
  }

  function renderTimeline(day) {
    const stops = state.activeCategory === "all"
      ? day.stops
      : day.stops.filter(function (s) { return s.category === state.activeCategory; });

    if (stops.length === 0) {
      els.timelineList.innerHTML =
        '<div class="empty-state">' +
        "<p>当前分类在 " + escapeHtml(day.shortLabel) + " 暂无点位</p>" +
        '<button type="button" class="btn btn-outline" id="clear-filter-btn">查看当日全部行程</button>' +
        "</div>";
      const clearBtn = document.getElementById("clear-filter-btn");
      if (clearBtn) {
        clearBtn.addEventListener("click", function () {
          state.activeCategory = "all";
          renderItinerary();
        });
      }
      return;
    }

    const cardsHtml = stops.map(function (stop) {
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

    els.timelineList.innerHTML = cardsHtml;
  }

  /* ------------------------------------------------------------------------
     Rendering: Pre-trip Checklist, Souvenirs & Car Fragrance Lists
     ------------------------------------------------------------------------ */
  function renderCheckableList(targetEl, items) {
    if (!targetEl) return;
    targetEl.innerHTML = (items || []).map(function (item) {
      const isDone = !!state.checks[item.id];
      const badgeHtml = item.badge
        ? '<span class="cat-badge cat-food" style="margin-right:6px;vertical-align:1px;">' + escapeHtml(item.badge) + "</span>"
        : "";
      return (
        '<li class="prep-item' + (isDone ? " is-done" : "") + '" data-toggle-prep="' + escapeHtml(item.id) + '">' +
          '<button type="button" class="check-btn" aria-label="勾选 ' + escapeHtml(item.text) + '" aria-pressed="' + isDone + '" style="' + (isDone ? "background:var(--moss);border-color:var(--moss);color:#fff;" : "") + '">' +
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
    state.activePrepTab = tab || "prep";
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
  }

  function renderPrepList() {
    renderCheckableList(els.prepList, state.data.prepChecklist || []);
    renderCheckableList(els.souvenirList, state.data.souvenirList || (window.NAGOYA_GUIDE_DATA && window.NAGOYA_GUIDE_DATA.souvenirList) || []);
    renderCheckableList(els.giftList, state.data.carFragranceList || (window.NAGOYA_GUIDE_DATA && window.NAGOYA_GUIDE_DATA.carFragranceList) || []);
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
      renderPrepList();
      renderProgress();
    } else if (target === "toolbox") {
      els.toolboxView.classList.add("is-active");
      renderProgress();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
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

    day.stops.push({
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
    });

    saveItineraryData();
    els.quickAddForm.reset();
    showToast("已添加至 " + day.shortLabel + "，正在跳转");
    switchNav(dayId);
  }

  function importJsonPayload(rawText) {
    if (!rawText || !rawText.trim()) {
      showToast("请先粘贴 JSON 内容");
      return;
    }

    let parsed;
    try {
      // Strip optional markdown code fences if copied directly from Gemini
      const cleaned = rawText.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
      parsed = JSON.parse(cleaned);
    } catch (err) {
      showToast("JSON 格式有误，请检查括号与引号");
      return;
    }

    // Case 1: Array of stop nodes (from Gemini Prompt)
    if (Array.isArray(parsed)) {
      let addedCount = 0;
      parsed.forEach(function (item, idx) {
        if (!item || !item.name) return;
        const targetDayId = item.dayId || state.activeDayId || "day1";
        const day = state.data.days.find(function (d) { return d.id === targetDayId; }) || state.data.days[0];
        day.stops.push({
          id: item.id || ("imp-" + Date.now() + "-" + idx),
          time: item.time || "待定",
          name: item.name,
          jpName: item.jpName || "",
          category: CATEGORY_META[item.category] ? item.category : "landmark",
          hours: item.hours || "",
          closed: item.closed || "",
          transit: item.transit || "",
          tip: item.tip || "",
          backupCoffee: item.backupCoffee || "",
          mapQuery: item.mapQuery || (item.name + " Nagoya"),
          custom: true
        });
        addedCount++;
      });

      if (addedCount === 0) {
        showToast("未识别到有效点位（需包含 name 字段）");
        return;
      }

      saveItineraryData();
      els.importJsonInput.value = "";
      showToast("成功追加 " + addedCount + " 个行程点位");
      renderItinerary();
      return;
    }

    // Case 2: Full guide backup object
    if (parsed && Array.isArray(parsed.days) && parsed.days.length > 0) {
      state.data = parsed;
      if (parsed.savedChecks && typeof parsed.savedChecks === "object") {
        state.checks = parsed.savedChecks;
        saveChecks();
      }
      saveItineraryData();
      els.importJsonInput.value = "";
      showToast("已导入完整路书配置");
      switchNav(state.data.days[0].id);
      return;
    }

    showToast("无法识别的 JSON 结构");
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
     Event Binding
     ------------------------------------------------------------------------ */
  function bindEvents() {
    els.themeToggle.addEventListener("click", toggleTheme);

    // Bottom Navigation
    els.bottomNavInner.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-nav]");
      if (!btn) return;
      switchNav(btn.getAttribute("data-nav"));
    });

    // Category Filter Chips
    els.filterBar.addEventListener("click", function (e) {
      const chip = e.target.closest("[data-cat]");
      if (!chip) return;
      state.activeCategory = chip.getAttribute("data-cat");
      renderItinerary();
    });

    // Timeline Check & Inline Backup / Delete Actions
    els.timelineList.addEventListener("click", function (e) {
      const checkBtn = e.target.closest("[data-toggle-stop]");
      if (checkBtn) {
        const stopId = checkBtn.getAttribute("data-toggle-stop");
        state.checks[stopId] = !state.checks[stopId];
        saveChecks();
        renderItinerary();
        showToast(state.checks[stopId] ? "已打卡完成" : "已取消打卡");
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

    // Pre-trip / Souvenirs / Car Fragrance Sub-tabs & Checklist Toggles
    if (els.prepSubtabs) {
      els.prepSubtabs.addEventListener("click", function (e) {
        const btn = e.target.closest("[data-prep-tab]");
        if (!btn) return;
        switchPrepTab(btn.getAttribute("data-prep-tab"));
      });
    }

    els.prepView.addEventListener("click", function (e) {
      const item = e.target.closest("[data-toggle-prep]");
      if (!item) return;
      const id = item.getAttribute("data-toggle-prep");
      state.checks[id] = !state.checks[id];
      saveChecks();
      renderPrepList();
      renderProgress();
    });

    // Backup Coffee Drawer
    els.openCoffeeDrawer.addEventListener("click", openCoffeeDrawer);
    els.coffeeDrawerTopBtn.addEventListener("click", openCoffeeDrawer);
    els.closeCoffeeDrawer.addEventListener("click", closeCoffeeDrawer);
    els.coffeeDrawerBackdrop.addEventListener("click", closeCoffeeDrawer);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && els.coffeeDrawer.classList.contains("open")) {
        closeCoffeeDrawer();
      }
    });

    // Toolbox Actions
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
     Init
     ------------------------------------------------------------------------ */
  function init() {
    initTheme();
    els.promptTextarea.value = state.data.geminiPromptTemplate || "";
    bindEvents();
    renderItinerary();
    renderPrepList();
  }

  init();
})();
