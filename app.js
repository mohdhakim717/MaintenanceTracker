(() => {
  "use strict";

  const STORAGE_KEY = "torque_threads_db_v1";
  const PREFS_KEY = "torque_threads_prefs_v1";

  const SERVICE_PRESETS = [
    { type: "engine_oil", label: "Engine Oil & Filter", interval: 5000 },
    { type: "chain_lube", label: "Chain Clean & Lube", interval: 500 },
    { type: "tire_rotation", label: "Tire Rotation & Alignment", interval: 10000 },
    { type: "brake_pad", label: "Brake Pads Inspection", interval: 20000 },
    { type: "air_filter", label: "Air & Cabin Filter", interval: 15000 },
    { type: "cvt_fluid", label: "CVT Gearbox Fluid", interval: 40000 },
    { type: "spark_plug", label: "Spark Plug & Coolant", interval: 10000 },
    { type: "battery", label: "Battery Check", interval: 30000 }
  ];

  const DEFAULT_DATA = {
    vehicles: [
      {
        id: "veh_demo_01",
        name: "Myvi Daily",
        plate: "DEMO 01",
        make: "Perodua",
        model: "Myvi 1.5 AV",
        year: 2022,
        type: "car",
        current_mileage: 48250,
        unit: "km",
        notes: "Primary commuter car (sample data)",
        created_at: "2026-01-10T08:00:00Z",
        updated_at: "2026-12-28T07:30:00Z"
      },
      {
        id: "veh_demo_02",
        name: "Y15ZR Ride",
        plate: "DEMO 02",
        make: "Yamaha",
        model: "Y15ZR V2",
        year: 2021,
        type: "motorcycle",
        current_mileage: 19420,
        unit: "km",
        notes: "Weekend & city bike (sample data)",
        created_at: "2026-02-14T09:00:00Z",
        updated_at: "2026-12-26T18:10:00Z"
      }
    ],
    rules: [
      {
        id: "rule_01",
        vehicle_id: "veh_demo_01",
        service_type: "engine_oil",
        label: "Engine Oil & Filter",
        interval_km: 5000,
        last_service_mileage: 45000,
        last_service_date: "2026-09-12",
        warning_threshold_km: 750,
        active: true,
        notes: "Fully synthetic 0W-20"
      },
      {
        id: "rule_02",
        vehicle_id: "veh_demo_01",
        service_type: "brake_pad",
        label: "Brake Pads Inspection",
        interval_km: 20000,
        last_service_mileage: 30000,
        last_service_date: "2025-11-20",
        warning_threshold_km: 2000,
        active: true,
        notes: "Check front & rear pads"
      },
      {
        id: "rule_03",
        vehicle_id: "veh_demo_01",
        service_type: "tire_rotation",
        label: "Tire Rotation & Alignment",
        interval_km: 10000,
        last_service_mileage: 40000,
        last_service_date: "2026-06-05",
        warning_threshold_km: 1000,
        active: true,
        notes: "Rotate X-pattern"
      },
      {
        id: "rule_04",
        vehicle_id: "veh_demo_01",
        service_type: "air_filter",
        label: "Air & Cabin Filter",
        interval_km: 15000,
        last_service_mileage: 32000,
        last_service_date: "2026-01-18",
        warning_threshold_km: 1500,
        active: true,
        notes: "Replace before next major service"
      },
      {
        id: "rule_05",
        vehicle_id: "veh_demo_01",
        service_type: "cvt_fluid",
        label: "CVT Gearbox Fluid",
        interval_km: 40000,
        last_service_mileage: 20000,
        last_service_date: "2025-02-10",
        warning_threshold_km: 3000,
        active: true,
        notes: "Perodua genuine CVT fluid"
      },
      {
        id: "rule_06",
        vehicle_id: "veh_demo_02",
        service_type: "engine_oil",
        label: "Engine Oil Change",
        interval_km: 2000,
        last_service_mileage: 17800,
        last_service_date: "2026-11-01",
        warning_threshold_km: 300,
        active: true,
        notes: "10W-40 semi-synthetic"
      },
      {
        id: "rule_07",
        vehicle_id: "veh_demo_02",
        service_type: "chain_lube",
        label: "Chain Clean & Lube",
        interval_km: 500,
        last_service_mileage: 19050,
        last_service_date: "2026-12-18",
        warning_threshold_km: 100,
        active: true,
        notes: "Quick check every 500 km"
      },
      {
        id: "rule_08",
        vehicle_id: "veh_demo_02",
        service_type: "spark_plug",
        label: "Spark Plug & Coolant",
        interval_km: 10000,
        last_service_mileage: 10000,
        last_service_date: "2025-08-22",
        warning_threshold_km: 1000,
        active: true,
        notes: "NGK Iridium check"
      }
    ],
    logs: [
      {
        id: "log_01",
        vehicle_id: "veh_demo_01",
        service_type: "engine_oil",
        title: "Engine Oil & Filter",
        mileage: 45000,
        cost: 185,
        workshop: "Perodua Service Centre PJ",
        notes: "Switched to 0W-20 fully synthetic. Drain plug washer replaced.",
        next_due_mileage: 50000,
        interval_km: 5000,
        date: "2026-09-12",
        created_at: "2026-09-12T10:30:00Z"
      },
      {
        id: "log_02",
        vehicle_id: "veh_demo_02",
        service_type: "chain_lube",
        title: "Chain Clean & Lube",
        mileage: 19050,
        cost: 25,
        workshop: "Home Garage",
        notes: "Cleaned with kerosene, tightened slack, applied O-ring lube.",
        next_due_mileage: 19550,
        interval_km: 500,
        date: "2026-12-18",
        created_at: "2026-12-18T17:15:00Z"
      },
      {
        id: "log_03",
        vehicle_id: "veh_demo_02",
        service_type: "engine_oil",
        title: "Engine Oil Change",
        mileage: 17800,
        cost: 48,
        workshop: "AHH Motor Workshop",
        notes: "10W-40 Yamalube + checked brake fluid level.",
        next_due_mileage: 19800,
        interval_km: 2000,
        date: "2026-11-01",
        created_at: "2026-11-01T14:20:00Z"
      },
      {
        id: "log_04",
        vehicle_id: "veh_demo_01",
        service_type: "tire_rotation",
        title: "Tire Rotation & Alignment",
        mileage: 40000,
        cost: 90,
        workshop: "Lim Tayar Subang",
        notes: "Front tires swapped to rear. Alignment slightly off on front-left, adjusted.",
        next_due_mileage: 50000,
        interval_km: 10000,
        date: "2026-06-05",
        created_at: "2026-06-05T11:00:00Z"
      },
      {
        id: "log_05",
        vehicle_id: "veh_demo_01",
        service_type: "air_filter",
        title: "Air & Cabin Filter",
        mileage: 32000,
        cost: 75,
        workshop: "Self Service",
        notes: "Installed HEPA cabin filter and cleaned throttle intake duct.",
        next_due_mileage: 47000,
        interval_km: 15000,
        date: "2026-01-18",
        created_at: "2026-01-18T09:45:00Z"
      }
    ],
    mileageLogs: [
      {
        id: "odo_01",
        vehicle_id: "veh_demo_01",
        mileage: 48250,
        date: "2026-12-28",
        source: "manual",
        notes: "Morning commute check-in",
        created_at: "2026-12-28T07:30:00Z"
      },
      {
        id: "odo_02",
        vehicle_id: "veh_demo_01",
        mileage: 47800,
        date: "2026-12-15",
        source: "manual",
        notes: "After weekend trip to Melaka",
        created_at: "2026-12-15T20:15:00Z"
      },
      {
        id: "odo_03",
        vehicle_id: "veh_demo_02",
        mileage: 19420,
        date: "2026-12-26",
        source: "manual",
        notes: "Weekend ride check-in",
        created_at: "2026-12-26T18:10:00Z"
      },
      {
        id: "odo_04",
        vehicle_id: "veh_demo_02",
        mileage: 19050,
        date: "2026-12-18",
        source: "service",
        notes: "Chain Clean & Lube",
        created_at: "2026-12-18T17:15:00Z"
      }
    ],
    settings: [
      { key: "currency", value: "MYR", description: "Currency symbol" },
      { key: "distance_unit", value: "km", description: "Distance unit" },
      { key: "default_warning_km", value: "500", description: "Warning threshold" },
      { key: "app_name", value: "Torque Threads", description: "App display name" }
    ]
  };

  const DEFAULT_PREFS = {
    theme: "dark",
    currency: "MYR",
    unit: "km",
    appsScriptUrl: "",
    syncToken: "",
    sheetUrl: "",
    folderUrl: "",
    lastSyncedAt: null,
    syncStatus: "local", // local | synced | pending | error
    pendingQueue: []
  };

  // App State
  let db = loadJson(STORAGE_KEY, DEFAULT_DATA);
  let prefs = { ...DEFAULT_PREFS, ...loadJson(PREFS_KEY, {}) };
  let activeView = "feed";
  let feedFilter = "all"; // all | service | mileage | <vehicle_id>
  let alertFilter = "all"; // all | overdue | soon | ok
  let garageTab = "vehicles"; // vehicles | rules | history
  let searchQuery = "";
  let composeMode = "service";
  let selectedServiceType = "custom";
  let deferredInstallPrompt = null;

  // Helpers
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return structuredClone(fallback);
      return JSON.parse(raw);
    } catch {
      return structuredClone(fallback);
    }
  }

  function saveDb() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }

  function savePrefs() {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    updateSyncIndicators();
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtNum(n) {
    const num = Number(n);
    if (!Number.isFinite(num)) return "0";
    return Math.round(num).toLocaleString("en-US");
  }

  function fmtMoney(n) {
    const num = Number(n);
    if (!Number.isFinite(num) || num <= 0) return "";
    const symbol = prefs.currency === "MYR" ? "RM" : prefs.currency === "SGD" ? "S$" : "$";
    return `${symbol} ${num.toFixed(num % 1 === 0 ? 0 : 2)}`;
  }

  function todayStr() {
    const d = new Date();
    const off = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - off).toISOString().slice(0, 10);
  }

  function relativeTime(isoOrDate) {
    if (!isoOrDate) return "";
    const d = new Date(isoOrDate);
    if (Number.isNaN(d.getTime())) return String(isoOrDate);
    const diffMs = Date.now() - d.getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return "now";
    if (mins < 60) return `${mins}m`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h`;
    const days = Math.floor(hrs / 24);
    if (days < 30) return `${days}d`;
    return d.toLocaleDateString("en-MY", { day: "numeric", month: "short" });
  }

  function vehicleById(id) {
    return db.vehicles.find((v) => v.id === id) || null;
  }

  function vehicleHandle(v) {
    if (!v) return "vehicle";
    return v.plate ? v.plate.toLowerCase().replace(/\s+/g, "") : v.name.toLowerCase().replace(/\s+/g, "_");
  }

  function vehicleIcon(type) {
    if (type === "motorcycle") {
      return `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="5.8" cy="15.8" r="3" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="18.2" cy="15.8" r="3" stroke="currentColor" stroke-width="1.8"/>
        <path d="M5.8 15.8l4.5-6.2h4l2.4 3.4M10.3 9.6l1.7 6.2h6.2M13.5 6.8h2.6l1.2 2.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    if (type === "truck") {
      return `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 7.5h11v8H3v-8Zm11 2.5h4l3 3v2.5h-7V10Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="7" cy="16.5" r="2" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="17.5" cy="16.5" r="2" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 13l2-5h11l2 5M3.5 13h17v4.2a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-.7H6.5v.7a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V13Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="7.2" cy="14.9" r="1" fill="currentColor"/>
      <circle cx="16.8" cy="14.9" r="1" fill="currentColor"/>
    </svg>`;
  }

  function showToast(msg) {
    const stack = document.getElementById("toastStack");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  // Due calculation logic
  function evaluateRule(rule) {
    const v = vehicleById(rule.vehicle_id);
    if (!v) return null;
    const current = Number(v.current_mileage) || 0;
    const last = Number(rule.last_service_mileage) || 0;
    const interval = Number(rule.interval_km) || 0;
    const warnKm = Number(rule.warning_threshold_km) || 500;
    const nextDue = last + interval;
    const remaining = nextDue - current;
    const used = Math.max(0, current - last);
    const pct = interval > 0 ? Math.min(100, Math.round((used / interval) * 100)) : 0;

    let status = "ok";
    if (remaining <= 0) status = "overdue";
    else if (remaining <= warnKm) status = "soon";

    return {
      ...rule,
      vehicle: v,
      current,
      nextDue,
      remaining,
      pct,
      status
    };
  }

  function getEvaluatedRules() {
    return db.rules
      .filter((r) => String(r.active) !== "FALSE" && r.active !== false)
      .map(evaluateRule)
      .filter(Boolean)
      .sort((a, b) => a.remaining - b.remaining);
  }

  // Theme
  function applyTheme(theme) {
    prefs.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", prefs.theme);
    const meta = document.getElementById("metaThemeColor");
    if (meta) meta.setAttribute("content", prefs.theme === "dark" ? "#0a0a0a" : "#fafafa");
    savePrefs();
  }

  function toggleTheme() {
    applyTheme(prefs.theme === "dark" ? "light" : "dark");
  }

  // Sync Indicators
  function updateSyncIndicators() {
    const rules = getEvaluatedRules();
    const hasUrgent = rules.some((r) => r.status === "overdue" || r.status === "soon");
    const railAlertDot = document.getElementById("railAlertDot");
    const mobileAlertDot = document.getElementById("mobileAlertDot");
    if (railAlertDot) railAlertDot.hidden = !hasUrgent;
    if (mobileAlertDot) mobileAlertDot.hidden = !hasUrgent;

    const dot = document.getElementById("headerSyncDot");
    const label = document.getElementById("headerSyncLabel");
    const railSyncDot = document.getElementById("railSyncDot");

    if (!dot || !label) return;
    dot.className = "sync-dot";
    const pendingCount = (prefs.pendingQueue || []).length;

    if (!prefs.appsScriptUrl) {
      label.textContent = "Local";
      if (railSyncDot) railSyncDot.hidden = true;
    } else if (pendingCount > 0) {
      dot.classList.add("is-pending");
      label.textContent = `${pendingCount} pending`;
      if (railSyncDot) railSyncDot.hidden = false;
    } else if (prefs.syncStatus === "error") {
      dot.classList.add("is-error");
      label.textContent = "Sync error";
      if (railSyncDot) railSyncDot.hidden = false;
    } else {
      dot.classList.add("is-synced");
      label.textContent = "Sheets synced";
      if (railSyncDot) railSyncDot.hidden = true;
    }

    document.querySelectorAll(".unit-label").forEach((el) => (el.textContent = prefs.unit));
    document.querySelectorAll(".currency-label").forEach((el) => (el.textContent = prefs.currency));
  }

  // Google Sheets Sync (via secured Apps Script Web App)
  async function sendToAppsScript(action, payload) {
    if (!prefs.appsScriptUrl || !prefs.syncToken) return { ok: false, skipped: true };
    const res = await fetch(prefs.appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action, token: prefs.syncToken, payload })
    });
    return await res.json();
  }

  function queueSync(action, payload) {
    if (!prefs.appsScriptUrl || !prefs.syncToken) return;
    prefs.pendingQueue = prefs.pendingQueue || [];
    prefs.pendingQueue.push({ action, payload, ts: Date.now() });
    prefs.syncStatus = "pending";
    savePrefs();
    flushQueue();
  }

  async function flushQueue() {
    if (!prefs.appsScriptUrl || !prefs.syncToken || !navigator.onLine) return;
    if (!prefs.pendingQueue || prefs.pendingQueue.length === 0) return;

    const queue = [...prefs.pendingQueue];
    try {
      for (const item of queue) {
        const res = await sendToAppsScript(item.action, item.payload);
        if (!res.ok) throw new Error(res.error || "Sync rejected");
        prefs.pendingQueue.shift();
      }
      prefs.syncStatus = "synced";
      prefs.lastSyncedAt = new Date().toISOString();
      savePrefs();
    } catch (err) {
      prefs.syncStatus = "error";
      savePrefs();
      console.warn("Sheets sync queued for retry:", err);
    }
  }

  async function pullFromSheets() {
    if (!prefs.appsScriptUrl || !prefs.syncToken) {
      showToast("Enter your Web App URL and API Token in Settings first.");
      return;
    }
    try {
      showToast("Syncing from Google Sheets…");
      const json = await sendToAppsScript("read_all", {});
      if (!json.ok || !json.data) throw new Error(json.error || "Invalid response");

      const d = json.data;
      if (Array.isArray(d.vehicles) && d.vehicles.length) {
        db.vehicles = d.vehicles.map((v) => ({
          ...v,
          year: Number(v.year) || "",
          current_mileage: Number(v.current_mileage) || 0
        }));
      }
      if (Array.isArray(d.rules)) {
        db.rules = d.rules.map((r) => ({
          ...r,
          interval_km: Number(r.interval_km) || 0,
          last_service_mileage: Number(r.last_service_mileage) || 0,
          warning_threshold_km: Number(r.warning_threshold_km) || 500,
          active: String(r.active).toUpperCase() !== "FALSE"
        }));
      }
      if (Array.isArray(d.logs)) {
        db.logs = d.logs.map((l) => ({
          ...l,
          mileage: Number(l.mileage) || 0,
          cost: Number(l.cost) || 0,
          next_due_mileage: Number(l.next_due_mileage) || 0,
          interval_km: Number(l.interval_km) || 0,
          date: String(l.date || "").slice(0, 10)
        }));
      }
      if (Array.isArray(d.mileageLogs)) {
        db.mileageLogs = d.mileageLogs.map((m) => ({
          ...m,
          mileage: Number(m.mileage) || 0,
          date: String(m.date || "").slice(0, 10)
        }));
      }
      saveDb();
      prefs.pendingQueue = [];
      prefs.syncStatus = "synced";
      prefs.lastSyncedAt = new Date().toISOString();
      savePrefs();
      render();
      showToast("Pulled latest data from Google Sheets.");
    } catch (err) {
      prefs.syncStatus = "error";
      savePrefs();
      showToast("Sync failed: " + err.message);
    }
  }

  async function pushAllToSheets() {
    if (!prefs.appsScriptUrl) {
      showToast("Paste your Apps Script Web App URL first.");
      return;
    }
    try {
      showToast("Pushing all records to Google Sheets…");
      const res = await sendToAppsScript("sync_all", db);
      if (!res.ok) throw new Error(res.error || "Push failed");
      prefs.pendingQueue = [];
      prefs.syncStatus = "synced";
      prefs.lastSyncedAt = new Date().toISOString();
      savePrefs();
      render();
      showToast("All data saved to MaintenanceTracker DB.");
    } catch (err) {
      prefs.syncStatus = "error";
      savePrefs();
      showToast("Push failed: " + err.message);
    }
  }

  // Navigation
  function navigate(view) {
    activeView = view;
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      if (btn.classList.contains("rail-btn") || btn.classList.contains("bottom-btn")) {
        btn.classList.toggle("is-active", btn.dataset.nav === view);
      }
    });
    const titles = {
      feed: "For you",
      search: "Search",
      alerts: "Activity",
      garage: "Garage",
      settings: "Settings"
    };
    const titleEl = document.getElementById("headerTitle");
    if (titleEl) titleEl.textContent = titles[view] || "Torque";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Build combined chronological feed items
  function getFeedItems() {
    const items = [];
    db.logs.forEach((log) => {
      items.push({
        kind: "service",
        id: log.id,
        vehicle_id: log.vehicle_id,
        sortTime: new Date(log.created_at || log.date || 0).getTime(),
        data: log
      });
    });
    db.mileageLogs
      .filter((m) => m.source !== "service")
      .forEach((m) => {
        items.push({
          kind: "mileage",
          id: m.id,
          vehicle_id: m.vehicle_id,
          sortTime: new Date(m.created_at || m.date || 0).getTime(),
          data: m
        });
      });
    return items.sort((a, b) => b.sortTime - a.sortTime);
  }

  // Renderers
  function render() {
    updateSyncIndicators();
    const container = document.getElementById("appView");
    if (!container) return;

    if (activeView === "feed") renderFeed(container);
    else if (activeView === "search") renderSearch(container);
    else if (activeView === "alerts") renderAlerts(container);
    else if (activeView === "garage") renderGarage(container);
    else if (activeView === "settings") renderSettings(container);
  }

  function renderThreadPost(item) {
    const v = vehicleById(item.vehicle_id);
    const name = v ? esc(v.name) : "Vehicle";
    const handle = `@${esc(vehicleHandle(v))}`;
    const avatar = v ? vehicleIcon(v.type) : vehicleIcon("car");

    if (item.kind === "service") {
      const log = item.data;
      const costStr = fmtMoney(log.cost);
      const nextDue = Number(log.next_due_mileage) || 0;
      const remaining = v && nextDue ? nextDue - Number(v.current_mileage || 0) : null;

      let statusPill = "";
      if (remaining !== null) {
        const matchedRule = db.rules.find((r) =>
          r.vehicle_id === log.vehicle_id && (
            r.label.toLowerCase() === String(log.title || "").toLowerCase() ||
            (log.service_type && log.service_type !== "custom" && r.service_type === log.service_type)
          )
        );
        const warnKm = matchedRule ? (Number(matchedRule.warning_threshold_km) || 500) : 500;
        if (remaining <= 0) {
          statusPill = `<span class="status-badge status-bad tabular">${fmtNum(Math.abs(remaining))} ${prefs.unit} overdue</span>`;
        } else if (remaining <= warnKm) {
          statusPill = `<span class="status-badge status-warn tabular">${fmtNum(remaining)} ${prefs.unit} left</span>`;
        } else {
          statusPill = `<span class="status-badge status-ok tabular">Next @ ${fmtNum(nextDue)} ${prefs.unit}</span>`;
        }
      }

      return `
        <article class="thread-post">
          <div class="thread-gutter">
            <div class="avatar">${avatar}</div>
            ${nextDue ? `<div class="thread-line"></div><div class="thread-reply-dot" title="Tracked interval"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>` : ""}
          </div>
          <div class="thread-main">
            <div class="thread-head">
              <div class="thread-author">
                <span class="author-name">${name}</span>
                <span class="author-handle">${handle}</span>
              </div>
              <span class="thread-time">${esc(relativeTime(log.created_at || log.date))}</span>
            </div>
            <div class="thread-title">${esc(log.title)}</div>
            ${log.notes ? `<p class="thread-body">${esc(log.notes)}</p>` : ""}
            <div class="thread-meta-row">
              <span class="meta-tag tabular">Odo <strong>${fmtNum(log.mileage)} ${prefs.unit}</strong></span>
              ${costStr ? `<span class="meta-tag tabular"><strong>${esc(costStr)}</strong></span>` : ""}
              ${log.workshop ? `<span class="meta-tag">${esc(log.workshop)}</span>` : ""}
              ${statusPill}
            </div>
            <div class="thread-actions">
              <button class="action-icon-btn" data-action="repeat-log" data-id="${esc(log.id)}" title="Log again at current mileage">
                <svg viewBox="0 0 24 24" fill="none"><path d="M17 2l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 13v1a4 4 0 0 1-4 4H3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                <span>Repeat</span>
              </button>
              <button class="action-icon-btn" data-action="edit-log" data-id="${esc(log.id)}" title="Edit service log">
                <svg viewBox="0 0 24 24" fill="none"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                <span>Edit</span>
              </button>
              <button class="action-icon-btn danger" data-action="delete-log" data-id="${esc(log.id)}" title="Delete log">
                <svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M9.5 7V5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M6.5 7l1 13h9l1-13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
            </div>
            ${nextDue ? `<div class="thread-sub-note tabular">Interval ${fmtNum(log.interval_km)} ${prefs.unit} · Logged ${esc(log.date || "")}</div>` : ""}
          </div>
        </article>
      `;
    }

    // Mileage check-in post
    const m = item.data;
    return `
      <article class="thread-post">
        <div class="thread-gutter">
          <div class="avatar">${avatar}</div>
        </div>
        <div class="thread-main">
          <div class="thread-head">
            <div class="thread-author">
              <span class="author-name">${name}</span>
              <span class="author-handle">${handle}</span>
            </div>
            <span class="thread-time">${esc(relativeTime(m.created_at || m.date))}</span>
          </div>
          <p class="thread-body tabular">Updated odometer to <strong>${fmtNum(m.mileage)} ${prefs.unit}</strong>${m.notes ? ` — ${esc(m.notes)}` : ""}</p>
          <div class="thread-actions">
            <button class="action-icon-btn" data-action="quick-service" data-vehicle="${esc(m.vehicle_id)}" title="Log service for this vehicle">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
              <span>Log service</span>
            </button>
            <button class="action-icon-btn danger" data-action="delete-mileage" data-id="${esc(m.id)}" title="Delete check-in">
              <svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M9.5 7V5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M6.5 7l1 13h9l1-13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderFeed(container) {
    const primaryVeh = db.vehicles[0] || null;
    const allItems = getFeedItems();
    const filtered = allItems.filter((item) => {
      if (feedFilter === "all") return true;
      if (feedFilter === "service") return item.kind === "service";
      if (feedFilter === "mileage") return item.kind === "mileage";
      return item.vehicle_id === feedFilter;
    });

    const urgentRules = getEvaluatedRules().filter((r) => r.status === "overdue" || r.status === "soon");

    const chips = [
      { id: "all", label: "All" },
      ...db.vehicles.map((v) => ({ id: v.id, label: v.name })),
      { id: "service", label: "Services" },
      { id: "mileage", label: "Mileage" }
    ];

    container.innerHTML = `
      <div class="quick-composer" id="inlineComposer">
        <div class="avatar avatar-sm">${primaryVeh ? vehicleIcon(primaryVeh.type) : vehicleIcon("car")}</div>
        <div class="quick-composer-prompt">Update mileage or log a service…</div>
        <button class="ghost-pill-btn" type="button">Post</button>
      </div>

      <div class="chip-scroll" role="tablist" aria-label="Feed filters">
        ${chips.map((c) => `
          <button class="chip-btn ${feedFilter === c.id ? "is-active" : ""}" data-feed-filter="${esc(c.id)}">${esc(c.label)}</button>
        `).join("")}
      </div>

      ${urgentRules.length > 0 && feedFilter === "all" ? `
        <div class="thread-post" style="background: var(--bg-hover); cursor: pointer;" id="urgentBanner">
          <div class="thread-gutter">
            <div class="avatar avatar-sm" style="color: ${urgentRules[0].status === "overdue" ? "var(--status-bad)" : "var(--status-warn)"};">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 8v5M12 16.5h.01" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/></svg>
            </div>
          </div>
          <div class="thread-main">
            <div class="thread-head">
              <span class="author-name">${urgentRules.length} maintenance item${urgentRules.length > 1 ? "s" : ""} need attention</span>
              <span class="thread-time">View →</span>
            </div>
            <p class="thread-body tabular" style="color: var(--text-secondary); font-size: 13.5px;">
              ${esc(urgentRules[0].vehicle.name)}: ${esc(urgentRules[0].label)} (${urgentRules[0].remaining <= 0 ? `${fmtNum(Math.abs(urgentRules[0].remaining))} ${prefs.unit} overdue` : `${fmtNum(urgentRules[0].remaining)} ${prefs.unit} left`})
            </p>
          </div>
        </div>
      ` : ""}

      <div id="feedList">
        ${filtered.length
          ? filtered.map(renderThreadPost).join("")
          : `<div class="empty-state">
              <p>No maintenance threads here yet.</p>
              <button class="pill-submit" id="emptyComposeBtn">Log first service</button>
            </div>`
        }
      </div>
    `;

    container.querySelector("#inlineComposer")?.addEventListener("click", () => openCompose("service"));
    container.querySelector("#emptyComposeBtn")?.addEventListener("click", () => openCompose("service"));
    container.querySelector("#urgentBanner")?.addEventListener("click", () => navigate("alerts"));
    container.querySelectorAll("[data-feed-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        feedFilter = btn.dataset.feedFilter;
        renderFeed(container);
      });
    });
    bindFeedActions(container);
  }

  function renderSearch(container) {
    const q = searchQuery.trim().toLowerCase();
    const items = getFeedItems().filter((item) => {
      if (!q) return true;
      const v = vehicleById(item.vehicle_id);
      const hay = [
        v?.name,
        v?.plate,
        v?.make,
        v?.model,
        item.data.title,
        item.data.workshop,
        item.data.notes,
        item.data.service_type
      ].filter(Boolean).join(" ").toLowerCase();
      return hay.includes(q);
    });

    const topics = ["oil", "chain", "tire", "brake", "filter", "home garage"];

    container.innerHTML = `
      <div class="search-box-wrap">
        <div class="search-input-box">
          <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6.7" stroke="currentColor" stroke-width="1.9"/><path d="M16.2 16.2L20 20" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
          <input type="search" id="searchInput" placeholder="Search services, plates, workshops, notes…" value="${esc(searchQuery)}" autocomplete="off" />
        </div>
      </div>
      <div class="chip-scroll">
        ${topics.map((t) => `
          <button class="chip-btn ${q === t ? "is-active" : ""}" data-search-topic="${esc(t)}">${esc(t)}</button>
        `).join("")}
      </div>
      <div>
        ${items.length
          ? items.map(renderThreadPost).join("")
          : `<div class="empty-state"><p>No logs matched “${esc(searchQuery)}”.</p></div>`
        }
      </div>
    `;

    const input = container.querySelector("#searchInput");
    input?.focus();
    input?.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      const listEl = container.lastElementChild;
      const q2 = searchQuery.trim().toLowerCase();
      const filtered = getFeedItems().filter((item) => {
        if (!q2) return true;
        const v = vehicleById(item.vehicle_id);
        const hay = [v?.name, v?.plate, v?.make, v?.model, item.data.title, item.data.workshop, item.data.notes, item.data.service_type]
          .filter(Boolean).join(" ").toLowerCase();
        return hay.includes(q2);
      });
      listEl.innerHTML = filtered.length
        ? filtered.map(renderThreadPost).join("")
        : `<div class="empty-state"><p>No logs matched “${esc(searchQuery)}”.</p></div>`;
      bindFeedActions(listEl);
    });
    container.querySelectorAll("[data-search-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        searchQuery = searchQuery.toLowerCase() === btn.dataset.searchTopic ? "" : btn.dataset.searchTopic;
        renderSearch(container);
      });
    });
    bindFeedActions(container);
  }

  function renderAlerts(container) {
    const allRules = getEvaluatedRules();
    const filtered = allRules.filter((r) => {
      if (alertFilter === "all") return true;
      return r.status === alertFilter;
    });

    const counts = {
      all: allRules.length,
      overdue: allRules.filter((r) => r.status === "overdue").length,
      soon: allRules.filter((r) => r.status === "soon").length,
      ok: allRules.filter((r) => r.status === "ok").length
    };

    container.innerHTML = `
      <div class="chip-scroll">
        <button class="chip-btn ${alertFilter === "all" ? "is-active" : ""}" data-alert-filter="all">All (${counts.all})</button>
        <button class="chip-btn ${alertFilter === "overdue" ? "is-active" : ""}" data-alert-filter="overdue">Overdue (${counts.overdue})</button>
        <button class="chip-btn ${alertFilter === "soon" ? "is-active" : ""}" data-alert-filter="soon">Due soon (${counts.soon})</button>
        <button class="chip-btn ${alertFilter === "ok" ? "is-active" : ""}" data-alert-filter="ok">Healthy (${counts.ok})</button>
      </div>
      <div>
        ${filtered.length ? filtered.map((r) => {
          const badgeClass = r.status === "overdue" ? "status-bad" : r.status === "soon" ? "status-warn" : "status-ok";
          const fillClass = r.status === "overdue" ? "fill-bad" : r.status === "soon" ? "fill-warn" : "fill-ok";
          const badgeText = r.status === "overdue"
            ? `${fmtNum(Math.abs(r.remaining))} ${prefs.unit} overdue`
            : `${fmtNum(r.remaining)} ${prefs.unit} left`;

          return `
            <div class="alert-row">
              <div class="avatar avatar-sm">${vehicleIcon(r.vehicle.type)}</div>
              <div class="alert-content">
                <div class="alert-title-row">
                  <span class="author-name">${esc(r.label)}</span>
                  <span class="status-badge ${badgeClass} tabular">${badgeText}</span>
                </div>
                <div class="alert-sub tabular">
                  ${esc(r.vehicle.name)} · ${esc(r.vehicle.plate)} · Current ${fmtNum(r.current)} ${prefs.unit}
                </div>
                <div class="progress-track">
                  <div class="progress-fill ${fillClass}" style="width: ${Math.max(4, r.pct)}%;"></div>
                </div>
                <div class="progress-labels tabular">
                  <span>Last ${fmtNum(r.last_service_mileage)} ${prefs.unit}</span>
                  <span>Due ${fmtNum(r.nextDue)} ${prefs.unit}</span>
                </div>
              </div>
              <div class="alert-cta">
                <button class="mini-btn solid" data-action="mark-done" data-rule-id="${esc(r.id)}">Done</button>
                <button class="mini-btn" data-action="edit-rule" data-rule-id="${esc(r.id)}">Edit</button>
              </div>
            </div>
          `;
        }).join("") : `<div class="empty-state"><p>No maintenance alerts in this category.</p><button class="pill-submit" id="addRuleFromAlert">Add interval rule</button></div>`}
      </div>
    `;

    container.querySelectorAll("[data-alert-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        alertFilter = btn.dataset.alertFilter;
        renderAlerts(container);
      });
    });
    container.querySelector("#addRuleFromAlert")?.addEventListener("click", () => openRuleModal());
    container.querySelectorAll("[data-action='mark-done']").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rule = db.rules.find((x) => x.id === btn.dataset.ruleId);
        if (!rule) return;
        const v = vehicleById(rule.vehicle_id);
        openCompose("service", {
          vehicle_id: rule.vehicle_id,
          title: rule.label,
          service_type: rule.service_type,
          interval_km: rule.interval_km,
          mileage: v ? v.current_mileage : rule.last_service_mileage,
          notes: rule.notes || ""
        });
      });
    });
    container.querySelectorAll("[data-action='edit-rule']").forEach((btn) => {
      btn.addEventListener("click", () => openRuleModal(btn.dataset.ruleId));
    });
  }

  function renderGarage(container) {
    const totalSpend = db.logs.reduce((acc, l) => acc + (Number(l.cost) || 0), 0);
    const totalAlerts = getEvaluatedRules().filter((r) => r.status === "overdue" || r.status === "soon").length;

    let tabBody = "";
    if (garageTab === "vehicles") {
      tabBody = db.vehicles.length ? db.vehicles.map((v) => {
        const vRules = getEvaluatedRules().filter((r) => r.vehicle_id === v.id);
        const urgent = vRules.filter((r) => r.status === "overdue" || r.status === "soon").length;
        return `
          <div class="vehicle-row">
            <div class="avatar">${vehicleIcon(v.type)}</div>
            <div class="vehicle-info">
              <div class="thread-head">
                <div class="thread-author">
                  <span class="author-name">${esc(v.name)}</span>
                  <span class="author-handle">${esc(v.plate)}</span>
                </div>
                ${urgent > 0
                  ? `<span class="status-badge status-warn">${urgent} due</span>`
                  : `<span class="status-badge status-ok">All good</span>`
                }
              </div>
              <div class="author-handle">${esc([v.year, v.make, v.model].filter(Boolean).join(" "))}</div>
              <div class="vehicle-odo tabular">${fmtNum(v.current_mileage)} <span>${prefs.unit}</span></div>
              <div class="vehicle-btns">
                <button class="mini-btn solid" data-action="quick-odo" data-vehicle="${esc(v.id)}">Update odo</button>
                <button class="mini-btn" data-action="quick-service" data-vehicle="${esc(v.id)}">Log service</button>
                <button class="mini-btn" data-action="edit-vehicle" data-vehicle="${esc(v.id)}">Edit</button>
              </div>
            </div>
          </div>
        `;
      }).join("") : `<div class="empty-state"><p>Add your first vehicle to start tracking mileage.</p></div>`;
    } else if (garageTab === "rules") {
      const evalRules = getEvaluatedRules();
      tabBody = `
        <div style="padding: 12px 20px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
          <span class="author-handle">Mileage-based reminders</span>
          <button class="mini-btn solid" id="addRuleBtn">+ Add rule</button>
        </div>
        ${evalRules.length ? evalRules.map((r) => `
          <div class="vehicle-row">
            <div class="avatar avatar-sm">${vehicleIcon(r.vehicle.type)}</div>
            <div class="vehicle-info">
              <div class="thread-head">
                <span class="author-name">${esc(r.label)}</span>
                <span class="author-handle tabular">Every ${fmtNum(r.interval_km)} ${prefs.unit}</span>
              </div>
              <div class="author-handle tabular">${esc(r.vehicle.name)} · Last done @ ${fmtNum(r.last_service_mileage)} ${prefs.unit} · Next @ ${fmtNum(r.nextDue)} ${prefs.unit}</div>
              <div class="vehicle-btns">
                <button class="mini-btn" data-action="edit-rule" data-rule-id="${esc(r.id)}">Edit rule</button>
              </div>
            </div>
          </div>
        `).join("") : `<div class="empty-state"><p>No interval rules configured.</p></div>`}
      `;
    } else {
      tabBody = db.logs.length
        ? getFeedItems().filter((i) => i.kind === "service").map(renderThreadPost).join("")
        : `<div class="empty-state"><p>No service history recorded yet.</p></div>`;
    }

    container.innerHTML = `
      <div class="profile-header">
        <div class="profile-top">
          <div>
            <h2 class="profile-name">My Garage</h2>
            <div class="profile-handle">@maintenance_tracker · Google Sheets DB</div>
          </div>
          <div class="avatar avatar-lg">
            <svg viewBox="0 0 36 36" fill="none"><path d="M10.2 26.8A12 12 0 1 1 25.8 26.8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M18 18L24.5 11.8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="18" cy="18" r="2.6" fill="currentColor"/></svg>
          </div>
        </div>
        <p class="profile-bio">Mileage-first maintenance log synced to Google Drive → <strong>maintenance tracker</strong>.</p>
        <div class="profile-stats tabular">
          <span><strong>${db.vehicles.length}</strong> vehicles</span>
          <span><strong>${db.logs.length}</strong> services</span>
          <span><strong>${fmtMoney(totalSpend) || "RM 0"}</strong> spent</span>
          <span><strong>${totalAlerts}</strong> due soon</span>
        </div>
        <div class="profile-actions">
          <button class="outline-btn solid" id="addVehicleBtn">+ Add vehicle</button>
          <button class="outline-btn" id="garageSyncBtn">Sync Sheets</button>
        </div>
      </div>

      <div class="underline-tabs" role="tablist">
        <button class="tab-btn ${garageTab === "vehicles" ? "is-active" : ""}" data-garage-tab="vehicles">Vehicles</button>
        <button class="tab-btn ${garageTab === "rules" ? "is-active" : ""}" data-garage-tab="rules">Intervals</button>
        <button class="tab-btn ${garageTab === "history" ? "is-active" : ""}" data-garage-tab="history">History</button>
      </div>

      <div>${tabBody}</div>
    `;

    container.querySelector("#addVehicleBtn")?.addEventListener("click", () => openVehicleModal());
    container.querySelector("#addRuleBtn")?.addEventListener("click", () => openRuleModal());
    container.querySelector("#garageSyncBtn")?.addEventListener("click", () => {
      if (prefs.appsScriptUrl) pullFromSheets();
      else navigate("settings");
    });
    container.querySelectorAll("[data-garage-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        garageTab = btn.dataset.garageTab;
        renderGarage(container);
      });
    });
    container.querySelectorAll("[data-action='quick-odo']").forEach((btn) => {
      btn.addEventListener("click", () => openCompose("mileage", { vehicle_id: btn.dataset.vehicle }));
    });
    container.querySelectorAll("[data-action='quick-service']").forEach((btn) => {
      btn.addEventListener("click", () => openCompose("service", { vehicle_id: btn.dataset.vehicle }));
    });
    container.querySelectorAll("[data-action='edit-vehicle']").forEach((btn) => {
      btn.addEventListener("click", () => openVehicleModal(btn.dataset.vehicle));
    });
    container.querySelectorAll("[data-action='edit-rule']").forEach((btn) => {
      btn.addEventListener("click", () => openRuleModal(btn.dataset.ruleId));
    });
    bindFeedActions(container);
  }

  function renderSettings(container) {
    const lastSyncText = prefs.lastSyncedAt
      ? new Date(prefs.lastSyncedAt).toLocaleString("en-MY")
      : "Not synced yet";

    container.innerHTML = `
      <section class="settings-section">
        <h2 class="settings-heading">Secured Google Sheets Sync</h2>
        <p class="settings-desc">
          Your credentials and Sheet links are stored <strong>only on this device</strong> (never inside the public GitHub repository).
        </p>

        ${(prefs.sheetUrl || prefs.folderUrl) ? `
        <div class="settings-links">
          ${prefs.sheetUrl ? `<a class="link-chip" href="${esc(prefs.sheetUrl)}" target="_blank" rel="noopener noreferrer">Open Google Sheet ↗</a>` : ""}
          ${prefs.folderUrl ? `<a class="link-chip" href="${esc(prefs.folderUrl)}" target="_blank" rel="noopener noreferrer">Open Drive Folder ↗</a>` : ""}
        </div>` : ""}

        <label class="field-box" style="margin-bottom: 10px;">
          <span class="field-label">Apps Script Web App URL</span>
          <input type="url" id="appsScriptUrlInput" placeholder="https://script.google.com/macros/s/.../exec" value="${esc(prefs.appsScriptUrl)}" autocomplete="off" />
        </label>

        <label class="field-box" style="margin-bottom: 10px;">
          <span class="field-label">Secret API Token (must match Script Property <code>API_TOKEN</code>)</span>
          <input type="password" id="syncTokenInput" placeholder="Paste your secret token" value="${esc(prefs.syncToken)}" autocomplete="new-password" />
        </label>

        <div class="form-grid-2" style="margin-bottom: 10px;">
          <label class="field-box">
            <span class="field-label">Google Sheet URL (optional shortcut)</span>
            <input type="url" id="sheetUrlInput" placeholder="https://docs.google.com/spreadsheets/..." value="${esc(prefs.sheetUrl)}" autocomplete="off" />
          </label>
          <label class="field-box">
            <span class="field-label">Drive Folder URL (optional shortcut)</span>
            <input type="url" id="folderUrlInput" placeholder="https://drive.google.com/drive/folders/..." value="${esc(prefs.folderUrl)}" autocomplete="off" />
          </label>
        </div>

        <div class="vehicle-btns">
          <button class="mini-btn solid" id="saveSyncUrlBtn">Save &amp; Connect</button>
          <button class="mini-btn" id="pullSheetsBtn">Pull from Sheets</button>
          <button class="mini-btn" id="pushSheetsBtn">Push all to Sheets</button>
          <button class="mini-btn" id="clearCredsBtn">Clear Credentials</button>
        </div>

        <div class="status-line">
          <span class="sync-dot ${prefs.syncStatus === "synced" ? "is-synced" : prefs.syncStatus === "error" ? "is-error" : prefs.appsScriptUrl && prefs.syncToken ? "is-pending" : ""}"></span>
          <span>Last sync: ${esc(lastSyncText)}</span>
        </div>

        <ol class="code-steps">
          <li>Open your Google Sheet → <code>Extensions → Apps Script</code> and paste <code>apps-script/Code.gs</code>.</li>
          <li>Open <code>Project Settings → Script properties</code> and add <code>SPREADSHEET_ID</code> and a strong random <code>API_TOKEN</code>.</li>
          <li>Deploy as a <code>Web app</code> (Execute as: <strong>Me</strong>, Access: <strong>Anyone</strong>).</li>
          <li>Enter your <code>/exec</code> URL and matching <code>API_TOKEN</code> above, then tap <strong>Pull from Sheets</strong>.</li>
        </ol>
      </section>

      <section class="settings-section">
        <h2 class="settings-heading">Preferences</h2>
        <div class="form-grid-3">
          <label class="field-box">
            <span class="field-label">Theme</span>
            <select id="prefTheme">
              <option value="dark" ${prefs.theme === "dark" ? "selected" : ""}>Dark (OLED)</option>
              <option value="light" ${prefs.theme === "light" ? "selected" : ""}>Light</option>
            </select>
          </label>
          <label class="field-box">
            <span class="field-label">Currency</span>
            <select id="prefCurrency">
              <option value="MYR" ${prefs.currency === "MYR" ? "selected" : ""}>MYR (RM)</option>
              <option value="SGD" ${prefs.currency === "SGD" ? "selected" : ""}>SGD (S$)</option>
              <option value="USD" ${prefs.currency === "USD" ? "selected" : ""}>USD ($)</option>
            </select>
          </label>
          <label class="field-box">
            <span class="field-label">Unit</span>
            <select id="prefUnit">
              <option value="km" ${prefs.unit === "km" ? "selected" : ""}>km</option>
              <option value="mi" ${prefs.unit === "mi" ? "selected" : ""}>mi</option>
            </select>
          </label>
        </div>
      </section>

      <section class="settings-section">
        <h2 class="settings-heading">PWA &amp; Backup</h2>
        <p class="settings-desc">Works offline with local caching and queues updates automatically until back online.</p>
        <div class="vehicle-btns">
          ${deferredInstallPrompt ? `<button class="mini-btn solid" id="installPwaBtn">Install App</button>` : ""}
          <button class="mini-btn" id="exportCsvBtn">Export Logs CSV</button>
          <button class="mini-btn" id="resetSampleBtn">Reset Sample Data</button>
        </div>
      </section>
    `;

    container.querySelector("#saveSyncUrlBtn")?.addEventListener("click", () => {
      prefs.appsScriptUrl = container.querySelector("#appsScriptUrlInput").value.trim();
      prefs.syncToken = container.querySelector("#syncTokenInput").value.trim();
      prefs.sheetUrl = container.querySelector("#sheetUrlInput").value.trim();
      prefs.folderUrl = container.querySelector("#folderUrlInput").value.trim();
      prefs.syncStatus = prefs.appsScriptUrl && prefs.syncToken ? "pending" : "local";
      savePrefs();
      showToast(prefs.syncStatus === "pending" ? "Saved locally. Tap Pull from Sheets to verify." : "Saved local preferences.");
      renderSettings(container);
    });
    container.querySelector("#clearCredsBtn")?.addEventListener("click", () => {
      if (!confirm("Remove saved Web App URL, API Token, and Sheet links from this device?")) return;
      prefs.appsScriptUrl = "";
      prefs.syncToken = "";
      prefs.sheetUrl = "";
      prefs.folderUrl = "";
      prefs.syncStatus = "local";
      prefs.pendingQueue = [];
      savePrefs();
      showToast("Local credentials cleared.");
      renderSettings(container);
    });
    container.querySelector("#pullSheetsBtn")?.addEventListener("click", pullFromSheets);
    container.querySelector("#pushSheetsBtn")?.addEventListener("click", pushAllToSheets);
    container.querySelector("#prefTheme")?.addEventListener("change", (e) => applyTheme(e.target.value));
    container.querySelector("#prefCurrency")?.addEventListener("change", (e) => {
      prefs.currency = e.target.value;
      savePrefs();
      render();
    });
    container.querySelector("#prefUnit")?.addEventListener("change", (e) => {
      prefs.unit = e.target.value;
      savePrefs();
      render();
    });
    container.querySelector("#exportCsvBtn")?.addEventListener("click", exportLogsCsv);
    container.querySelector("#resetSampleBtn")?.addEventListener("click", () => {
      if (!confirm("Reset local cache back to starter sample data? (Does not delete your Google Sheet.)")) return;
      db = structuredClone(DEFAULT_DATA);
      saveDb();
      render();
      showToast("Sample data restored locally.");
    });
    container.querySelector("#installPwaBtn")?.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      renderSettings(container);
    });
  }

  function bindFeedActions(scope) {
    scope.querySelectorAll("[data-action='edit-log']").forEach((btn) => {
      btn.addEventListener("click", () => {
        const log = db.logs.find((l) => l.id === btn.dataset.id);
        if (log) openCompose("service", log, true);
      });
    });
    scope.querySelectorAll("[data-action='repeat-log']").forEach((btn) => {
      btn.addEventListener("click", () => {
        const log = db.logs.find((l) => l.id === btn.dataset.id);
        if (!log) return;
        const v = vehicleById(log.vehicle_id);
        openCompose("service", {
          vehicle_id: log.vehicle_id,
          service_type: log.service_type,
          title: log.title,
          mileage: v ? v.current_mileage : log.mileage,
          interval_km: log.interval_km,
          cost: log.cost,
          workshop: log.workshop,
          notes: ""
        });
      });
    });
    scope.querySelectorAll("[data-action='delete-log']").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (!confirm("Delete this service log?")) return;
        db.logs = db.logs.filter((l) => l.id !== id);
        saveDb();
        queueSync("delete_log", { id });
        render();
        showToast("Service log deleted.");
      });
    });
    scope.querySelectorAll("[data-action='delete-mileage']").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        db.mileageLogs = db.mileageLogs.filter((m) => m.id !== id);
        saveDb();
        render();
        showToast("Mileage check-in removed.");
      });
    });
    scope.querySelectorAll("[data-action='quick-service']").forEach((btn) => {
      btn.addEventListener("click", () => openCompose("service", { vehicle_id: btn.dataset.vehicle }));
    });
  }

  // Modal helpers
  function openModal(id) {
    document.getElementById(id).hidden = false;
  }

  function closeModal(id) {
    document.getElementById(id).hidden = true;
  }

  function populateVehicleSelect(selectEl, selectedId) {
    selectEl.innerHTML = db.vehicles.map((v) => `
      <option value="${esc(v.id)}" ${v.id === selectedId ? "selected" : ""}>${esc(v.name)} (${esc(v.plate)})</option>
    `).join("");
  }

  function setComposeMode(mode) {
    composeMode = mode;
    document.querySelectorAll("[data-compose-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.composeMode === mode);
    });
    document.getElementById("serviceFields").hidden = mode !== "service";
    document.getElementById("mileageFields").hidden = mode !== "mileage";
    document.getElementById("composeMileage").required = mode === "service";
    document.getElementById("composeDate").required = mode === "service";
    document.getElementById("odoMileage").required = mode === "mileage";
    updateComposePreview();
  }

  function updateComposePreview() {
    const vehId = document.getElementById("composeVehicle").value;
    const v = vehicleById(vehId);
    const odoSpan = document.getElementById("composeCurrentOdo");
    const avatarEl = document.getElementById("composeAvatar");
    const preview = document.getElementById("composePreview");

    if (v) {
      odoSpan.textContent = `Current: ${fmtNum(v.current_mileage)} ${prefs.unit}`;
      avatarEl.innerHTML = vehicleIcon(v.type);
    }

    if (composeMode === "service") {
      const m = Number(document.getElementById("composeMileage").value) || 0;
      const interval = Number(document.getElementById("composeInterval").value) || 0;
      if (m > 0 && interval > 0) {
        preview.textContent = `Next due at ${fmtNum(m + interval)} ${prefs.unit}`;
      } else {
        preview.textContent = "Add an interval to auto-track next due mileage.";
      }
    } else {
      const newOdo = Number(document.getElementById("odoMileage").value) || 0;
      if (v && newOdo > Number(v.current_mileage)) {
        const diff = newOdo - Number(v.current_mileage);
        preview.textContent = `+${fmtNum(diff)} ${prefs.unit} driven since last check-in`;
      } else {
        preview.textContent = "Updates your vehicle odometer and recalculates due alerts.";
      }
    }
  }

  function openCompose(mode = "service", prefill = {}, isEdit = false) {
    if (!db.vehicles.length) {
      showToast("Add a vehicle first.");
      openVehicleModal();
      return;
    }
    const vehSelect = document.getElementById("composeVehicle");
    populateVehicleSelect(vehSelect, prefill.vehicle_id || db.vehicles[0].id);
    const v = vehicleById(vehSelect.value);

    document.getElementById("composeEditId").value = isEdit ? prefill.id || "" : "";
    document.getElementById("composeModalTitle").textContent = isEdit ? "Edit log" : "New thread";
    document.getElementById("composeDeleteBtn").hidden = !isEdit;
    document.getElementById("composeHeadSpacer").hidden = isEdit;

    // Presets
    const presetsEl = document.getElementById("servicePresetChips");
    presetsEl.innerHTML = SERVICE_PRESETS.map((p) => `
      <button type="button" class="chip-btn" data-preset="${esc(p.type)}">${esc(p.label.split("&")[0].trim())}</button>
    `).join("");
    presetsEl.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = SERVICE_PRESETS.find((x) => x.type === btn.dataset.preset);
        if (!p) return;
        selectedServiceType = p.type;
        document.getElementById("composeTitle").value = p.label;
        document.getElementById("composeInterval").value = p.interval;
        updateComposePreview();
      });
    });

    selectedServiceType = prefill.service_type || "custom";
    document.getElementById("composeTitle").value = prefill.title || "";
    document.getElementById("composeMileage").value = prefill.mileage ?? (v ? v.current_mileage : "");
    document.getElementById("composeInterval").value = prefill.interval_km ?? 5000;
    document.getElementById("composeCost").value = prefill.cost ?? "";
    document.getElementById("composeDate").value = prefill.date || todayStr();
    document.getElementById("composeWorkshop").value = prefill.workshop || "";
    document.getElementById("composeNotes").value = prefill.notes || "";

    document.getElementById("odoMileage").value = v ? v.current_mileage : "";
    document.getElementById("odoDate").value = todayStr();
    document.getElementById("odoNotes").value = "";

    setComposeMode(mode);
    openModal("composeModal");
  }

  function openVehicleModal(vehicleId = null) {
    const v = vehicleId ? vehicleById(vehicleId) : null;
    document.getElementById("vehicleModalTitle").textContent = v ? "Edit vehicle" : "Add vehicle";
    document.getElementById("vehicleId").value = v ? v.id : "";
    document.getElementById("vehicleName").value = v ? v.name : "";
    document.getElementById("vehiclePlate").value = v ? v.plate : "";
    document.getElementById("vehicleMake").value = v ? v.make || "" : "";
    document.getElementById("vehicleModel").value = v ? v.model || "" : "";
    document.getElementById("vehicleYear").value = v ? v.year || "" : new Date().getFullYear();
    document.getElementById("vehicleType").value = v ? v.type || "car" : "car";
    document.getElementById("vehicleMileage").value = v ? v.current_mileage : 0;
    document.getElementById("vehicleNotes").value = v ? v.notes || "" : "";
    document.getElementById("vehicleDeleteBtn").hidden = !v;
    document.getElementById("vehicleHeadSpacer").hidden = !!v;
    openModal("vehicleModal");
  }

  function openRuleModal(ruleId = null) {
    if (!db.vehicles.length) {
      showToast("Add a vehicle first.");
      return;
    }
    const r = ruleId ? db.rules.find((x) => x.id === ruleId) : null;
    populateVehicleSelect(document.getElementById("ruleVehicle"), r ? r.vehicle_id : db.vehicles[0].id);
    const v = vehicleById(document.getElementById("ruleVehicle").value);

    document.getElementById("ruleModalTitle").textContent = r ? "Edit rule" : "New interval rule";
    document.getElementById("ruleId").value = r ? r.id : "";
    document.getElementById("ruleLabel").value = r ? r.label : "";
    document.getElementById("ruleType").value = r ? r.service_type : "engine_oil";
    document.getElementById("ruleInterval").value = r ? r.interval_km : 5000;
    document.getElementById("ruleLastMileage").value = r ? r.last_service_mileage : (v ? v.current_mileage : 0);
    document.getElementById("ruleWarnKm").value = r ? r.warning_threshold_km : 500;
    document.getElementById("ruleNotes").value = r ? r.notes || "" : "";
    document.getElementById("ruleDeleteBtn").hidden = !r;
    document.getElementById("ruleHeadSpacer").hidden = !!r;
    openModal("ruleModal");
  }

  function exportLogsCsv() {
    const headers = ["id", "vehicle", "plate", "title", "mileage", "cost", "workshop", "date", "next_due_mileage", "notes"];
    const rows = db.logs.map((l) => {
      const v = vehicleById(l.vehicle_id);
      return [l.id, v?.name || "", v?.plate || "", l.title, l.mileage, l.cost, l.workshop, l.date, l.next_due_mileage, l.notes]
        .map((val) => `"${String(val ?? "").replace(/"/g, '""')}"`)
        .join(",");
    });
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `maintenance-logs-${todayStr()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported maintenance logs CSV.");
  }

  // Event Binding
  function initEvents() {
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.nav));
    });
    document.getElementById("headerSyncPill")?.addEventListener("click", () => navigate("settings"));
    document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);
    document.getElementById("mobileThemeBtn")?.addEventListener("click", toggleTheme);

    ["railComposeBtn", "fabComposeBtn", "mobileComposeBtn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", () => openCompose("service"));
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });

    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.hidden = true;
      });
    });

    document.querySelectorAll("[data-compose-mode]").forEach((btn) => {
      btn.addEventListener("click", () => setComposeMode(btn.dataset.composeMode));
    });

    ["composeVehicle", "composeMileage", "composeInterval", "odoMileage"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", updateComposePreview);
      document.getElementById(id)?.addEventListener("change", () => {
        if (id === "composeVehicle") {
          const v = vehicleById(document.getElementById("composeVehicle").value);
          if (v && !document.getElementById("composeEditId").value) {
            document.getElementById("composeMileage").value = v.current_mileage;
            document.getElementById("odoMileage").value = v.current_mileage;
          }
        }
        updateComposePreview();
      });
    });

    // Compose Submit
    document.getElementById("composeForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const vehicle_id = document.getElementById("composeVehicle").value;
      const v = vehicleById(vehicle_id);
      if (!v) return;

      if (composeMode === "service") {
        const editId = document.getElementById("composeEditId").value;
        const title = document.getElementById("composeTitle").value.trim() || "Scheduled Maintenance";
        const mileage = Number(document.getElementById("composeMileage").value) || 0;
        const interval_km = Number(document.getElementById("composeInterval").value) || 0;
        const cost = Number(document.getElementById("composeCost").value) || 0;
        const date = document.getElementById("composeDate").value || todayStr();
        const workshop = document.getElementById("composeWorkshop").value.trim();
        const notes = document.getElementById("composeNotes").value.trim();
        const next_due_mileage = interval_km > 0 ? mileage + interval_km : 0;

        const record = {
          id: editId || uid("log"),
          vehicle_id,
          service_type: selectedServiceType,
          title,
          mileage,
          cost,
          workshop,
          notes,
          next_due_mileage,
          interval_km,
          date,
          created_at: new Date().toISOString()
        };

        if (editId) {
          const idx = db.logs.findIndex((l) => l.id === editId);
          if (idx !== -1) {
            record.created_at = db.logs[idx].created_at;
            db.logs[idx] = record;
          }
        } else {
          db.logs.unshift(record);
        }

        // Update vehicle current mileage if newer
        if (mileage > Number(v.current_mileage || 0)) {
          v.current_mileage = mileage;
          v.updated_at = new Date().toISOString();
          queueSync("upsert_vehicle", v);
        }

        // Update matching rule or offer automatic tracking
        const matchedRule = db.rules.find((r) =>
          r.vehicle_id === vehicle_id && (
            r.label.toLowerCase() === title.toLowerCase() ||
            (selectedServiceType !== "custom" && r.service_type === selectedServiceType)
          )
        );
        if (matchedRule && mileage >= Number(matchedRule.last_service_mileage || 0)) {
          matchedRule.last_service_mileage = mileage;
          matchedRule.last_service_date = date;
          if (interval_km > 0) matchedRule.interval_km = interval_km;
          queueSync("upsert_rule", matchedRule);
        }

        saveDb();
        queueSync("upsert_log", record);
        closeModal("composeModal");
        render();
        showToast(editId ? "Service log updated." : "Service posted to feed.");
      } else {
        const mileage = Number(document.getElementById("odoMileage").value) || 0;
        const date = document.getElementById("odoDate").value || todayStr();
        const notes = document.getElementById("odoNotes").value.trim();

        const entry = {
          id: uid("odo"),
          vehicle_id,
          mileage,
          date,
          source: "manual",
          notes,
          created_at: new Date().toISOString()
        };
        db.mileageLogs.unshift(entry);
        v.current_mileage = mileage;
        v.updated_at = new Date().toISOString();
        saveDb();
        queueSync("log_mileage", entry);
        queueSync("upsert_vehicle", v);
        closeModal("composeModal");
        render();
        showToast(`Odometer updated to ${fmtNum(mileage)} ${prefs.unit}.`);
      }
    });

    document.getElementById("composeDeleteBtn").addEventListener("click", () => {
      const editId = document.getElementById("composeEditId").value;
      if (!editId || !confirm("Delete this service log?")) return;
      db.logs = db.logs.filter((l) => l.id !== editId);
      saveDb();
      queueSync("delete_log", { id: editId });
      closeModal("composeModal");
      render();
      showToast("Service log deleted.");
    });

    // Vehicle Form Submit
    document.getElementById("vehicleForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("vehicleId").value || uid("veh");
      const existing = vehicleById(id);
      const record = {
        id,
        name: document.getElementById("vehicleName").value.trim(),
        plate: document.getElementById("vehiclePlate").value.trim().toUpperCase(),
        make: document.getElementById("vehicleMake").value.trim(),
        model: document.getElementById("vehicleModel").value.trim(),
        year: Number(document.getElementById("vehicleYear").value) || "",
        type: document.getElementById("vehicleType").value,
        current_mileage: Number(document.getElementById("vehicleMileage").value) || 0,
        unit: prefs.unit,
        notes: document.getElementById("vehicleNotes").value.trim(),
        created_at: existing ? existing.created_at : new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      if (existing) {
        const idx = db.vehicles.findIndex((x) => x.id === id);
        db.vehicles[idx] = record;
      } else {
        db.vehicles.push(record);
      }
      saveDb();
      queueSync("upsert_vehicle", record);
      closeModal("vehicleModal");
      render();
      showToast(existing ? "Vehicle updated." : "Vehicle added to Garage.");
    });

    document.getElementById("vehicleDeleteBtn").addEventListener("click", () => {
      const id = document.getElementById("vehicleId").value;
      if (!id || !confirm("Remove this vehicle from your garage?")) return;
      db.vehicles = db.vehicles.filter((v) => v.id !== id);
      saveDb();
      queueSync("delete_vehicle", { id });
      closeModal("vehicleModal");
      render();
      showToast("Vehicle removed.");
    });

    // Rule Form Submit
    document.getElementById("ruleForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("ruleId").value || uid("rule");
      const existing = db.rules.find((x) => x.id === id);
      const record = {
        id,
        vehicle_id: document.getElementById("ruleVehicle").value,
        service_type: document.getElementById("ruleType").value,
        label: document.getElementById("ruleLabel").value.trim(),
        interval_km: Number(document.getElementById("ruleInterval").value) || 5000,
        last_service_mileage: Number(document.getElementById("ruleLastMileage").value) || 0,
        last_service_date: existing?.last_service_date || todayStr(),
        warning_threshold_km: Number(document.getElementById("ruleWarnKm").value) || 500,
        active: true,
        notes: document.getElementById("ruleNotes").value.trim()
      };
      if (existing) {
        const idx = db.rules.findIndex((x) => x.id === id);
        db.rules[idx] = record;
      } else {
        db.rules.push(record);
      }
      saveDb();
      queueSync("upsert_rule", record);
      closeModal("ruleModal");
      render();
      showToast(existing ? "Interval rule updated." : "Interval rule created.");
    });

    document.getElementById("ruleDeleteBtn").addEventListener("click", () => {
      const id = document.getElementById("ruleId").value;
      if (!id || !confirm("Delete this maintenance rule?")) return;
      db.rules = db.rules.filter((r) => r.id !== id);
      saveDb();
      queueSync("delete_rule", { id });
      closeModal("ruleModal");
      render();
      showToast("Interval rule deleted.");
    });

    // Keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((m) => (m.hidden = true));
      }
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key.toLowerCase() === "n") {
        e.preventDefault();
        openCompose("service");
      } else if (e.key === "/") {
        e.preventDefault();
        navigate("search");
      }
    });

    window.addEventListener("online", () => {
      flushQueue();
    });

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (activeView === "settings") render();
    });
  }

  // Register Service Worker
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch((err) => {
        console.warn("SW registration skipped:", err);
      });
    });
  }

  // Boot
  applyTheme(prefs.theme);
  initEvents();
  render();

  if (prefs.appsScriptUrl && navigator.onLine) {
    if (prefs.pendingQueue && prefs.pendingQueue.length > 0) {
      flushQueue();
    } else {
      pullFromSheets();
    }
  }

  // Check URL shortcuts (?compose=service or ?compose=mileage)
  const params = new URLSearchParams(window.location.search);
  const composeShortcut = params.get("compose");
  if (composeShortcut === "service" || composeShortcut === "mileage") {
    openCompose(composeShortcut);
  }
})();
