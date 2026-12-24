import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function createMockDom() {
  const elements = new Map();
  function makeEl(id = "") {
    const classSet = new Set();
    const attrs = new Map();
    const listeners = new Map();
    const el = {
      id,
      innerHTML: "",
      textContent: "",
      value: "",
      media: id === "google-fonts-css" ? "print" : "all",
      hidden: false,
      style: {},
      classList: {
        add: (...cls) => cls.forEach(c => classSet.add(c)),
        remove: (...cls) => cls.forEach(c => classSet.delete(c)),
        toggle: (c, force) => {
          const on = force !== undefined ? Boolean(force) : !classSet.has(c);
          if (on) classSet.add(c);
          else classSet.delete(c);
          return on;
        },
        contains: c => classSet.has(c)
      },
      setAttribute: (k, v) => attrs.set(k, String(v)),
      getAttribute: k => (attrs.has(k) ? attrs.get(k) : null),
      addEventListener: (evt, fn) => {
        if (!listeners.has(evt)) listeners.set(evt, []);
        listeners.get(evt).push(fn);
      },
      querySelectorAll: () => [],
      querySelector: () => null,
      closest: () => null,
      reset: () => {},
      appendChild: () => {},
      removeChild: () => {},
      click: () => {},
      select: () => {},
      _listeners: listeners
    };
    return el;
  }

  const storage = new Map();
  const localStorage = {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  };

  const docEl = makeEl("html");
  const metaTheme = makeEl("meta-theme");
  const document = {
    documentElement: docEl,
    body: makeEl("body"),
    getElementById: id => {
      if (!elements.has(id)) elements.set(id, makeEl(id));
      return elements.get(id);
    },
    querySelector: sel => (sel === 'meta[name="theme-color"]' ? metaTheme : null),
    createElement: tag => makeEl(tag),
    addEventListener: () => {},
    execCommand: () => true
  };

  const window = {
    document,
    localStorage,
    location: { protocol: "https:", origin: "https://nagoya.example.com" },
    matchMedia: () => ({ matches: false }),
    scrollTo: () => {},
    confirm: () => true
  };

  return { window, document, localStorage, elements };
}

function bootApp(preSeededStorage = {}) {
  const env = createMockDom();
  for (const [k, v] of Object.entries(preSeededStorage)) {
    env.localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v));
  }
  const dataCode = fs.readFileSync(path.join(ROOT, "data.js"), "utf8");
  const appCode = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const sandbox = {
    window: env.window,
    document: env.document,
    localStorage: env.localStorage,
    navigator: {},
    console,
    setTimeout,
    clearTimeout
  };
  vm.createContext(sandbox);
  vm.runInContext(dataCode, sandbox);
  vm.runInContext(appCode, sandbox);
  return { app: env.window.__NAGOYA_GUIDE_APP__, ...env };
}

test("1. Data integrity: v2026.8 schema & Day 1 vs Day 4 schedule alignment", () => {
  const { window } = bootApp();
  const data = window.NAGOYA_GUIDE_DATA;
  assert.equal(data.meta.version, "2026.8");
  assert.equal(data.days.length, 4);
  assert.equal(data.souvenirList.length, 13);
  assert.equal(data.carFragranceList.length, 8);

  // Ensure SHIRO & Tree of Life no longer instruct shopping on Day 1 (when HO1389 lands at 19:40)
  const shiro = data.carFragranceList.find(i => i.id === "gift-06");
  const hinoki = data.carFragranceList.find(i => i.id === "gift-08");
  assert.ok(!shiro.note.includes("Day 1"), "SHIRO note should reference Day 4 instead of Day 1");
  assert.ok(!hinoki.note.includes("Day 1"), "Tree of Life note should reference Day 4 instead of Day 1");
});

test("2. Version migration: rebases stale localStorage onto v2026.8 while preserving custom stops", () => {
  const staleV2Data = {
    meta: { version: "2026.2", closureSummary: "OLD STALE SUMMARY" },
    days: [
      {
        id: "day2",
        shortLabel: "D2",
        stops: [
          { id: "old-official", time: "10:00", name: "Old Stale Stop", category: "landmark" },
          { id: "custom-coffee-1", time: "11:15", name: "KANNON COFFEE Custom", category: "coffee", custom: true }
        ]
      }
    ]
  };

  const { app } = bootApp({ nagoya_guide_custom_data_v1: staleV2Data });
  assert.equal(app.state.data.meta.version, "2026.8");
  assert.notEqual(app.state.data.meta.closureSummary, "OLD STALE SUMMARY");

  const day2 = app.state.data.days.find(d => d.id === "day2");
  assert.ok(day2.stops.some(s => s.id === "d2-toyota"), "Official v2026.8 stops restored");
  assert.ok(!day2.stops.some(s => s.id === "old-official"), "Outdated official stops discarded");
  assert.ok(day2.stops.some(s => s.id === "custom-coffee-1"), "User custom stop preserved across upgrade");

  // Verify chronological placement: 09:30 (Toyota) -> 11:15 (Custom) -> 12:15 (Noritake)
  const times = day2.stops.map(s => s.time);
  const idxToyota = times.indexOf("09:30");
  const idxCustom = times.indexOf("11:15");
  const idxNoritake = times.indexOf("12:15");
  assert.ok(idxToyota < idxCustom && idxCustom < idxNoritake, "Custom stop sorted chronologically");
});

test("3. JSON Import: chronological sorting, markdown code-fence stripping, and XSS escaping", () => {
  const { app, elements } = bootApp();
  app.switchNav("day1");

  const fencedPayload = "```json\n" + JSON.stringify([
    {
      dayId: "day1",
      time: "20:15",
      name: "<img src=x onerror=alert(1)>Komeda",
      category: "coffee",
      tip: "Safe tip"
    }
  ]) + "\n```";

  const ok = app.importJsonPayload(fencedPayload);
  assert.equal(ok, true);

  const day1 = app.state.data.days.find(d => d.id === "day1");
  // 19:40 -> 20:15 -> 20:50
  assert.equal(day1.stops[1].time, "20:15");
  const renderedHtml = elements.get("timeline-list").innerHTML;
  assert.ok(!renderedHtml.includes("<img src=x"), "Raw XSS tag must never appear unescaped in innerHTML");
  assert.ok(renderedHtml.includes("&lt;img src=x onerror=alert(1)&gt;Komeda"));
});

test("4. Defensive schema normalization: importing partial backup without meta does not crash", () => {
  const { app } = bootApp();
  const partialBackup = JSON.stringify({
    days: [{ id: "day1", shortLabel: "D1", title: "Minimal Day", stops: [{ name: "Test Spot", time: "09:00" }] }],
    savedChecks: { "souv-01": true }
  });
  const ok = app.importJsonPayload(partialBackup);
  assert.equal(ok, true);
  assert.equal(app.state.checks["souv-01"], true);
  assert.ok(app.state.data.meta && app.state.data.meta.version);
});

test("5. Sub-tab progress bar awareness & async Google Fonts promotion", () => {
  const { app, elements } = bootApp({
    nagoya_guide_checks_v1: { "souv-01": true, "souv-02": true, "souv-03": true }
  });

  // Verify Google Fonts link was promoted from media="print" to media="all"
  assert.equal(elements.get("google-fonts-css").media, "all");

  app.switchNav("prep");
  app.switchPrepTab("souvenirs");
  assert.equal(elements.get("progress-label").textContent, "伴手礼采购完成度");
  assert.equal(elements.get("progress-count").textContent, "3 / 13");
  assert.equal(elements.get("prep-tab-count-souvenirs").textContent, "3/13");
});

test("6. Static assets & Service Worker cache manifest consistency", () => {
  const swCode = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const htmlCode = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(swCode.includes("styles.css?v=2026.8"));
  assert.ok(swCode.includes("data.js?v=2026.8"));
  assert.ok(swCode.includes("app.js?v=2026.8"));
  assert.ok(htmlCode.includes("styles.css?v=2026.8"));
});
