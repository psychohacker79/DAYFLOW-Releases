(function () {
  "use strict";

  var THEME_KEY = "dayflow-site-theme";
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var themeLabel = document.getElementById("theme-toggle-label");

  function applyTheme(mode, persist) {
    var dark = mode === "dark";
    root.classList.toggle("dark", dark);
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
    }
    if (themeLabel) {
      themeLabel.textContent = dark ? "Light" : "Dark";
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
      } catch (_) {}
    }
  }

  var initialDark = root.classList.contains("dark");
  applyTheme(initialDark ? "dark" : "light", false);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(root.classList.contains("dark") ? "light" : "dark", true);
    });
  }

  // Interactive Screenshots Showcase
  var shotButtons = document.querySelectorAll("[data-shot-tab]");
  var shotImg = document.getElementById("showcase-img");
  var shotTitle = document.getElementById("showcase-title");
  var shotDesc = document.getElementById("showcase-desc");
  var shotList = document.getElementById("showcase-points");

  var SHOTS = {
    desktop: {
      src: "./assets/screenshots/desktop-dashboard-light.png",
      alt: "DAYFLOW Desktop Dashboard in Light Platinum Liquid Glass theme",
      title: "Desktop Workspace (1280px Light)",
      desc: "Full left sidebar navigation, daily progress ring, schedule preview, priority queue, mini calendar, and daily scratchpad.",
      points: [
        "Persistent sidebar navigation on desktop screens (>=1280px)",
        "Opaque, high-contrast cards paired with subtle frosted glass chrome",
        "Works identically in the Universal Web app and Windows desktop wrapper",
      ],
    },
    ipadDark: {
      src: "./assets/screenshots/ipad-dashboard-dark.png",
      alt: "DAYFLOW iPad Dashboard in Obsidian Dark Liquid Glass theme",
      title: "iPad & Tablet Portrait (889px Dark)",
      desc: "Compact top header and floating Liquid Glass bottom navigation dock tailored for touch and tablet ergonomics.",
      points: [
        "Floating translucent bottom dock adapts blur to device performance profile",
        "Zero horizontal overflow across tablet portrait and landscape sizes",
        "Restrained slate-blue accents maintain crisp contrast in dark obsidian mode",
      ],
    },
    ipadCalendar: {
      src: "./assets/screenshots/ipad-calendar-light.png",
      alt: "DAYFLOW iPad Calendar view with selected-day plan and notes",
      title: "Date-Isolated Calendar & Daily Notes (834px Light)",
      desc: "Month calendar paired with isolated daily task planning, priority filters, and local auto-saving notes.",
      points: [
        "Each calendar date maintains its own independent tasks and scratchpad notes",
        "Shows exact active storage backend (IndexedDB in browser, SQLite on Windows)",
        "One-tap switch to Full Planner Table or Board views",
      ],
    },
    mobile: {
      src: "./assets/screenshots/mobile-dashboard-dark.png",
      alt: "DAYFLOW Mobile Dashboard on 390px viewport in Dark theme",
      title: "Mobile Touch Viewport (390px Dark)",
      desc: "Single-column cards with safe-area padding above the floating dock and zoom-safe mobile form inputs.",
      points: [
        "Respects iOS/Android safe-area insets and 16px touch-input minimums",
        "Fast client hydration backed by local browser IndexedDB",
        "Installable to Home Screen for full-screen standalone use",
      ],
    },
  };

  shotButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-shot-tab");
      var item = SHOTS[key];
      if (!item || !shotImg) return;

      shotButtons.forEach(function (other) {
        other.setAttribute("aria-selected", other === btn ? "true" : "false");
      });

      shotImg.src = item.src;
      shotImg.alt = item.alt;
      if (shotTitle) shotTitle.textContent = item.title;
      if (shotDesc) shotDesc.textContent = item.desc;
      if (shotList) {
        shotList.textContent = "";
        item.points.forEach(function (pt) {
          var li = document.createElement("li");
          li.textContent = pt;
          shotList.appendChild(li);
        });
      }
    });
  });

  // PWA Installation Tabs
  var installButtons = document.querySelectorAll("[data-install-tab]");
  var installPanels = document.querySelectorAll("[data-install-panel]");

  installButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-install-tab");
      installButtons.forEach(function (other) {
        other.setAttribute("aria-selected", other === btn ? "true" : "false");
      });
      installPanels.forEach(function (panel) {
        panel.classList.toggle("hidden", panel.getAttribute("data-install-panel") !== key);
      });
    });
  });

  // Dynamically read live deployed Web/PWA build ID from ./web/index.html without touching 404 endpoints
  var buildBadge = document.getElementById("live-web-build-id");
  if (buildBadge && typeof fetch === "function") {
    fetch("./web/index.html", { cache: "no-store" })
      .then(function (res) {
        return res.ok ? res.text() : null;
      })
      .then(function (html) {
        if (!html) return;
        var match = html.match(/name="dayflow-build-id"\s+content="([^"]+)"/);
        if (match && match[1]) {
          buildBadge.textContent = match[1];
        }
      })
      .catch(function () {});
  }
})();
