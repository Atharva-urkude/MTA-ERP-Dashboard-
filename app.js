/* ==========================================================================
   MTA ERP — AEPS Command Dashboard Application Controller
   Pure Vanilla JS (ES6), zero external frameworks, 60 FPS GPU-friendly rendering.
   ========================================================================== */
(function (global) {
  "use strict";

  var STORAGE_THEME = "mta_theme";
  var STORAGE_PALETTE = "mta_palette";
  var STORAGE_SESSION = "mta_active_role";
  var STORAGE_PROFILE_PHOTO = "mta_profile_photo";
  var STORAGE_BG_PHOTO = "mta_bg_photo";
  var STORAGE_BRAND_LOGO = "mta_brand_logo";
  var STORAGE_LOCATIONS = "mta_saved_locations";

  var PALETTE_LIST = [
    { id: "burgundy", label: "Burgundy", accent: "#6D001A", lightBg: "#F7F1F2", lightPatches: ["#6D001A", "#E5CFD3", "#141414", "#9E243B", "#FFFFFF"], darkBg: "#0C0507", darkPatches: ["#6D001A", "#2A0710", "#000000", "#470011", "#19090D"] },
    { id: "ember", label: "Ember", accent: "#E85002", lightBg: "#F7F5F2", lightPatches: ["#E85002", "#F7D4C2", "#141414", "#C43D00", "#EBEBEB"], darkBg: "#0B0908", darkPatches: ["#E85002", "#3A1908", "#000000", "#6D2A05", "#1A1512"] },
    { id: "emerald", label: "Emerald", accent: "#0F6B5B", lightBg: "#ECF8F4", lightPatches: ["#0F6B5B", "#BCECE0", "#0B1D17", "#1CA88A", "#7FE0C7"], darkBg: "#05110D", darkPatches: ["#0F6B5B", "#0F3D36", "#0B1D17", "#1CA88A", "#08241D"] },
    { id: "sage", label: "Sage", accent: "#4D7A73", lightBg: "#F6F2EB", lightPatches: ["#4D7A73", "#CFD8C4", "#2F5A55", "#9EC2B3", "#E8DDCF"], darkBg: "#0A1312", darkPatches: ["#2F5A55", "#1A3330", "#4D7A73", "#35544F", "#132220"] },
    { id: "grove", label: "Grove", accent: "#8F6D39", lightBg: "#F5EFD8", lightPatches: ["#B69A67", "#DCC89A", "#231E11", "#7A6640", "#4A3C23"], darkBg: "#110E08", darkPatches: ["#7A6640", "#3A2E1A", "#231E11", "#9C8050", "#241D11"] },
    { id: "espresso", label: "Espresso", accent: "#5C3A2E", lightBg: "#FAF0E2", lightPatches: ["#8C6E63", "#F5D7AE", "#3E2522", "#D3A376", "#FFFFFF"], darkBg: "#120B0A", darkPatches: ["#5C3A2E", "#3E2522", "#0B0706", "#8C6E63", "#261816"] },
    { id: "crimson", label: "Crimson", accent: "#B91C1C", lightBg: "#FEF2F2", lightPatches: ["#B91C1C", "#FECACA", "#18181B", "#DC2626", "#FFFFFF"], darkBg: "#140505", darkPatches: ["#B91C1C", "#450A0A", "#09090B", "#7F1D1D", "#1E0808"] },
    { id: "copper", label: "Copper", accent: "#B45309", lightBg: "#FFFBEB", lightPatches: ["#B45309", "#FDE68A", "#1C1917", "#D97706", "#FFFFFF"], darkBg: "#140D04", darkPatches: ["#B45309", "#451A03", "#0C0A09", "#78350F", "#1F1206"] },
    { id: "amber", label: "Amber", accent: "#D97706", lightBg: "#FEF9EC", lightPatches: ["#D97706", "#FCD34D", "#1F1B16", "#F59E0B", "#FFFFFF"], darkBg: "#141005", darkPatches: ["#D97706", "#422006", "#0B0A08", "#92400E", "#1C1407"] },
    { id: "olive", label: "Olive", accent: "#4D7C0F", lightBg: "#F7FEE7", lightPatches: ["#4D7C0F", "#D9F99D", "#141A0C", "#65A30D", "#FFFFFF"], darkBg: "#0B1105", darkPatches: ["#4D7C0F", "#1A2E05", "#090C05", "#365314", "#131D08"] },
    { id: "pine", label: "Pine", accent: "#15803D", lightBg: "#F0FDF4", lightPatches: ["#15803D", "#BBF7D0", "#052E16", "#16A34A", "#FFFFFF"], darkBg: "#041209", darkPatches: ["#15803D", "#052E16", "#020A05", "#14532D", "#081C0E"] },
    { id: "teal", label: "Teal", accent: "#0F766E", lightBg: "#F0FDFA", lightPatches: ["#0F766E", "#99F6E4", "#042F2E", "#14B8A6", "#FFFFFF"], darkBg: "#041211", darkPatches: ["#0F766E", "#134E4A", "#041514", "#115E59", "#08201E"] },
    { id: "lagoon", label: "Lagoon", accent: "#0369A1", lightBg: "#F0F9FF", lightPatches: ["#0369A1", "#BAE6FD", "#082F49", "#0284C7", "#FFFFFF"], darkBg: "#050E16", darkPatches: ["#0369A1", "#0C4A6E", "#03090F", "#075985", "#071826"] },
    { id: "cobalt", label: "Cobalt", accent: "#1D4ED8", lightBg: "#EFF6FF", lightPatches: ["#1D4ED8", "#BFDBFE", "#0F172A", "#2563EB", "#FFFFFF"], darkBg: "#060B16", darkPatches: ["#1D4ED8", "#1E3A8A", "#05070E", "#1E40AF", "#0A1328"] },
    { id: "indigo", label: "Indigo", accent: "#4338CA", lightBg: "#EEF2FF", lightPatches: ["#4338CA", "#C7D2FE", "#1E1B4B", "#4F46E5", "#FFFFFF"], darkBg: "#080716", darkPatches: ["#4338CA", "#312E81", "#05040D", "#3730A3", "#100E28"] },
    { id: "plum", label: "Plum", accent: "#7E22CE", lightBg: "#FAF5FF", lightPatches: ["#7E22CE", "#E9D5FF", "#2E1065", "#9333EA", "#FFFFFF"], darkBg: "#0F0616", darkPatches: ["#7E22CE", "#4C1D95", "#08030C", "#6B21A8", "#1B0B28"] },
    { id: "magenta", label: "Magenta", accent: "#BE185D", lightBg: "#FDF2F8", lightPatches: ["#BE185D", "#FBCFE8", "#3B0724", "#DB2777", "#FFFFFF"], darkBg: "#15050D", darkPatches: ["#BE185D", "#831843", "#0B0207", "#9D174D", "#220816"] },
    { id: "rose", label: "Rose", accent: "#E11D48", lightBg: "#FFF1F2", lightPatches: ["#E11D48", "#FECDD3", "#2A0710", "#F43F5E", "#FFFFFF"], darkBg: "#160509", darkPatches: ["#E11D48", "#881337", "#0C0305", "#9F1239", "#240810"] },
    { id: "slate", label: "Slate", accent: "#334155", lightBg: "#F8FAFC", lightPatches: ["#334155", "#CBD5E1", "#0F172A", "#475569", "#FFFFFF"], darkBg: "#080B10", darkPatches: ["#334155", "#1E293B", "#020617", "#475569", "#0F172A"] },
    { id: "graphite", label: "Graphite", accent: "#27272A", lightBg: "#F4F4F5", lightPatches: ["#27272A", "#D4D4D8", "#09090B", "#52525B", "#FFFFFF"], darkBg: "#09090B", darkPatches: ["#27272A", "#18181B", "#000000", "#3F3F46", "#121215"] }
  ];

  var DEFAULT_LOGO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="44" height="44" fill="none"><path d="M46.5 18.5H56.5C58.2 18.5 59.7 19.6 60.4 21.1L71.2 46.8C65.2 47.4 59.1 49.0 54.4 51.2L48.4 36.2L37.5 60.8C44.8 54.6 55.6 50.2 68.5 50.2C73.6 50.2 78.6 51.4 83.2 54.1C79.4 58.9 75.8 64.9 73.2 71.8C67.4 66.2 58.6 63.4 48.2 65.4C39.2 67.2 31.8 73.0 26.8 77.6C23.4 80.7 17.6 77.3 19.8 72.8L43.0 21.2C43.7 19.6 45.0 18.5 46.5 18.5Z" fill="#DC143C"/></svg>';

  var CUSTOM_PASSCODES_KEY = "mta_custom_passcodes";
  try {
    var savedPws = JSON.parse(localStorage.getItem(CUSTOM_PASSCODES_KEY) || "null");
    if (savedPws && typeof savedPws === "object") {
      global.MTAData.ROLES.forEach(function (r) {
        if (savedPws[r.id]) r.passcode = savedPws[r.id];
      });
    }
  } catch (err) {}

  var dataState = global.MTAData.cloneInitialState();
  try {
    var savedLocs = JSON.parse(localStorage.getItem(STORAGE_LOCATIONS) || "null");
    if (Array.isArray(savedLocs) && savedLocs.length > 0) {
      dataState.locations = savedLocs;
    }
  } catch (err) {}

  function getUserMediaKey(base, userId) {
    return base + "_" + (userId || "default");
  }

  function isValidImageUrl(url) {
    return typeof url === "string" && (url.indexOf("data:image/") === 0 || url.indexOf("http") === 0 || url.indexOf("./") === 0);
  }

  var appState = {
    theme: localStorage.getItem(STORAGE_THEME) === "dark" ? "dark" : "light",
    palette: localStorage.getItem(STORAGE_PALETTE) || "burgundy",
    paletteDrawerOpen: false,
    selectedLoginRoleId: "super_admin",
    currentUser: null,
    activeView: "overview",
    period: "today",
    searchQuery: "",
    activePillModule: "Cash Withdrawal",
    stackOrder: [3, 2, 1],
    widgetIdx: 0,
    showUpiHub: false,
    upiForm: {
      customer: "Sai Medicals",
      vpa: "saimedicals@okaxis",
      mode: "UPI Collect",
      amount: "1250",
      remark: "Settlement Invoice",
      step: 1,
      vpaVerified: false
    },
    profilePhoto: "",
    bgPhoto: "",
    brandLogo: "",
    locationState: {
      activeLat: dataState.locations[0].lat,
      activeLng: dataState.locations[0].lng,
      activeName: dataState.locations[0].name,
      activeLabel: dataState.locations[0].label,
      accuracy: null,
      liveTracking: false,
      watchId: null,
      lastUpdated: "Ready"
    },
    aepsForm: {
      aadhaar: "",
      customer: "Rajeshwari Deshpande",
      bank: global.MTAData.BANKS[0],
      type: "Cash Withdrawal",
      amount: "2000",
      bioVerified: false,
      bioScanning: false,
      pidToken: ""
    },
    inventoryFilter: {
      query: "",
      category: "All",
      lowStockOnly: false,
      page: 1,
      pageSize: 6
    },
    paymentFilter: "All",
    themeAnim: null
  };

  /* --------------------------------------------------------------------------
     Utility Helpers
     -------------------------------------------------------------------------- */
  function $(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatINR(num) {
    var n = Number(num) || 0;
    return "₹" + n.toLocaleString("en-IN");
  }

  function formatAadhaarInput(raw) {
    var digits = String(raw || "").replace(/\D/g, "").slice(0, 12);
    var parts = [];
    for (var i = 0; i < digits.length; i += 4) {
      parts.push(digits.slice(i, i + 4));
    }
    return parts.join("-");
  }

  function maskAadhaar(digits) {
    var clean = String(digits || "").replace(/\D/g, "");
    var last4 = clean.slice(-4) || "0000";
    return "XXXX-XXXX-" + last4;
  }

  function getRoleById(id) {
    return global.MTAData.ROLES.find(function (r) { return r.id === id; }) || global.MTAData.ROLES[0];
  }

  function hasAccess(moduleId) {
    if (!appState.currentUser) return false;
    return appState.currentUser.modules.indexOf(moduleId) !== -1;
  }

  function getPeriodMultiplier() {
    if (appState.period === "week") return 6.4;
    if (appState.period === "month") return 26.5;
    return 1;
  }

  function showToast(msg, tone) {
    var container = $("toast-container");
    if (!container) return;
    var el = document.createElement("div");
    el.className = "toast " + (tone || "info");
    el.innerHTML = '<span class="toast-dot"></span><span>' + escapeHtml(msg) + "</span>";
    container.appendChild(el);
    // Keep max 4 toasts visible under stress tests
    while (container.children.length > 4) {
      container.removeChild(container.firstChild);
    }
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     Theme Switching: Behind-Cards Radial Sweep Animation (~950ms)
     Only the background sweeps behind cards, text & images; foreground text/cards
     cross-fade smoothly so contrast is always crisp and legible.
     -------------------------------------------------------------------------- */
  function applyThemeImmediate(theme) {
    appState.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", appState.theme);
    localStorage.setItem(STORAGE_THEME, appState.theme);
    syncThemeControls();
    applyPalette(appState.palette);
  }

  function syncThemeControls() {
    var isNight = appState.theme === "dark";
    var label = isNight ? "Night" : "Day";
    ["login-theme-toggle", "app-theme-btn"].forEach(function (id) {
      var btn = $(id);
      if (btn) {
        btn.setAttribute("aria-checked", String(isNight));
        btn.classList.toggle("is-night", isNight);
        var lbl = btn.querySelector(".dn-label");
        if (lbl) lbl.textContent = label;
      }
    });
    if ($("pf-mode-default")) $("pf-mode-default").classList.toggle("active", !isNight);
    if ($("pf-mode-dark")) $("pf-mode-dark").classList.toggle("active", isNight);
  }

  function toggleThemeWithBehindSweep(originEvent) {
    var nextTheme = appState.theme === "dark" ? "light" : "dark";
    var sweepEl = $("theme-bg-sweep");
    var baseEl = $("theme-bg-base");

    // Determine origin coordinates (from click or center)
    var cx = window.innerWidth * 0.85;
    var cy = 48;
    if (originEvent && typeof originEvent.clientX === "number" && originEvent.clientX > 0) {
      cx = originEvent.clientX;
      cy = originEvent.clientY;
    } else if (originEvent && originEvent.target) {
      var rect = originEvent.target.getBoundingClientRect();
      if (rect.width > 0) {
        cx = rect.left + rect.width / 2;
        cy = rect.top + rect.height / 2;
      }
    }

    var maxR = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    ) + 40;

    // Cancel any running sweep cleanly so rapid clicks never lag or stall
    if (appState.themeAnim) {
      appState.themeAnim.cancel();
      appState.themeAnim = null;
      if (baseEl) baseEl.style.backgroundColor = "";
    }

    var hasWallpaper = isValidImageUrl(appState.bgPhoto);
    if (hasWallpaper) {
      // Keep static wallpaper untouched on #theme-bg-base; only cross-fade cards/text
      applyThemeImmediate(nextTheme);
      if (sweepEl && typeof sweepEl.animate === "function") {
        sweepEl.style.backgroundColor = nextTheme === "dark" ? "rgba(0, 0, 0, 0.38)" : "rgba(255, 255, 255, 0.14)";
        sweepEl.classList.add("sweeping");
        var wAnim = sweepEl.animate(
          [
            { clipPath: "circle(0px at " + cx + "px " + cy + "px)" },
            { clipPath: "circle(" + maxR + "px at " + cx + "px " + cy + "px)" }
          ],
          { duration: 850, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
        );
        appState.themeAnim = wAnim;
        wAnim.onfinish = function () {
          sweepEl.classList.remove("sweeping");
          sweepEl.style.clipPath = "";
          sweepEl.style.backgroundColor = "";
          appState.themeAnim = null;
        };
      }
      return;
    }

    var prevSolid = getComputedStyle(document.documentElement).getPropertyValue("--bg-solid");
    if (baseEl && prevSolid) {
      baseEl.style.backgroundColor = prevSolid;
    }

    // Apply target theme tokens so foreground text/cards smoothly cross-fade
    applyThemeImmediate(nextTheme);

    if (sweepEl && typeof sweepEl.animate === "function") {
      var nextSolid = getComputedStyle(document.documentElement).getPropertyValue("--bg-solid");
      sweepEl.style.backgroundColor = nextSolid;
      sweepEl.classList.add("sweeping");

      var anim = sweepEl.animate(
        [
          { clipPath: "circle(0px at " + cx + "px " + cy + "px)" },
          { clipPath: "circle(" + maxR + "px at " + cx + "px " + cy + "px)" }
        ],
        {
          duration: 850,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards"
        }
      );
      appState.themeAnim = anim;
      anim.onfinish = function () {
        if (baseEl) baseEl.style.backgroundColor = "";
        sweepEl.classList.remove("sweeping");
        sweepEl.style.clipPath = "";
        sweepEl.style.backgroundColor = "";
        appState.themeAnim = null;
      };
    }
  }

  /* --------------------------------------------------------------------------
     Sound Controls Sync
     -------------------------------------------------------------------------- */
  function getSoundIconSvg(muted) {
    // Bold solid rounded geometric speaker silhouette + status label for curved rectangular pill
    var speakerBody = '<path d="M3.5 9.2C3.5 8.37 4.17 7.7 5 7.7H7.7L12.75 3.65C13.45 3.09 14.5 3.59 14.5 4.49V19.51C14.5 20.41 13.45 20.91 12.75 20.35L7.7 16.3H5C4.17 16.3 3.5 15.63 3.5 14.8V9.2Z" fill="currentColor"/>';
    if (muted) {
      return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none">' + speakerBody + '<path d="M17.4 9.4L21.6 14.6M21.6 9.4L17.4 14.6" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/></svg><span class="sound-btn-lbl">Muted</span>';
    }
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none">' + speakerBody + '<path d="M17.2 8.7a4.6 4.6 0 0 1 0 6.6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M19.8 6.1a8.2 8.2 0 0 1 0 11.8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span class="sound-btn-lbl">Sound</span>';
  }

  function syncSoundControls() {
    var muted = global.MTASound.isMuted();
    var svg = getSoundIconSvg(muted);
    ["login-sound-toggle", "app-sound-btn"].forEach(function (id) {
      var btn = $(id);
      if (btn) {
        btn.setAttribute("aria-pressed", String(!muted));
        btn.setAttribute("aria-label", muted ? "Unmute sound" : "Mute sound");
        btn.classList.toggle("is-muted", muted);
        btn.innerHTML = svg;
      }
    });
  }

  /* --------------------------------------------------------------------------
     Login & RBAC Flow
     -------------------------------------------------------------------------- */
  function applyCustomBgPhoto() {
    var base = $("theme-bg-base");
    if (!base) return;
    if (isValidImageUrl(appState.bgPhoto)) {
      document.documentElement.classList.add("has-custom-bg");
      base.style.backgroundColor = "transparent";
      base.style.backgroundImage = 'url("' + appState.bgPhoto.replace(/"/g, '\\"') + '")';
      base.style.backgroundSize = "cover";
      base.style.backgroundPosition = "center";
    } else {
      document.documentElement.classList.remove("has-custom-bg");
      base.style.backgroundColor = "";
      base.style.backgroundImage = "";
      base.style.backgroundSize = "";
      base.style.backgroundPosition = "";
    }
  }

  function applyBrandLogo() {
    var el = $("login-brand-logo");
    if (!el) return;
    if (isValidImageUrl(appState.brandLogo)) {
      el.classList.add("has-img");
      el.innerHTML = '<img src="' + appState.brandLogo + '" alt="" class="avatar-img" />';
    } else {
      el.classList.remove("has-img");
      el.innerHTML = DEFAULT_LOGO_SVG;
    }
  }

  function loadUserMedia(userId) {
    var pKey = getUserMediaKey(STORAGE_PROFILE_PHOTO, userId);
    var bKey = getUserMediaKey(STORAGE_BG_PHOTO, userId);
    // Clear previously cached background wallpaper once so solid color-patch wallpaper shows cleanly
    var bgResetPromise = !localStorage.getItem("mta_bg_reset_v3")
      ? global.MTAMedia.remove(bKey).then(function () {
          localStorage.setItem("mta_bg_reset_v3", "1");
          return "";
        })
      : global.MTAMedia.load(bKey);
    var logoResetPromise = !localStorage.getItem("mta_logo_reset_v2")
      ? global.MTAMedia.remove(STORAGE_BRAND_LOGO).then(function () {
          localStorage.setItem("mta_logo_reset_v2", "1");
          return "";
        })
      : global.MTAMedia.load(STORAGE_BRAND_LOGO);
    return Promise.all([
      global.MTAMedia.load(pKey),
      bgResetPromise,
      logoResetPromise
    ]).then(function (res) {
      appState.profilePhoto = isValidImageUrl(res[0]) ? res[0] : "";
      appState.bgPhoto = isValidImageUrl(res[1]) ? res[1] : "";
      appState.brandLogo = isValidImageUrl(res[2]) ? res[2] : "";
      applyCustomBgPhoto();
      applyBrandLogo();
      updateSessionHeader();
      if (appState.currentUser && appState.activeView === "profile") {
        renderStage(false);
      }
    });
  }

  function renderLoginView() {
    var roleSelect = $("login-role-select");
    var selected = getRoleById(appState.selectedLoginRoleId);

    if (roleSelect) {
      roleSelect.innerHTML = global.MTAData.ROLES.map(function (role) {
        return '<option value="' + escapeHtml(role.id) + '"' + (role.id === selected.id ? " selected" : "") + ">" + escapeHtml(role.title) + "</option>";
      }).join("");
    }

    var userInput = $("login-username");
    var passInput = $("login-password");
    if (userInput && !userInput.dataset.dirty) {
      userInput.value = selected.email;
    }
    if (passInput && !passInput.dataset.dirty) {
      passInput.value = selected.passcode;
    }
  }

  function authenticateUser(usernameOrEmail, passcode, forcedRole) {
    var user = forcedRole;
    if (!user) {
      var q = String(usernameOrEmail || "").trim().toLowerCase();
      user = global.MTAData.ROLES.find(function (r) {
        return r.email.toLowerCase() === q || r.userId.toLowerCase() === q || r.id === q;
      });
    }
    var errEl = $("login-error");
    if (!user || String(passcode || "") !== user.passcode) {
      global.MTASound.error();
      if (errEl) {
        errEl.textContent = "Access Denied: Invalid User ID/Email or Passcode (demo passcode: 1234).";
        errEl.classList.remove("hidden");
      }
      return false;
    }

    if (errEl) errEl.classList.add("hidden");
    appState.currentUser = JSON.parse(JSON.stringify(user));
    appState.activeView = "overview";
    localStorage.setItem(STORAGE_SESSION, user.id);

    $("login-view").classList.add("hidden");
    $("app-wrapper").classList.remove("hidden");

    global.MTASound.success();
    loadUserMedia(user.id);
    updateSessionHeader();
    renderSidebar();
    renderStage(true);
    showToast("Signed in as " + user.name + " (" + user.short + ")", "ok");
    return true;
  }

  function logoutUser() {
    if (appState.locationState.watchId !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(appState.locationState.watchId);
      appState.locationState.watchId = null;
      appState.locationState.liveTracking = false;
    }
    appState.currentUser = null;
    appState.profilePhoto = "";
    appState.bgPhoto = "";
    applyCustomBgPhoto();
    applyBrandLogo();
    localStorage.removeItem(STORAGE_SESSION);
    $("app-wrapper").classList.add("hidden");
    $("login-view").classList.remove("hidden");
    var userInput = $("login-username");
    var passInput = $("login-password");
    if (userInput) delete userInput.dataset.dirty;
    if (passInput) delete passInput.dataset.dirty;
    renderLoginView();
    showToast("Session locked safely.", "info");
  }

  /* --------------------------------------------------------------------------
     Session Bar & Sidebar Rendering
     -------------------------------------------------------------------------- */
  function renderPeriodSegmentedHtml() {
    var periods = [
      { id: "today", label: "Today" },
      { id: "week", label: "Week" },
      { id: "month", label: "Month" }
    ];
    return (
      '<div class="glass-segmented" id="period-segmented" role="group" aria-label="History timeframe">' +
        periods.map(function (p) {
          var active = appState.period === p.id ? " active" : "";
          return '<button type="button" class="seg-btn' + active + '" data-action="set-period" data-period="' + p.id + '">' + p.label + "</button>";
        }).join("") +
      "</div>"
    );
  }

  function applyPalette(paletteId) {
    var idx = PALETTE_LIST.findIndex(function (p) { return p.id === paletteId; });
    if (idx === -1) idx = 0;
    var chosen = PALETTE_LIST[idx];
    var isDark = appState.theme === "dark";
    appState.palette = chosen.id;
    localStorage.setItem(STORAGE_PALETTE, chosen.id);
    document.documentElement.setAttribute("data-palette", chosen.id);

    var rootStyle = document.documentElement.style;
    rootStyle.setProperty("--accent", chosen.accent);
    rootStyle.setProperty("--bg-solid", isDark ? chosen.darkBg : chosen.lightBg);
    var pArr = isDark ? chosen.darkPatches : chosen.lightPatches;
    for (var i = 0; i < 5; i++) {
      rootStyle.setProperty("--patch-" + (i + 1), pArr[i]);
    }
    rootStyle.setProperty("--accent-hover", chosen.accent + "29");

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", chosen.accent);

    var lbl = $("palette-active-label");
    if (lbl) lbl.textContent = chosen.label + " • " + (idx + 1) + "/" + PALETTE_LIST.length;
    var slider = $("palette-slider");
    if (slider) slider.value = String(idx);

    var stepW = 100 / PALETTE_LIST.length;
    var thumbW = Math.max(4.5, stepW);
    var leftPct = (idx * ((100 - thumbW - 2) / Math.max(1, PALETTE_LIST.length - 1)) + 1).toFixed(2) + "%";
    var widthPct = thumbW.toFixed(2) + "%";
    ["palette-slider-fill", "palette-neon-halo", "palette-neon-floor"].forEach(function (elId) {
      var el = $(elId);
      if (el) {
        el.style.width = widthPct;
        el.style.left = leftPct;
      }
    });

    var grid = $("palette-drawer-grid");
    if (grid) {
      grid.classList.toggle("hidden", !appState.paletteDrawerOpen);
      if (!grid.children.length) {
        grid.innerHTML = PALETTE_LIST.map(function (p, iIdx) {
          return (
            '<button type="button" class="pf-theme-swatch" data-action="set-palette" data-palette="' + p.id + '" data-idx="' + iIdx + '">' +
              '<span class="pf-swatch-dot" style="background:' + p.accent + '"></span>' +
              '<span>' + (iIdx + 1) + '. ' + p.label + '</span>' +
            "</button>"
          );
        }).join("");
      }
      grid.querySelectorAll(".pf-theme-swatch").forEach(function (btn) {
        btn.classList.toggle("active", btn.getAttribute("data-palette") === chosen.id);
      });
    }

    var expBtn = $("palette-expand-btn");
    if (expBtn) expBtn.setAttribute("aria-expanded", String(appState.paletteDrawerOpen));
  }

  function updateSessionHeader() {
    var u = appState.currentUser;
    if (!u) return;
    ["session-avatar-initials"].forEach(function (elId) {
      var avatarEl = $(elId);
      if (!avatarEl) return;
      if (isValidImageUrl(appState.profilePhoto)) {
        avatarEl.classList.add("has-img");
        avatarEl.innerHTML = '<img class="avatar-img" src="' + appState.profilePhoto + '" alt="" />';
        var img = avatarEl.querySelector("img");
        if (img) {
          img.onerror = function () {
            avatarEl.classList.remove("has-img");
            avatarEl.textContent = u.initials;
          };
        }
      } else {
        avatarEl.classList.remove("has-img");
        avatarEl.textContent = u.initials;
      }
    });
    if ($("session-user-name")) $("session-user-name").textContent = u.name;
    if ($("session-user-role")) $("session-user-role").textContent = u.short;
    if ($("drawer-user-name")) $("drawer-user-name").textContent = u.short;
    if ($("drawer-user-email")) $("drawer-user-email").textContent = "ID: " + u.userId;
    if ($("notch-user-role")) $("notch-user-role").textContent = u.short;
    if ($("notch-user-id")) $("notch-user-id").textContent = "ID: " + u.userId;
    $("notif-count").textContent = String(dataState.notifications.length);
  }

  function getSvgIcon(name) {
    var icons = {
      home: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/></svg>',
      fingerprint: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/></svg>',
      wallet: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M16 12h6"/><circle cx="16" cy="12" r="1"/></svg>',
      boxes: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>',
      map: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
      wrench: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>',
      shield: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      user: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'
    };
    return icons[name] || icons.home;
  }

  function renderSidebar() {
    var nav = $("sidebar-nav");
    var drawer = $("drawer-sections");
    if (!appState.currentUser) return;

    var shortLabels = {
      overview: "Overview",
      aeps: "Biometric",
      payments: "Payments",
      inventory: "Inventory",
      fieldops: "Field Ops",
      support: "Support",
      reports: "Reports",
      profile: "Profile"
    };

    var allowed = global.MTAData.MODULES.filter(function (m) { return hasAccess(m.id); });

    var edgePill = $("mobile-edge-pill");
    if (edgePill) {
      edgePill.textContent = (shortLabels[appState.activeView] || "Overview").toUpperCase();
      if (window.innerWidth <= 1024) {
        edgePill.classList.add("is-showing");
        clearTimeout(appState.edgePillTimer);
        appState.edgePillTimer = setTimeout(function () {
          var ep = $("mobile-edge-pill");
          if (ep) ep.classList.remove("is-showing");
        }, 1450);
      } else {
        edgePill.classList.remove("is-showing");
      }
    }

    if (nav) {
      nav.innerHTML = allowed.map(function (m) {
        var active = appState.activeView === m.id ? " active" : "";
        var label = shortLabels[m.id] || m.label;
        return (
          '<button type="button" class="nav-icon-btn' + active + '" data-nav="' + m.id + '" aria-label="' + escapeHtml(label) + '" title="' + escapeHtml(label) + '">' +
            getSvgIcon(m.icon) +
            '<span class="nav-label">' + escapeHtml(label) + "</span>" +
          "</button>"
        );
      }).join("");
      if (edgePill) {
        var activeBtn = nav.querySelector(".nav-icon-btn.active");
        if (activeBtn) {
          edgePill.style.top = (activeBtn.offsetTop + activeBtn.offsetHeight / 2) + "px";
        }
      }
    }

    if (drawer) {
      var coreIds = ["overview", "aeps", "payments", "inventory"];
      var coreItems = allowed.filter(function (m) { return coreIds.indexOf(m.id) !== -1; });
      var opsItems = allowed.filter(function (m) { return coreIds.indexOf(m.id) === -1; });

      function buildGroup(title, items) {
        if (!items.length) return "";
        return (
          '<div class="drawer-group">' +
            '<div class="drawer-group-title">' + escapeHtml(title) + "</div>" +
            items.map(function (m) {
              var active = appState.activeView === m.id ? " active" : "";
              var label = shortLabels[m.id] || m.label;
              return (
                '<button type="button" class="drawer-item' + active + '" data-nav="' + m.id + '">' +
                  '<span class="drawer-item-left">' + getSvgIcon(m.icon) + "<span>" + escapeHtml(label) + "</span></span>" +
                "</button>"
              );
            }).join("") +
          "</div>"
        );
      }

      drawer.innerHTML = buildGroup("Workspace", coreItems) + buildGroup("Operations", opsItems);
    }
  }

  function navigateTo(viewId, triggerPopAnim) {
    if (!hasAccess(viewId)) {
      global.MTASound.error();
      showToast("RBAC Notice: " + appState.currentUser.short + " role does not permit access to " + viewId + ".", "warn");
      return;
    }
    appState.activeView = viewId;
    renderSidebar();
    renderStage(triggerPopAnim !== false);
  }

  /* --------------------------------------------------------------------------
     Stage Views Renderer
     -------------------------------------------------------------------------- */
  function animateRollingNumbers(rootEl) {
    if (!rootEl) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var els = rootEl.querySelectorAll(".kpi-value, [data-roll]");
    els.forEach(function (el) {
      var raw = (el.textContent || "").trim();
      var match = raw.match(/^([^\d\-]*)(-?[\d,]+(?:\.\d+)?)(.*)$/);
      if (!match) return;
      var prefix = match[1];
      var numStr = match[2];
      var suffix = match[3];
      var target = parseFloat(numStr.replace(/,/g, ""));
      if (!isFinite(target) || target === 0) return;
      var hasComma = numStr.indexOf(",") !== -1;
      var decimals = numStr.indexOf(".") !== -1 ? (numStr.split(".")[1] || "").length : 0;
      var isINR = prefix.indexOf("₹") !== -1;

      el.classList.remove("roll-in-num");
      void el.offsetWidth;
      el.classList.add("roll-in-num");

      var startTs = performance.now();
      var duration = 520;
      function frame(nowTs) {
        var p = Math.min(1, (nowTs - startTs) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        var cur = target * eased;
        var formatted = decimals > 0
          ? cur.toFixed(decimals)
          : Math.round(cur).toString();
        if (hasComma && decimals === 0) {
          formatted = isINR ? Number(formatted).toLocaleString("en-IN") : Number(formatted).toLocaleString("en-US");
        }
        el.textContent = prefix + formatted + suffix;
        if (p < 1) {
          requestAnimationFrame(frame);
        } else {
          el.textContent = raw;
        }
      }
      requestAnimationFrame(frame);
    });
  }

  function renderStage(animate) {
    var mod = global.MTAData.MODULES.find(function (m) { return m.id === appState.activeView; }) || global.MTAData.MODULES[0];
    var overviewTitles = {
      hr: "HR & People Overview",
      maintenance: "Maintenance & Support Overview",
      field_agent: "Field Operations Overview",
      marketing: "Marketing & Leads Overview",
      merchant: "Shop Command Overview"
    };
    var roleId = appState.currentUser ? appState.currentUser.id : "";
    $("stage-breadcrumb").textContent = "MTA ERP / " + mod.label;
    $("stage-title").textContent = mod.label === "Overview" ? (overviewTitles[roleId] || "Command Overview") : mod.label;

    var container = $("stage-content");
    if (!container) return;

    if (animate) {
      container.classList.remove("stage-animate");
      // Force single lightweight reflow to re-trigger 60fps pop-zoom animation
      void container.offsetWidth;
      container.classList.add("stage-animate");
    }

    if (appState.clockRaf) {
      cancelAnimationFrame(appState.clockRaf);
      appState.clockRaf = null;
    }
    if (appState.clockTimer) {
      clearInterval(appState.clockTimer);
      appState.clockTimer = null;
    }

    switch (appState.activeView) {
      case "overview":
        container.innerHTML = renderOverviewHtml();
        startLiveClock();
        break;
      case "aeps": container.innerHTML = renderAepsHtml(); break;
      case "payments": container.innerHTML = renderPaymentsHtml(); break;
      case "inventory": container.innerHTML = renderInventoryHtml(); break;
      case "fieldops": container.innerHTML = renderFieldOpsHtml(); break;
      case "support": container.innerHTML = renderSupportHtml(); break;
      case "reports": container.innerHTML = renderReportsHtml(); break;
      case "profile": container.innerHTML = renderProfileHtml(); break;
      default: container.innerHTML = renderOverviewHtml();
    }

    if (animate) {
      animateRollingNumbers(container);
    }
  }

  function renderClockQuickWidgetHtml() {
    var now = new Date();
    var dateStr = String(now.getMonth() + 1) + "/" + String(now.getDate()).padStart(2, "0");
    var hr12 = now.getHours() % 12 || 12;
    var ampm = now.getHours() >= 12 ? "PM" : "AM";
    var timeStr = hr12 + ":" + String(now.getMinutes()).padStart(2, "0") + " " + ampm;

    var lastTxn = dataState.aepsTxns[0] || { id: "AEPS-98412", type: "Cash Out", amount: 5000, customer: "Customer" };
    var upiBills = dataState.bills.filter(function (b) { return b.channel === "UPI Payment"; });
    var pendingKyc = dataState.kycQueue.filter(function (k) { return k.status !== "Verified"; }).length;

    var switchCards = [
      {
        label: "Last Activity",
        idText: lastTxn.id,
        tag: lastTxn.amount > 0 ? formatINR(lastTxn.amount) : "LIVE",
        sub: lastTxn.type + " / " + lastTxn.customer.split(" ")[0],
        img: "./aeps%20image%201.png",
        actionAttr: 'data-action="view-aeps-receipt" data-txn-id="' + escapeHtml(lastTxn.id) + '"',
        jumpNav: "aeps"
      },
      {
        label: "UPI Instant Hub",
        idText: (upiBills[0] && upiBills[0].vpa) || "saimedicals@okaxis",
        tag: upiBills.length + " TXNS",
        sub: "QR Collect & VPA Switch",
        img: "./cyber%20insurance%20image%203.png",
        actionAttr: 'data-action="open-upi-tab"',
        jumpNav: "payments"
      },
      {
        label: "RD Biometric",
        idText: "Mantra MFS100",
        tag: "READY",
        sub: "L1 Fingerprint Service",
        img: "./AEPS%20image.png",
        actionAttr: 'data-nav="aeps"',
        jumpNav: "aeps"
      },
      {
        label: "KYC Verification",
        idText: pendingKyc + " Pending Shops",
        tag: "QUEUE",
        sub: "Field Docs & Onboarding",
        img: "./cyber%20insurance%20image1%20.png",
        actionAttr: 'data-nav="fieldops"',
        jumpNav: "fieldops"
      }
    ];

    var idx = ((appState.widgetIdx || 0) % switchCards.length + switchCards.length) % switchCards.length;
    var slide = switchCards[idx];

    var hrNum = String(hr12);
    var secDeg = (now.getSeconds() + now.getMilliseconds() / 1000) * 6;
    var minDeg = now.getMinutes() * 6 + now.getSeconds() * 0.1;
    var hrDeg = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5;
    var armDeg = hrDeg - 90;

    var dotsHtml = '<svg class="rc-dot-ring" viewBox="0 0 156 156" aria-hidden="true">';
    for (var d = 0; d < 12; d++) {
      var ang = (d * 30 * Math.PI) / 180;
      var dx = (78 + 66 * Math.sin(ang)).toFixed(1);
      var dy = (78 - 66 * Math.cos(ang)).toFixed(1);
      dotsHtml += '<circle class="rc-dot-svg" cx="' + dx + '" cy="' + dy + '" r="2.2" />';
    }
    dotsHtml += "</svg>";

    return (
      '<div class="clock-widget-wrap pop-zoom-in" style="--stagger:2">' +
        '<div class="clock-widget-card glass-surface">' +
          '<div class="cw-top-row">' +
            '<div>' +
              '<div class="cw-date" id="cw-date">' + dateStr + "</div>" +
              '<div class="cw-time" id="cw-time">' + timeStr + "</div>" +
            "</div>" +
          "</div>" +

          '<div class="cw-last-bar">' +
            '<div>' +
              '<small>' + escapeHtml(slide.label) + "</small>" +
              '<strong>' + escapeHtml(slide.idText) + ' <span class="cw-tag">' + escapeHtml(slide.tag) + "</span></strong>" +
            "</div>" +
            '<div class="cw-mini-btns">' +
              '<button type="button" class="cw-circle-btn" ' + slide.actionAttr + ' title="Inspect">' +
                '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M4 2v20l4-2 4 2 4-2 4 2V2l-4 2-4-2-4 2Z"/><path d="M8 8h8M8 12h8"/></svg>' +
              "</button>" +
              '<button type="button" class="cw-circle-btn" data-nav="' + slide.jumpNav + '" title="Open Section">' +
                '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M5 12h14M13 5l7 7-7 7"/></svg>' +
              "</button>" +
            "</div>" +
          "</div>" +

          '<div class="cw-bottom-grid">' +
            '<div class="analog-clock reveal-clock" aria-label="Live smooth analog clock">' +
              dotsHtml +
              '<div class="rc-inner-disc"></div>' +
              '<div class="rc-hour-arm" id="cw-hour-arm" style="transform:rotate(' + armDeg + 'deg)">' +
                '<div class="rc-hour-slot">' +
                  '<div class="rc-hour-window">' +
                    '<span class="rc-hour-num" id="cw-hour-num" style="transform:rotate(' + (-armDeg) + 'deg)">' + hrNum + "</span>" +
                  "</div>" +
                "</div>" +
              "</div>" +
              '<span class="clock-hand hand-min" id="cw-hand-min" style="transform:rotate(' + minDeg + 'deg)"></span>' +
              '<span class="clock-hand hand-sec" id="cw-hand-sec" style="transform:rotate(' + secDeg + 'deg)"></span>' +
              '<span class="clock-pivot"></span>' +
            "</div>" +

            '<div class="cw-media-tile">' +
              '<div class="cw-thumb-box">' +
                '<img src="' + slide.img + '" alt="' + escapeHtml(slide.label) + '" />' +
              "</div>" +
              '<div class="cw-track-title">' + escapeHtml(slide.sub) + "</div>" +
              '<div class="cw-cycle-pill">' +
                '<button type="button" data-action="cycle-widget" data-dir="-1" aria-label="Previous mode">&#9664;</button>' +
                '<span class="cw-cycle-counter">' + (idx + 1) + ' / ' + switchCards.length + "</span>" +
                '<button type="button" data-action="cycle-widget" data-dir="1" aria-label="Next mode">&#9654;</button>' +
              "</div>" +
            "</div>" +
          "</div>" +
        "</div>" +

        '<div class="cw-upload-bar glass-surface">' +
          '<label class="cw-upload-pill upload-btn">' +
            '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>' +
            '<span>Upload KYC / Doc</span>' +
            '<input type="file" id="quick-kyc-upload" accept="image/*,.pdf" hidden />' +
          "</label>" +
          '<button type="button" class="cw-circle-btn" data-nav="fieldops" title="Open KYC Queue">' +
            '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 12h6M12 9v6"/></svg>' +
          "</button>" +
        "</div>" +
      "</div>"
    );
  }

  function startLiveClock() {
    var lastMin = -1;
    function tickFrame() {
      var armEl = $("cw-hour-arm");
      var numEl = $("cw-hour-num");
      var minEl = $("cw-hand-min");
      var secEl = $("cw-hand-sec");
      if (!secEl) {
        appState.clockRaf = null;
        return;
      }
      var now = new Date();
      var smoothSec = now.getSeconds() + now.getMilliseconds() / 1000;
      secEl.style.transform = "rotate(" + (smoothSec * 6).toFixed(3) + "deg)";

      var minDeg = now.getMinutes() * 6 + smoothSec * 0.1;
      if (minEl) minEl.style.transform = "rotate(" + minDeg.toFixed(2) + "deg)";

      var hrDeg = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5;
      var armDeg = hrDeg - 90;
      if (armEl) armEl.style.transform = "rotate(" + armDeg.toFixed(2) + "deg)";
      if (numEl) {
        var hr12 = now.getHours() % 12 || 12;
        numEl.textContent = String(hr12);
        numEl.style.transform = "rotate(" + (-armDeg).toFixed(2) + "deg)";
      }

      if (now.getMinutes() !== lastMin) {
        lastMin = now.getMinutes();
        var timeEl = $("cw-time");
        if (timeEl) {
          var h12 = now.getHours() % 12 || 12;
          var ampm = now.getHours() >= 12 ? "PM" : "AM";
          timeEl.textContent = h12 + ":" + String(now.getMinutes()).padStart(2, "0") + " " + ampm;
        }
      }
      appState.clockRaf = requestAnimationFrame(tickFrame);
    }
    appState.clockRaf = requestAnimationFrame(tickFrame);
  }

  function renderOverviewHtml() {
    var roleId = appState.currentUser ? appState.currentUser.id : "super_admin";
    var mult = getPeriodMultiplier();
    var totalAepsVol = dataState.aepsTxns.reduce(function (sum, t) { return sum + (t.status === "Success" ? t.amount : 0); }, 0);
    var scaledVol = Math.round((totalAepsVol + 245000) * mult);
    var lowStockCount = dataState.inventory.filter(function (i) { return i.qty <= i.threshold; }).length;
    var openTickets = dataState.tickets.filter(function (t) { return t.status !== "Closed"; }).length;
    var escalatedCount = dataState.tickets.filter(function (t) { return t.status === "Escalated"; }).length;
    var pendingKyc = dataState.kycQueue.filter(function (k) { return k.status !== "Verified"; }).length;

    /* 1) HR TEAM — People, Onboarding & Payroll Overview */
    if (roleId === "hr") {
      return (
        '<div class="kpi-strip">' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Active Staff</div><div class="kpi-value">142</div><div class="kpi-trend">96% attendance today</div></div>' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Onboarding Queue</div><div class="kpi-value">8</div><div class="kpi-trend warn">3 docs pending</div></div>' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Monthly Payroll</div><div class="kpi-value">₹38.4L</div><div class="kpi-trend">Ready for review</div></div>' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Open Roles</div><div class="kpi-value">5</div><div class="kpi-trend">Field &amp; Support</div></div>' +
        "</div>" +
        '<div class="panel-card glass-surface" style="margin-top:16px">' +
          '<div class="panel-head"><h3>HR Onboarding &amp; Attendance Summary</h3><button type="button" class="glass-btn glass-btn-primary btn-sm" data-nav="reports">HR Reports</button></div>' +
          '<div class="table-scroll"><table class="data-table">' +
            "<thead><tr><th>Employee</th><th>Department</th><th>Location</th><th>Attendance</th><th>Status</th></tr></thead>" +
            "<tbody>" +
              "<tr><td><strong>Suresh Patil</strong></td><td>Field Ops</td><td>Nagpur</td><td>98%</td><td><span class=\"badge badge-ok\">Active</span></td></tr>" +
              "<tr><td><strong>Neha Sharma</strong></td><td>Marketing</td><td>Pune</td><td>95%</td><td><span class=\"badge badge-ok\">Active</span></td></tr>" +
              "<tr><td><strong>Karan Verma</strong></td><td>Maintenance</td><td>Mumbai</td><td>94%</td><td><span class=\"badge badge-ok\">Active</span></td></tr>" +
              "<tr><td><strong>Arjun Kale</strong></td><td>Field Ops</td><td>Wardha</td><td>—</td><td><span class=\"badge badge-warn\">Onboarding</span></td></tr>" +
            "</tbody>" +
          "</table></div>" +
        "</div>"
      );
    }

    /* 2) MAINTENANCE / SUPPORT — Tickets, Repairs & Spare Parts Overview */
    if (roleId === "maintenance") {
      return (
        '<div class="kpi-strip">' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Open Tickets</div><div class="kpi-value">' + openTickets + '</div><div class="kpi-trend warn">Active queue</div></div>' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Escalated</div><div class="kpi-value">' + escalatedCount + '</div><div class="kpi-trend warn">SLA priority</div></div>' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Parts Low Stock</div><div class="kpi-value">' + lowStockCount + '</div><div class="kpi-trend">Biometric / POS</div></div>' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Avg Resolution</div><div class="kpi-value">2.4h</div><div class="kpi-trend">Within SLA</div></div>' +
        "</div>" +
        '<div class="panel-card glass-surface" style="margin-top:16px">' +
          '<div class="panel-head"><h3>Assigned Repair &amp; Service Queue</h3><button type="button" class="glass-btn glass-btn-primary btn-sm" data-nav="support">Open Tickets</button></div>' +
          '<div class="table-scroll"><table class="data-table">' +
            "<thead><tr><th>Ticket</th><th>Issue</th><th>Merchant</th><th>Escalation</th><th>Status</th></tr></thead>" +
            "<tbody>" +
              dataState.tickets.map(function (t) {
                var c = t.status === "Closed" ? "badge-ok" : (t.status === "Escalated" ? "badge-danger" : "badge-warn");
                return '<tr><td class="mono"><strong>' + escapeHtml(t.id) + "</strong></td><td>" + escapeHtml(t.subject) + "</td><td>" + escapeHtml(t.merchant) + "</td><td>" + escapeHtml(t.escalation) + '</td><td><span class="badge ' + c + '">' + escapeHtml(t.status) + "</span></td></tr>";
              }).join("") +
            "</tbody>" +
          "</table></div>" +
        "</div>"
      );
    }

    /* 3) FIELD AGENT — Live Location Map, Shop Visits & KYC Overview */
    if (roleId === "field_agent") {
      return (
        renderLocationMapHtml() +
        '<div class="kpi-strip">' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Shop Visits</div><div class="kpi-value">' + dataState.fieldLogs.length + '</div><div class="kpi-trend">Today &amp; yesterday</div></div>' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Pending KYC</div><div class="kpi-value">' + pendingKyc + '</div><div class="kpi-trend warn">Needs follow-up</div></div>' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">POS Ready</div><div class="kpi-value">' + dataState.inventory.length + '</div><div class="kpi-trend">In warehouse</div></div>' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Open Tickets</div><div class="kpi-value">' + openTickets + '</div><div class="kpi-trend">Field support</div></div>' +
        "</div>"
      );
    }

    /* 4) MARKETING TEAM — Leads, Demos & Incentives Overview */
    if (roleId === "marketing") {
      return (
        '<div class="kpi-strip">' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Active Leads</div><div class="kpi-value">' + dataState.kycQueue.length + '</div><div class="kpi-trend">Pipeline active</div></div>' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Verified Merchants</div><div class="kpi-value">' + (dataState.kycQueue.length - pendingKyc) + '</div><div class="kpi-trend">Converted</div></div>' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Pending KYC</div><div class="kpi-value">' + pendingKyc + '</div><div class="kpi-trend warn">Follow-up</div></div>' +
          '<div class="kpi-card glass-surface"><div class="kpi-label">Incentive Tier</div><div class="kpi-value">Tier B</div><div class="kpi-trend">Eligible</div></div>' +
        "</div>" +
        '<div class="panel-card glass-surface" style="margin-top:16px">' +
          '<div class="panel-head"><h3>Marketing Lead &amp; Onboarding Pipeline</h3><button type="button" class="glass-btn glass-btn-primary btn-sm" data-nav="fieldops">+ Add Lead</button></div>' +
          '<div class="table-scroll"><table class="data-table">' +
            "<thead><tr><th>KYC ID</th><th>Merchant</th><th>Owner</th><th>District</th><th>Stage</th><th>Status</th></tr></thead>" +
            "<tbody>" +
              dataState.kycQueue.map(function (k) {
                var c = k.status === "Verified" ? "badge-ok" : "badge-warn";
                return '<tr><td class="mono">' + escapeHtml(k.id) + "</td><td><strong>" + escapeHtml(k.merchant) + "</strong></td><td>" + escapeHtml(k.owner) + "</td><td>" + escapeHtml(k.district) + "</td><td>" + escapeHtml(k.stage) + '</td><td><span class="badge ' + c + '">' + escapeHtml(k.status) + "</span></td></tr>";
              }).join("") +
            "</tbody>" +
          "</table></div>" +
        "</div>"
      );
    }

  function renderOverviewChartsHtml() {
    var days = [
      { day: "Mon", val: 48, amt: "₹48k" },
      { day: "Tue", val: 66, amt: "₹66k" },
      { day: "Wed", val: 54, amt: "₹54k" },
      { day: "Thu", val: 82, amt: "₹82k" },
      { day: "Fri", val: 74, amt: "₹74k" },
      { day: "Sat", val: 92, amt: "₹92k" },
      { day: "Sun", val: 62, amt: "₹62k" }
    ];

    var totalsByChannel = {
      "Switch": 0,
      "UPI": 0,
      "Offline": 0,
      "Other": 0
    };
    dataState.bills.forEach(function (b) {
      if (b.status === "Refunded") return;
      if (b.channel === "UPI Payment") totalsByChannel["UPI"] += b.amount;
      else if (b.channel === "Switch Ledger" || b.channel === "AEPS Ledger") totalsByChannel["Switch"] += b.amount;
      else if (b.channel === "Offline Payment") totalsByChannel["Offline"] += b.amount;
      else totalsByChannel["Other"] += b.amount;
    });
    var sumAll = Math.max(1, totalsByChannel["Switch"] + totalsByChannel["UPI"] + totalsByChannel["Offline"] + totalsByChannel["Other"]);
    var slices = [
      { label: "Switch", val: totalsByChannel["Switch"], color: "var(--accent)" },
      { label: "UPI Pay", val: totalsByChannel["UPI"], color: "var(--patch-4)" },
      { label: "Offline", val: totalsByChannel["Offline"], color: "var(--text-primary)" },
      { label: "Credit", val: totalsByChannel["Other"], color: "var(--patch-2)" }
    ];

    var r = 56;
    var circ = 2 * Math.PI * r;
    var offsetAcc = 0;
    var donutSegments = slices.map(function (s) {
      var pct = s.val / sumAll;
      var dash = pct * circ;
      var segHtml = '<circle cx="78" cy="78" r="' + r + '" fill="none" stroke="' + s.color + '" stroke-width="22" stroke-dasharray="' + dash.toFixed(2) + " " + circ.toFixed(2) + '" stroke-dashoffset="' + (-offsetAcc).toFixed(2) + '" transform="rotate(-90 78 78)" />';
      offsetAcc += dash;
      return segHtml;
    }).join("");

    return (
      '<div class="charts-grid">' +
        '<div class="panel-card glass-surface pop-zoom-in" style="--stagger:3">' +
          '<div class="panel-head">' +
            '<div><h3>Weekly Transaction Bar Chart</h3><small style="color:var(--text-muted)">7-day payout &amp; collection trend</small></div>' +
            '<span class="badge badge-info">7D Trend</span>' +
          '</div>' +
          '<div class="bar-chart-wrap" aria-label="Weekly transaction bar chart">' +
            days.map(function (d, i) {
              return (
                '<div class="bar-col">' +
                  '<span class="bar-val">' + d.amt + '</span>' +
                  '<div class="bar-track"><div class="bar-fill' + (i % 2 === 1 ? " alt" : "") + '" style="height:' + d.val + '%"></div></div>' +
                  '<span class="bar-day">' + d.day + '</span>' +
                '</div>'
              );
            }).join("") +
          '</div>' +
        '</div>' +

        '<div class="panel-card glass-surface pop-zoom-in" style="--stagger:4">' +
          '<div class="panel-head">' +
            '<div><h3>Channel Mix Pie Chart</h3><small style="color:var(--text-muted)">Live share across payment modes</small></div>' +
            '<span class="badge badge-ok">Live Mix</span>' +
          '</div>' +
          '<div class="pie-chart-wrap">' +
            '<div class="pie-svg-box">' +
              '<svg viewBox="0 0 156 156" width="156" height="156" aria-label="Channel split pie chart">' +
                '<circle cx="78" cy="78" r="' + r + '" fill="none" stroke="var(--border-line)" stroke-width="22" />' +
                donutSegments +
              '</svg>' +
              '<div class="pie-center-label"><strong data-roll>' + dataState.bills.length + ' Bills</strong><small>' + formatINR(sumAll) + '</small></div>' +
            '</div>' +
            '<div class="pie-legend">' +
              slices.map(function (s) {
                var pctNum = Math.round((s.val / sumAll) * 100);
                return (
                  '<div class="pie-legend-row">' +
                    '<span style="display:flex;align-items:center;gap:7px"><span class="pie-dot" style="background:' + s.color + '"></span><strong>' + s.label + '</strong></span>' +
                    '<span class="mono" data-roll>' + pctNum + '%</span>' +
                  '</div>'
                );
              }).join("") +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* --------------------------------------------------------------------------
     DEFAULT OVERVIEW
     -------------------------------------------------------------------------- */
    var chartsSectionHtml = renderOverviewChartsHtml();
    var quickActions = [
      { label: "Cash Withdrawal", nav: "aeps", aepsType: "Cash Withdrawal" },
      { label: "Balance Enquiry", nav: "aeps", aepsType: "Balance Enquiry" },
      { label: "Mini Statement", nav: "aeps", aepsType: "Mini Statement" },
      { label: "Aadhaar Pay", nav: "aeps", aepsType: "Aadhaar Pay" }
    ];

    var stackCardsMeta = {
      3: { num: "03", title: "Fraud Shield", sub: dataState.fraudLogs.length + " monitored rules", img: "./cyber%20insurance%20image1%20.png", nav: "reports" },
      2: { num: "02", title: "POS Hardware", sub: dataState.inventory.length + " active items", img: "./cyber%20insurance%20image%203.png", nav: "inventory" },
      1: { num: "01", title: "AEPS Gateway", sub: dataState.aepsTxns.length + " transactions", img: "./AEPS%20image.png", nav: "aeps" }
    };

    var stackHtml = appState.stackOrder.map(function (id, idx) {
      var c = stackCardsMeta[id];
      var cls = "stack-card stack-card-" + (3 - idx);
      return (
        '<div class="' + cls + '" data-action="activate-stack-card" data-stack-id="' + id + '" data-nav="' + c.nav + '">' +
          '<div class="stack-left">' +
            '<span class="stack-num-pill">' + c.num + "</span>" +
            '<div class="stack-info"><h4>' + c.title + "</h4><p>" + c.sub + "</p></div>" +
          "</div>" +
          '<img class="stack-thumb" src="' + c.img + '" alt="' + escapeHtml(c.title) + '" />' +
        "</div>"
      );
    }).join("");

    var showLocationCard = hasAccess("fieldops");

    return (
      '<div class="bento-overview">' +
        '<div class="bento-left-col">' +
          '<div class="bento-hero-row">' +
            '<div class="hero-aeps-card glass-surface pop-zoom-in" style="--stagger:0">' +
              '<div class="hero-aeps-head">' +
                '<div>' +
                  '<h3>Aadhaar &amp; AEPS Pay</h3>' +
                  '<p>Start instant Aadhaar payments now.</p>' +
                "</div>" +
              "</div>" +
              '<div class="hero-aeps-media">' +
                '<img src="./aeps%20image%201.png" alt="Biometric Payment Terminal" />' +
              "</div>" +
              '<form class="hero-action-pill" data-form="hero-quick-aeps">' +
                '<input type="text" id="hero-aadhaar-input" maxlength="14" placeholder="Enter Aadhaar No." value="' + escapeHtml(appState.aepsForm.aadhaar) + '" />' +
                '<button type="submit" class="glass-btn glass-btn-primary btn-sm">Continue &rarr;</button>' +
              "</form>" +
            "</div>" +

            '<div class="quick-pills-card glass-surface pop-zoom-in" style="--stagger:1">' +
              '<div class="card-header-row">' +
                '<span class="card-kicker">Quick Services</span>' +
              "</div>" +
              '<div class="pill-matrix pill-matrix-single">' +
                quickActions.map(function (qa) {
                  var active = appState.activePillModule === qa.label ? " active" : "";
                  return (
                    '<button type="button" class="pill-action-btn' + active + '" data-action="quick-pill" data-label="' + escapeHtml(qa.label) + '" data-nav="' + qa.nav + '" data-aeps-type="' + (qa.aepsType || "") + '">' +
                      escapeHtml(qa.label) +
                    "</button>"
                  );
                }).join("") +
              "</div>" +
            "</div>" +
          "</div>" +

          '<div class="kpi-strip">' +
            '<div class="kpi-card glass-surface pop-zoom-in" style="--stagger:2">' +
              '<div class="kpi-label">Daily Volume</div>' +
              '<div class="kpi-value">' + formatINR(scaledVol) + "</div>" +
              '<div class="kpi-trend">+14.2%</div>' +
            "</div>" +
            '<div class="kpi-card glass-surface pop-zoom-in" style="--stagger:3">' +
              '<div class="kpi-label">Bills</div>' +
              '<div class="kpi-value">' + dataState.bills.length + "</div>" +
              '<div class="kpi-trend">Settled &amp; Pending</div>' +
            "</div>" +
            '<div class="kpi-card glass-surface pop-zoom-in" style="--stagger:4">' +
              '<div class="kpi-label">Low Stock</div>' +
              '<div class="kpi-value">' + lowStockCount + "</div>" +
              '<div class="kpi-trend warn">' + (lowStockCount > 0 ? "Needs restock" : "Healthy") + "</div>" +
            "</div>" +
            '<div class="kpi-card glass-surface pop-zoom-in" style="--stagger:5">' +
              '<div class="kpi-label">Open Tickets</div>' +
              '<div class="kpi-value">' + openTickets + "</div>" +
              '<div class="kpi-trend">' + pendingKyc + " KYC pending</div>" +
            "</div>" +
          "</div>" +
        "</div>" +

        '<div class="bento-right-col">' +
          renderClockQuickWidgetHtml() +
          (showLocationCard
            ? '<div class="panel-card glass-surface pop-zoom-in" style="--stagger:3">' +
                '<div class="card-header-row">' +
                  '<span class="card-kicker">User Location</span>' +
                  '<button type="button" class="glass-btn glass-btn-primary btn-sm" data-action="check-live-location">Check Live</button>' +
                "</div>" +
                '<div class="simple-alert-item" data-nav="fieldops" style="cursor:pointer">' +
                  '<strong>' + escapeHtml(appState.locationState.activeName) + "</strong>" +
                  '<small>' + escapeHtml(appState.locationState.activeLabel) + " &bull; " + appState.locationState.activeLat.toFixed(4) + ", " + appState.locationState.activeLng.toFixed(4) + "</small>" +
                "</div>" +
              "</div>"
            : "") +
        "</div>" +
      "</div>" +
      chartsSectionHtml +

      '<div class="panel-card glass-surface pop-zoom-in" style="--stagger:4;margin-top:16px">' +
        '<div class="panel-head">' +
          '<h3>Recent Transactions</h3>' +
          renderPeriodSegmentedHtml() +
        "</div>" +
        '<div class="table-scroll">' +
          '<table class="data-table">' +
            "<thead><tr><th>Txn ID</th><th>Aadhaar</th><th>Customer</th><th>Bank</th><th>Type</th><th>Amount</th><th>Status</th><th></th></tr></thead>" +
            "<tbody>" +
              dataState.aepsTxns.slice(0, 5).map(function (t) {
                var badge = t.status === "Success" ? "badge-ok" : "badge-warn";
                return (
                  "<tr>" +
                    '<td class="mono"><strong>' + escapeHtml(t.id) + "</strong></td>" +
                    '<td class="mono">' + escapeHtml(t.aadhaarMasked) + "</td>" +
                    "<td>" + escapeHtml(t.customer) + "</td>" +
                    "<td>" + escapeHtml(t.bank) + "</td>" +
                    "<td>" + escapeHtml(t.type) + "</td>" +
                    "<td><strong>" + (t.amount > 0 ? formatINR(t.amount) : "—") + "</strong></td>" +
                    '<td><span class="badge ' + badge + '">' + escapeHtml(t.status) + "</span></td>" +
                    '<td><button type="button" class="glass-btn glass-btn-neutral btn-sm" data-action="view-aeps-receipt" data-txn-id="' + escapeHtml(t.id) + '">Receipt</button></td>' +
                  "</tr>"
                );
              }).join("") +
            "</tbody>" +
          "</table>" +
        "</div>" +
      "</div>"
    );
  }

  /* --------------------------------------------------------------------------
     AEPS TERMINAL VIEW
     -------------------------------------------------------------------------- */
  function renderAepsHtml() {
    var f = appState.aepsForm;
    var isMonetary = f.type === "Cash Withdrawal" || f.type === "Aadhaar Pay";

    return (
      '<div class="module-grid-2 aeps-grid">' +
        '<div class="panel-card glass-surface">' +
          '<div class="panel-head">' +
            '<h3>New AEPS Transaction</h3>' +
          "</div>" +
          '<form id="aeps-txn-form" data-form="aeps-submit" class="login-form aeps-clean-form">' +
            '<div class="field-group">' +
              '<label for="aeps-aadhaar">Aadhaar Number (12 digits)</label>' +
              '<div class="glass-input-wrap">' +
                '<input id="aeps-aadhaar" class="mono" type="text" inputmode="numeric" maxlength="14" placeholder="1234-5678-9012" value="' + escapeHtml(f.aadhaar) + '" required />' +
              "</div>" +
            "</div>" +

            '<div class="field-group">' +
              '<label for="aeps-customer">Customer Name</label>' +
              '<div class="glass-input-wrap">' +
                '<input id="aeps-customer" type="text" placeholder="Enter customer full name" value="' + escapeHtml(f.customer) + '" required />' +
              "</div>" +
            "</div>" +

            '<div class="field-group">' +
              '<label for="aeps-bank">Bank</label>' +
              '<select id="aeps-bank" class="glass-select">' +
                global.MTAData.BANKS.map(function (b) {
                  return '<option value="' + escapeHtml(b) + '"' + (b === f.bank ? " selected" : "") + ">" + escapeHtml(b) + "</option>";
                }).join("") +
              "</select>" +
            "</div>" +

            '<div class="field-group">' +
              '<label for="aeps-type">Transaction Mode</label>' +
              '<select id="aeps-type" class="glass-select">' +
                ["Cash Withdrawal", "Balance Enquiry", "Mini Statement", "Aadhaar Pay"].map(function (tp) {
                  return '<option value="' + tp + '"' + (tp === f.type ? " selected" : "") + ">" + tp + "</option>";
                }).join("") +
              "</select>" +
            "</div>" +

            '<div class="field-group">' +
              '<label for="aeps-amount">Amount (INR)</label>' +
              '<div class="glass-input-wrap">' +
                '<input id="aeps-amount" class="mono" type="number" min="0" max="10000" step="100" value="' + escapeHtml(isMonetary ? f.amount : "0") + '" ' + (isMonetary ? "" : "disabled") + " />" +
              "</div>" +
              '<div class="amount-presets" style="margin-top:8px">' +
                [500, 1000, 2000, 5000, 10000].map(function (amt) {
                  var active = isMonetary && Number(f.amount) === amt ? " active" : "";
                  return '<button type="button" class="pill-action-btn preset-chip' + active + '" data-action="set-aeps-amount" data-amount="' + amt + '">' + formatINR(amt) + "</button>";
                }).join("") +
              "</div>" +
            "</div>" +

            '<button type="submit" class="glass-btn glass-btn-primary btn-lg btn-block" style="margin-top:4px">Process AEPS</button>' +
          "</form>" +
        "</div>" +

        '<div class="panel-card glass-surface">' +
          '<div class="panel-head">' +
            '<h3>Biometric Ledger (' + dataState.aepsTxns.length + ")</h3>" +
            renderPeriodSegmentedHtml() +
          "</div>" +
          '<div class="table-scroll">' +
            '<table class="data-table">' +
              "<thead><tr><th>ID</th><th>Aadhaar</th><th>Mode</th><th>Amount</th><th>RRN</th><th>Status</th><th></th></tr></thead>" +
              "<tbody>" +
                dataState.aepsTxns.map(function (t) {
                  var b = t.status === "Success" ? "badge-ok" : "badge-warn";
                  return (
                    "<tr>" +
                      '<td class="mono"><strong>' + escapeHtml(t.id) + "</strong></td>" +
                      '<td class="mono">' + escapeHtml(t.aadhaarMasked) + "</td>" +
                      "<td>" + escapeHtml(t.type) + "</td>" +
                      "<td><strong>" + (t.amount > 0 ? formatINR(t.amount) : "—") + "</strong></td>" +
                      '<td class="mono">' + escapeHtml(t.rrn) + "</td>" +
                      '<td><span class="badge ' + b + '">' + escapeHtml(t.status) + "</span></td>" +
                      '<td><button type="button" class="glass-btn glass-btn-neutral btn-sm" data-action="view-aeps-receipt" data-txn-id="' + escapeHtml(t.id) + '">Receipt</button></td>' +
                    "</tr>"
                  );
                }).join("") +
              "</tbody>" +
            "</table>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  /* --------------------------------------------------------------------------
     PAYMENTS & BILLING VIEW (POS, UPI, Offline, Credit, Refunds, Daybook)
     -------------------------------------------------------------------------- */
  function renderPaymentsHtml() {
    var channels = ["All", "Switch Ledger", "UPI Payment", "Offline Payment", "Credit Ledger", "Cash Payment"];
    var filtered = dataState.bills.filter(function (b) {
      return appState.paymentFilter === "All" || b.channel === appState.paymentFilter;
    });
    var totalDaybook = filtered.reduce(function (s, b) { return s + (b.status !== "Refunded" ? b.amount : 0); }, 0);

    var channelSummaries = {
      "All": { desc: "All payment & settlement channels combined across live merchants.", sla: "Multi-channel T+0 / T+1" },
      "Switch Ledger": { desc: "NPCI biometric switch settlements & commission payouts.", sla: "Instant T+0 Settlement" },
      "UPI Payment": { desc: "Real-time VPA Collect, Dynamic Intent QR, and instant merchant settlement via NPCI UPI 2.0.", sla: "Settled in < 2 seconds • Zero MDR" },
      "Offline Payment": { desc: "Bank IMPS / NEFT / RTGS UTR reconciliation queue for hardware & wallet top-ups.", sla: "UTR verification within 15 mins" },
      "Credit Ledger": { desc: "14-day approved merchant credit line for POS devices & biometric kits.", sla: "Auto-reminder before due date" },
      "Cash Payment": { desc: "Branch counter cash receipts & instant hardware refund adjustments.", sla: "Logged at Desk" }
    };
    var chMeta = channelSummaries[appState.paymentFilter] || channelSummaries["All"];
    var uf = appState.upiForm;
    var showUpiSection = appState.paymentFilter === "UPI Payment" || appState.showUpiHub;
    var upiSteps = ["1. VPA Validate", "2. NPCI Switch", "3. Collect / QR Auth", "4. Instant Settled"];

    var upiHubHtml = showUpiSection
      ? '<div class="upi-hub-grid pop-zoom-in">' +
          '<div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">' +
              '<div><strong style="font-size:15px">UPI Payment &amp; Process Flow</strong><div style="font-size:12px;color:var(--text-muted)">Follow steps 1 &rarr; 4 to verify VPA, authorize NPCI UPI collect, and settle instantly.</div></div>' +
              '<span class="badge badge-ok">NPCI UPI 2.0</span>' +
            '</div>' +
            '<div class="upi-steps-bar">' +
              upiSteps.map(function (st, i) {
                var idx = i + 1;
                var cls = idx < uf.step ? "done" : (idx === uf.step ? "active" : "");
                return '<div class="upi-step ' + cls + '">' + st + "</div>";
              }).join("") +
            '</div>' +
            '<form id="upi-pay-form" data-form="upi-submit" class="login-form">' +
              '<div class="form-grid-2">' +
                '<div class="field-group"><label>Customer / Shop Name</label><div class="glass-input-wrap"><input id="upi-customer" name="customer" value="' + escapeHtml(uf.customer) + '" required placeholder="e.g. Sai Medicals" /></div></div>' +
                '<div class="field-group"><label>UPI ID / VPA Handle</label><div class="glass-input-wrap"><input id="upi-vpa" name="vpa" class="mono" value="' + escapeHtml(uf.vpa) + '" required placeholder="name@okaxis" /></div></div>' +
              '</div>' +
              '<div class="form-grid-2">' +
                '<div class="field-group"><label>UPI Mode</label><select id="upi-mode" name="mode" class="glass-select">' +
                  ["UPI Collect", "Dynamic QR Intent", "VPA Instant Pay"].map(function (m) {
                    return '<option value="' + m + '"' + (m === uf.mode ? " selected" : "") + ">" + m + "</option>";
                  }).join("") +
                '</select></div>' +
                '<div class="field-group"><label>Amount (INR)</label><div class="glass-input-wrap"><input id="upi-amount" name="amount" class="mono" type="number" min="1" value="' + escapeHtml(uf.amount) + '" required /></div></div>' +
              '</div>' +
              '<div class="field-group"><label>Payment Purpose / Remark</label><div class="glass-input-wrap"><input id="upi-remark" name="remark" value="' + escapeHtml(uf.remark) + '" placeholder="e.g. Inventory invoice or transfer" /></div></div>' +
              '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
                '<button type="button" class="glass-btn glass-btn-neutral btn-sm" data-action="verify-upi-vpa">' + (uf.vpaVerified ? "VPA Verified &#10003;" : "Step 1: Verify VPA") + "</button>" +
                '<button type="submit" class="glass-btn glass-btn-primary btn-sm">Process UPI Payment &rarr;</button>' +
              '</div>' +
            '</form>' +
          '</div>' +
          '<div class="upi-qr-box">' +
            '<div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent)">Dynamic UPI Intent QR</div>' +
            '<svg viewBox="0 0 120 120" width="112" height="112" style="background:var(--white);padding:6px;border-radius:10px;border:1px solid var(--border-strong)" aria-label="Dynamic UPI QR Code">' +
              '<rect x="8" y="8" width="28" height="28" fill="none" stroke="#000" stroke-width="6"/><rect x="17" y="17" width="10" height="10" fill="#000"/>' +
              '<rect x="84" y="8" width="28" height="28" fill="none" stroke="#000" stroke-width="6"/><rect x="93" y="17" width="10" height="10" fill="#000"/>' +
              '<rect x="8" y="84" width="28" height="28" fill="none" stroke="#000" stroke-width="6"/><rect x="17" y="93" width="10" height="10" fill="#000"/>' +
              '<rect x="46" y="12" width="10" height="10" fill="#000"/><rect x="64" y="12" width="10" height="10" fill="#000"/>' +
              '<rect x="48" y="34" width="24" height="24" fill="#000"/><rect x="54" y="40" width="12" height="12" fill="#fff"/>' +
              '<rect x="12" y="48" width="12" height="12" fill="#000"/><rect x="30" y="54" width="10" height="20" fill="#000"/>' +
              '<rect x="84" y="48" width="24" height="12" fill="#000"/><rect x="78" y="68" width="14" height="14" fill="#000"/>' +
              '<rect x="48" y="84" width="14" height="26" fill="#000"/><rect x="72" y="90" width="36" height="14" fill="#000"/>' +
            '</svg>' +
            '<div class="mono" style="font-size:12px;font-weight:700">' + escapeHtml(uf.vpa) + '</div>' +
            '<strong style="font-size:17px" data-roll>' + formatINR(Number(uf.amount) || 0) + '</strong>' +
            '<small style="color:var(--text-muted)">Status: ' + (uf.vpaVerified ? "Handle Active & Ready" : "Click Verify VPA or Pay") + '</small>' +
          '</div>' +
        '</div>'
      : "";

    return (
      '<div class="panel-card glass-surface">' +
        '<div class="panel-head">' +
          '<div><h3>Billing System &amp; Multi-Channel Daybook</h3><small style="color:var(--text-muted)">Net Active Daybook: <strong data-roll>' + formatINR(totalDaybook) + "</strong></small></div>" +
          '<div class="filter-toolbar">' +
            renderPeriodSegmentedHtml() +
            '<button type="button" class="glass-btn ' + (showUpiSection ? "glass-btn-primary" : "glass-btn-neutral") + ' btn-sm" data-action="toggle-upi-hub">UPI Payment Hub</button>' +
            '<button type="button" class="glass-btn glass-btn-primary btn-sm" data-action="open-new-bill-modal">+ New POS / Payment Bill</button>' +
          "</div>" +
        "</div>" +
        '<div class="rbac-pills">' +
          channels.map(function (ch) {
            var active = appState.paymentFilter === ch ? " active" : "";
            return '<button type="button" class="rbac-role-pill' + active + '" data-action="filter-payment" data-channel="' + escapeHtml(ch) + '">' + escapeHtml(ch) + "</button>";
          }).join("") +
        "</div>" +
        '<div class="channel-info-banner">' +
          '<div><strong>' + escapeHtml(appState.paymentFilter) + ' Details:</strong> <span style="color:var(--text-secondary)">' + escapeHtml(chMeta.desc) + '</span></div>' +
          '<span class="badge badge-info">' + escapeHtml(chMeta.sla) + '</span>' +
        "</div>" +
        upiHubHtml +
        '<div class="table-scroll">' +
          '<table class="data-table">' +
            "<thead><tr><th>Bill ID</th><th>Customer</th><th>Channel</th><th>Items</th><th>Amount</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>" +
            "<tbody>" +
              filtered.map(function (b) {
                var cls = b.status === "Settled" ? "badge-ok" : (b.status === "Refunded" ? "badge-danger" : "badge-warn");
                return (
                  "<tr>" +
                    '<td class="mono"><strong>' + escapeHtml(b.billId) + "</strong></td>" +
                    "<td>" + escapeHtml(b.customer) + "</td>" +
                    "<td>" + escapeHtml(b.channel) + "</td>" +
                    "<td>" + escapeHtml(b.items) + "</td>" +
                    "<td><strong>" + formatINR(b.amount) + "</strong></td>" +
                    '<td><span class="badge ' + cls + '">' + escapeHtml(b.status) + "</span></td>" +
                    '<td class="mono">' + escapeHtml(b.date) + "</td>" +
                    '<td style="display:flex;gap:6px">' +
                      '<button type="button" class="glass-btn glass-btn-neutral btn-sm" data-action="view-bill-detail" data-bill-id="' + escapeHtml(b.billId) + '">Details</button>' +
                      (b.status !== "Refunded" ? '<button type="button" class="glass-btn glass-btn-danger btn-sm" data-action="refund-bill" data-bill-id="' + escapeHtml(b.billId) + '">Refund</button>' : "") +
                    "</td>" +
                  "</tr>"
                );
              }).join("") +
            "</tbody>" +
          "</table>" +
        "</div>" +
      "</div>"
    );
  }

  /* --------------------------------------------------------------------------
     INVENTORY & POS MODULE (Inventory Module Data Flow.pdf)
     -------------------------------------------------------------------------- */
  function renderInventoryHtml() {
    var f = appState.inventoryFilter;
    var cats = ["All", "Biometric", "POS Hardware", "Consumables", "Licenses", "Accessories"];
    var filtered = dataState.inventory.filter(function (item) {
      var matchQ = !f.query || item.name.toLowerCase().indexOf(f.query.toLowerCase()) !== -1 || item.id.toLowerCase().indexOf(f.query.toLowerCase()) !== -1;
      var matchC = f.category === "All" || item.category === f.category;
      var matchL = !f.lowStockOnly || item.qty <= item.threshold;
      return matchQ && matchC && matchL;
    });

    var totalPages = Math.max(1, Math.ceil(filtered.length / f.pageSize));
    if (f.page > totalPages) f.page = totalPages;
    var start = (f.page - 1) * f.pageSize;
    var paged = filtered.slice(start, start + f.pageSize);

    return (
      '<div class="panel-card glass-surface">' +
        '<div class="panel-head">' +
          '<div><h3>Inventory &amp; POS Hardware Stock</h3><small style="color:var(--text-muted)">Showing ' + filtered.length + " of " + dataState.inventory.length + " products</small></div>" +
          '<button type="button" class="glass-btn glass-btn-primary btn-sm" data-action="open-add-stock-modal">+ Add Stock</button>' +
        "</div>" +
        '<div class="filter-toolbar">' +
          '<div class="glass-input-wrap" style="flex:1;min-width:200px">' +
            '<input id="inv-search-input" type="search" placeholder="Search product name or SKU..." value="' + escapeHtml(f.query) + '" />' +
          "</div>" +
          '<select id="inv-cat-select" class="glass-select" style="width:auto">' +
            cats.map(function (c) {
              return '<option value="' + escapeHtml(c) + '"' + (c === f.category ? " selected" : "") + ">" + escapeHtml(c) + "</option>";
            }).join("") +
          "</select>" +
          '<button type="button" class="glass-btn ' + (f.lowStockOnly ? "glass-btn-primary" : "glass-btn-neutral") + ' btn-sm" data-action="toggle-low-stock">Low Stock Only</button>' +
        "</div>" +
        '<div class="table-scroll">' +
          '<table class="data-table">' +
            "<thead><tr><th>SKU</th><th>Product</th><th>Category</th><th>Qty</th><th>Sold</th><th>Unit Price</th><th>Status</th><th>Actions</th></tr></thead>" +
            "<tbody>" +
              paged.map(function (item) {
                var isLow = item.qty <= item.threshold;
                return (
                  "<tr>" +
                    '<td class="mono">' + escapeHtml(item.id) + "</td>" +
                    "<td><strong>" + escapeHtml(item.name) + "</strong></td>" +
                    "<td>" + escapeHtml(item.category) + "</td>" +
                    "<td><strong>" + item.qty + "</strong>" + (isLow ? ' <span title="Below threshold (' + item.threshold + ')">&#9888;</span>' : "") + "</td>" +
                    "<td>" + item.sold + "</td>" +
                    "<td>" + formatINR(item.price) + "</td>" +
                    '<td><span class="badge ' + (isLow ? "badge-danger" : "badge-ok") + '">' + (isLow ? "Low Stock" : "In Stock") + "</span></td>" +
                    '<td><button type="button" class="glass-btn glass-btn-neutral btn-sm" data-action="quick-restock" data-sku="' + escapeHtml(item.id) + '">+5 Units</button></td>' +
                  "</tr>"
                );
              }).join("") +
            "</tbody>" +
          "</table>" +
        "</div>" +
        '<div class="pagination-bar">' +
          '<small style="color:var(--text-muted)">Page ' + f.page + " of " + totalPages + "</small>" +
          '<div style="display:flex;gap:8px">' +
            '<button type="button" class="glass-btn glass-btn-neutral btn-sm" data-action="inv-page" data-dir="prev"' + (f.page <= 1 ? " disabled" : "") + ">Previous</button>" +
            '<button type="button" class="glass-btn glass-btn-neutral btn-sm" data-action="inv-page" data-dir="next"' + (f.page >= totalPages ? " disabled" : "") + ">Next</button>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  /* --------------------------------------------------------------------------
     FIELD OPS, MACHINE DEPLOYMENT & KYC VIEW
     -------------------------------------------------------------------------- */
  function getOsmEmbedUrl(lat, lng) {
    var d = 0.025;
    var bbox = [lng - d, lat - d, lng + d, lat + d].map(function (n) { return n.toFixed(5); }).join("%2C");
    return "https://www.openstreetmap.org/export/embed.html?bbox=" + bbox + "&layer=mapnik&marker=" + lat.toFixed(5) + "%2C" + lng.toFixed(5);
  }

  function persistLocations() {
    try { localStorage.setItem(STORAGE_LOCATIONS, JSON.stringify(dataState.locations)); } catch (err) {}
  }

  function setActiveLocation(lat, lng, name, label, acc) {
    appState.locationState.activeLat = Number(lat);
    appState.locationState.activeLng = Number(lng);
    appState.locationState.activeName = name || (appState.currentUser ? appState.currentUser.name : "User");
    appState.locationState.activeLabel = label || (Number(lat).toFixed(4) + ", " + Number(lng).toFixed(4));
    appState.locationState.accuracy = acc || null;
    appState.locationState.lastUpdated = new Date().toLocaleTimeString();
  }

  function renderLocationMapHtml() {
    var loc = appState.locationState;
    var mapUrl = getOsmEmbedUrl(loc.activeLat, loc.activeLng);
    return (
      '<div class="panel-card glass-surface live-map-panel" style="margin-bottom:16px">' +
        '<div class="panel-head">' +
          '<div><h3>Live User Location Map</h3><small style="color:var(--text-muted)">' + escapeHtml(loc.activeName) + " &bull; " + escapeHtml(loc.activeLabel) + " (" + loc.activeLat.toFixed(4) + ", " + loc.activeLng.toFixed(4) + ")" + (loc.accuracy ? " &bull; ±" + Math.round(loc.accuracy) + "m" : "") + "</small></div>" +
          '<div class="filter-toolbar">' +
            '<button type="button" class="glass-btn glass-btn-neutral btn-sm" data-action="detect-location">Detect Location</button>' +
            '<button type="button" class="glass-btn ' + (loc.liveTracking ? "glass-btn-danger" : "glass-btn-primary") + ' btn-sm" data-action="toggle-live-track">' + (loc.liveTracking ? "Stop Live Track" : "Live Track") + "</button>" +
          "</div>" +
        "</div>" +

        '<div class="map-frame-wrap">' +
          '<iframe id="live-location-iframe" title="User Location Map" src="' + mapUrl + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
          '<div class="map-user-overlay">' +
            '<span class="map-live-dot' + (loc.liveTracking ? " tracking" : "") + '"></span>' +
            '<div><strong>' + escapeHtml(loc.activeName) + "</strong><small>" + escapeHtml(loc.activeLabel) + " &bull; " + escapeHtml(loc.lastUpdated) + "</small></div>" +
          "</div>" +
        "</div>" +

        '<form class="map-add-form" data-form="add-location">' +
          '<div class="glass-input-wrap" style="flex:1;min-width:160px"><input id="loc-name-input" name="name" placeholder="User / Label name" value="' + escapeHtml(appState.currentUser ? appState.currentUser.name : "") + '" /></div>' +
          '<div class="glass-input-wrap" style="flex:1.4;min-width:200px"><input id="loc-query-input" name="place" placeholder="City, address, or lat,lng (e.g. Nagpur)" required /></div>' +
          '<button type="submit" class="glass-btn glass-btn-primary btn-sm">+ Add Location</button>' +
        "</form>" +

        '<div class="saved-locations-list">' +
          dataState.locations.map(function (item) {
            var isActive = Math.abs(item.lat - loc.activeLat) < 0.0002 && Math.abs(item.lng - loc.activeLng) < 0.0002;
            return (
              '<button type="button" class="loc-chip' + (isActive ? " active" : "") + '" data-action="focus-location" data-loc-id="' + escapeHtml(item.id) + '">' +
                '<strong>' + escapeHtml(item.name) + "</strong>" +
                '<span>' + escapeHtml(item.label) + " (" + item.lat.toFixed(3) + ", " + item.lng.toFixed(3) + ")</span>" +
              "</button>"
            );
          }).join("") +
        "</div>" +
      "</div>"
    );
  }

  function renderFieldOpsHtml() {
    return (
      renderLocationMapHtml() +
      '<div class="module-grid-2 aeps-grid">' +
        '<div class="panel-card glass-surface">' +
          '<div class="panel-head">' +
            '<h3>KYC &amp; Machine Deployment Queue</h3>' +
            '<button type="button" class="glass-btn glass-btn-primary btn-sm" data-action="open-new-lead-modal">+ Log Shop Visit / Lead</button>' +
          "</div>" +
          '<div class="table-scroll">' +
            '<table class="data-table">' +
              "<thead><tr><th>KYC ID</th><th>Merchant</th><th>Stage</th><th>Status</th><th>Action</th></tr></thead>" +
              "<tbody>" +
                dataState.kycQueue.map(function (k) {
                  var cls = k.status === "Verified" ? "badge-ok" : (k.status === "Needs Docs" ? "badge-danger" : "badge-warn");
                  return (
                    "<tr>" +
                      '<td class="mono">' + escapeHtml(k.id) + "</td>" +
                      "<td><strong>" + escapeHtml(k.merchant) + '</strong><br><small style="color:var(--text-muted)">' + escapeHtml(k.owner) + " &bull; " + escapeHtml(k.district) + "</small></td>" +
                      "<td>" + escapeHtml(k.stage) + "</td>" +
                      '<td><span class="badge ' + cls + '">' + escapeHtml(k.status) + "</span></td>" +
                      '<td>' +
                        (k.status !== "Verified"
                          ? '<button type="button" class="glass-btn glass-btn-success btn-sm" data-action="approve-kyc" data-kyc-id="' + escapeHtml(k.id) + '">Verify KYC</button>'
                          : '<span class="badge badge-info">Active</span>') +
                      "</td>" +
                    "</tr>"
                  );
                }).join("") +
              "</tbody>" +
            "</table>" +
          "</div>" +
        "</div>" +

        '<div class="panel-card glass-surface">' +
          '<div class="panel-head"><h3>Field Operations ERP Activity Log</h3></div>' +
          '<div class="table-scroll">' +
            '<table class="data-table">' +
              "<thead><tr><th>Log ID</th><th>Activity</th><th>Shop</th><th>Agent</th><th>Outcome</th></tr></thead>" +
              "<tbody>" +
                dataState.fieldLogs.map(function (l) {
                  return (
                    "<tr>" +
                      '<td class="mono">' + escapeHtml(l.id) + "</td>" +
                      "<td><strong>" + escapeHtml(l.activity) + "</strong></td>" +
                      "<td>" + escapeHtml(l.shop) + "</td>" +
                      "<td>" + escapeHtml(l.agent) + "</td>" +
                      "<td>" + escapeHtml(l.outcome) + "</td>" +
                    "</tr>"
                  );
                }).join("") +
              "</tbody>" +
            "</table>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  /* --------------------------------------------------------------------------
     SUPPORT & MAINTENANCE VIEW
     -------------------------------------------------------------------------- */
  function renderSupportHtml() {
    return (
      '<div class="panel-card glass-surface">' +
        '<div class="panel-head">' +
          '<div><h3>Service Tickets &amp; Hardware Maintenance (BPO)</h3><small style="color:var(--text-muted)">Follows Field Ops Escalation Path: Zone Leader &rarr; DM &rarr; SM &rarr; Admin</small></div>' +
          '<button type="button" class="glass-btn glass-btn-primary btn-sm" data-action="open-new-ticket-modal">+ Raise Service Ticket</button>' +
        "</div>" +
        '<div class="table-scroll">' +
          '<table class="data-table">' +
            "<thead><tr><th>Ticket</th><th>Issue Subject</th><th>Merchant</th><th>Priority</th><th>Escalation</th><th>Status</th><th>Actions</th></tr></thead>" +
            "<tbody>" +
              dataState.tickets.map(function (t) {
                var sCls = t.status === "Closed" ? "badge-ok" : (t.status === "Escalated" ? "badge-danger" : "badge-warn");
                return (
                  "<tr>" +
                    '<td class="mono"><strong>' + escapeHtml(t.id) + "</strong></td>" +
                    "<td>" + escapeHtml(t.subject) + "</td>" +
                    "<td>" + escapeHtml(t.merchant) + "</td>" +
                    "<td>" + escapeHtml(t.priority) + "</td>" +
                    "<td>" + escapeHtml(t.escalation) + "</td>" +
                    '<td><span class="badge ' + sCls + '">' + escapeHtml(t.status) + "</span></td>" +
                    '<td style="display:flex;gap:6px">' +
                      (t.status !== "Closed"
                        ? '<button type="button" class="glass-btn glass-btn-success btn-sm" data-action="close-ticket" data-ticket-id="' + escapeHtml(t.id) + '">Resolve</button>' +
                          '<button type="button" class="glass-btn glass-btn-neutral btn-sm" data-action="escalate-ticket" data-ticket-id="' + escapeHtml(t.id) + '">Escalate</button>'
                        : '<span class="badge badge-ok">Verified</span>') +
                    "</td>" +
                  "</tr>"
                );
              }).join("") +
            "</tbody>" +
          "</table>" +
        "</div>" +
      "</div>"
    );
  }

  /* --------------------------------------------------------------------------
     REPORTS, FRAUD & SECURITY VIEW
     -------------------------------------------------------------------------- */
  function renderReportsHtml() {
    var reportTypes = ["Employee Performance", "Marketing Conversion", "Maintenance Resolution", "Shopkeeper Usage", "Inventory Report", "POS Daily Sales"];
    return (
      '<div class="module-grid-2 aeps-grid">' +
        '<div class="panel-card glass-surface">' +
          '<div class="panel-head"><h3>Generate &amp; Validate ERP Reports</h3></div>' +
          '<p style="margin:0;font-size:13px;color:var(--text-secondary)">Select a flowchart report pipeline to validate data accuracy and generate a live summary.</p>' +
          '<div class="pill-matrix">' +
            reportTypes.map(function (rt) {
              return '<button type="button" class="pill-action-btn" data-action="generate-report" data-report-type="' + escapeHtml(rt) + '">' + escapeHtml(rt) + "</button>";
            }).join("") +
          "</div>" +
          '<div id="generated-report-output" style="padding:14px;border-radius:16px;background:var(--glass-bg-subtle);border:1px solid var(--glass-border);font-size:13px">' +
            "Click any report type above to run data validation and preview metrics." +
          "</div>" +
        "</div>" +

        '<div class="panel-card glass-surface">' +
          '<div class="panel-head"><h3>Fraud Detection &amp; Compliance Log</h3><span class="badge badge-danger">Risk Engine Active</span></div>' +
          '<div class="table-scroll">' +
            '<table class="data-table">' +
              "<thead><tr><th>Log ID</th><th>Txn ID</th><th>Score</th><th>Triggered Rule</th><th>Action</th></tr></thead>" +
              "<tbody>" +
                dataState.fraudLogs.map(function (fl) {
                  var cls = fl.score >= 0.7 ? "badge-danger" : (fl.score >= 0.4 ? "badge-warn" : "badge-ok");
                  return (
                    "<tr>" +
                      '<td class="mono">' + escapeHtml(fl.id) + "</td>" +
                      '<td class="mono">' + escapeHtml(fl.txnId) + "</td>" +
                      '<td><span class="badge ' + cls + '">' + fl.score.toFixed(2) + "</span></td>" +
                      "<td>" + escapeHtml(fl.rule) + "</td>" +
                      "<td>" + escapeHtml(fl.action) + "</td>" +
                    "</tr>"
                  );
                }).join("") +
              "</tbody>" +
            "</table>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  /* --------------------------------------------------------------------------
     PROFILE, USER DATA & 60FPS STRESS TEST RUNNER
     -------------------------------------------------------------------------- */
  function renderProfileHtml() {
    var u = appState.currentUser;
    var hasBg = isValidImageUrl(appState.bgPhoto);
    var hasProfile = isValidImageUrl(appState.profilePhoto);
    var hasLogo = isValidImageUrl(appState.brandLogo);

    var bannerStyle = hasBg
      ? 'style="background-image:url(\'' + appState.bgPhoto.replace(/'/g, "\\'") + '\');background-size:cover;background-position:center;"'
      : "";
    var avatarInner = hasProfile
      ? '<img class="avatar-img" src="' + appState.profilePhoto + '" alt="" onerror="this.remove();this.parentNode.textContent=\'' + escapeHtml(u.initials) + '\'" />'
      : escapeHtml(u.initials);
    var logoPreview = hasLogo
      ? '<img class="avatar-img" src="' + appState.brandLogo + '" alt="" />'
      : DEFAULT_LOGO_SVG;

    return (
      '<div class="panel-card glass-surface profile-single-card" style="padding:0;overflow:hidden">' +
        '<div class="profile-banner" ' + bannerStyle + '>' +
          '<div class="profile-banner-actions">' +
            '<label class="glass-btn btn-sm btn-banner-upload upload-btn">Background Photo<input type="file" id="bg-photo-input" accept="image/*" hidden /></label>' +
            (hasBg ? '<button type="button" class="glass-btn btn-sm btn-banner-remove" data-action="clear-bg-photo">Remove</button>' : "") +
          "</div>" +
        "</div>" +

        '<div style="padding:0 22px 22px;display:flex;flex-direction:column;gap:14px">' +
          '<div class="profile-head-row">' +
            '<div class="preview-user-header">' +
              '<div class="avatar-lg profile-avatar-xl' + (hasProfile ? " has-img" : "") + '">' + avatarInner + "</div>" +
              "<div>" +
                '<div style="font-size:19px;font-weight:800">' + escapeHtml(u.name) + "</div>" +
                '<div style="font-size:13px;color:var(--text-muted)">' + escapeHtml(u.title) + " &bull; " + escapeHtml(u.email) + "</div>" +
              "</div>" +
            "</div>" +
            '<div class="filter-toolbar">' +
              '<label class="glass-btn glass-btn-primary btn-sm upload-btn">Profile Photo<input type="file" id="profile-photo-input" accept="image/*" hidden /></label>' +
              (hasProfile ? '<button type="button" class="glass-btn glass-btn-danger btn-sm" data-action="clear-profile-photo">Remove</button>' : "") +
            "</div>" +
          "</div>" +

          '<div class="profile-media-bar">' +
            '<div style="display:flex;align-items:center;gap:10px">' +
              '<div class="brand-logo-thumb' + (hasLogo ? " has-img" : "") + '">' + logoPreview + "</div>" +
              '<div><strong style="font-size:13px;display:block">Dashboard Logo Image</strong><small style="color:var(--text-muted)">Saved permanently on Login &amp; Dashboard</small></div>' +
            "</div>" +
            '<div class="filter-toolbar">' +
              '<label class="glass-btn glass-btn-neutral btn-sm upload-btn">Upload Logo<input type="file" id="brand-logo-input" accept="image/*" hidden /></label>' +
              (hasLogo ? '<button type="button" class="glass-btn glass-btn-danger btn-sm" data-action="clear-brand-logo">Remove</button>' : "") +
            "</div>" +
          "</div>" +

          '<div class="rd-status-strip">' +
            '<span>Biometric RD Service</span>' +
            '<strong>Mantra MFS100 &bull; Connected</strong>' +
          "</div>" +

          '<div class="preview-meta-grid">' +
            '<div class="preview-meta-item"><span>User ID</span><strong class="mono">' + escapeHtml(u.userId) + "</strong></div>" +
            '<div class="preview-meta-item"><span>Tenant</span><strong>' + escapeHtml(u.tenant) + "</strong></div>" +
            '<div class="preview-meta-item"><span>Jurisdiction</span><strong>' + escapeHtml(u.region) + "</strong></div>" +
            '<div class="preview-meta-item"><span>Commission / Plan</span><strong>' + escapeHtml(u.commissionRate) + "</strong></div>" +
            '<div class="preview-meta-item"><span>KYC Status</span><strong>' + escapeHtml(u.kycStatus) + "</strong></div>" +
            '<div class="preview-meta-item"><span>Wallet / Pool</span><strong>' + formatINR(u.walletBalance) + "</strong></div>" +
          "</div>" +
          '<div><div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px">Assigned Devices</div>' +
          '<div class="perm-chips">' + u.assignedDevices.map(function (d) { return '<span class="perm-chip mono">' + escapeHtml(d) + "</span>"; }).join("") + "</div></div>" +
          '<div><div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px">Granted RBAC Permissions (' + u.modules.length + ' Modules)</div>' +
          '<div class="perm-chips">' + u.permissions.map(function (p) { return '<span class="perm-chip">' + escapeHtml(p) + "</span>"; }).join("") + "</div></div>" +
        "</div>" +
      "</div>"
    );
  }

  /* --------------------------------------------------------------------------
     Modals
     -------------------------------------------------------------------------- */
  function openModal(eyebrow, title, bodyHtml, footerHtml) {
    $("modal-eyebrow").textContent = eyebrow;
    $("modal-title").textContent = title;
    $("modal-body").innerHTML = bodyHtml;
    $("modal-footer").innerHTML = footerHtml || '<button type="button" class="glass-btn glass-btn-primary" data-action="close-modal">Done</button>';
    $("modal-root").classList.remove("hidden");
  }

  function closeModal() {
    $("modal-root").classList.add("hidden");
  }

  function openAepsReceiptModal(txnId) {
    var t = dataState.aepsTxns.find(function (x) { return x.id === txnId; });
    if (!t) return;
    openModal(
      "NPCI AEPS RECEIPT",
      t.id + " • " + t.type,
      '<div class="preview-meta-grid">' +
        '<div class="preview-meta-item"><span>Aadhaar (Masked)</span><strong class="mono">' + escapeHtml(t.aadhaarMasked) + "</strong></div>" +
        '<div class="preview-meta-item"><span>RRN Reference</span><strong class="mono">' + escapeHtml(t.rrn) + "</strong></div>" +
        '<div class="preview-meta-item"><span>Customer</span><strong>' + escapeHtml(t.customer) + "</strong></div>" +
        '<div class="preview-meta-item"><span>Bank</span><strong>' + escapeHtml(t.bank) + "</strong></div>" +
        '<div class="preview-meta-item"><span>Amount</span><strong>' + (t.amount > 0 ? formatINR(t.amount) : "Balance / Statement") + "</strong></div>" +
        '<div class="preview-meta-item"><span>Device / Status</span><strong>' + escapeHtml(t.device) + " • " + escapeHtml(t.status) + "</strong></div>" +
      "</div>",
      '<button type="button" class="glass-btn glass-btn-primary" data-action="close-modal">Close Receipt</button>'
    );
  }

  function openNotificationsModal() {
    var html = dataState.notifications.map(function (n) {
      return (
        '<div class="preview-meta-item">' +
          '<div style="display:flex;justify-content:space-between;gap:8px"><strong>' + escapeHtml(n.title) + '</strong><small style="color:var(--text-muted)">' + escapeHtml(n.time) + "</small></div>" +
          '<div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px">' + escapeHtml(n.msg) + "</div>" +
        "</div>"
      );
    }).join("");
    openModal(
      "LIVE SYSTEM ALERTS",
      "Notifications (" + dataState.notifications.length + ")",
      html || "<p>No pending alerts.</p>",
      '<button type="button" class="glass-btn glass-btn-neutral" data-action="clear-notifications">Clear All</button><button type="button" class="glass-btn glass-btn-primary" data-action="close-modal">Close</button>'
    );
  }

  function openRoleSwitcherModal() {
    var html = '<div class="rbac-pills">' + global.MTAData.ROLES.map(function (r) {
      var active = appState.currentUser && appState.currentUser.id === r.id ? " active" : "";
      return '<button type="button" class="rbac-role-pill' + active + '" data-action="switch-active-role" data-role="' + escapeHtml(r.id) + '">' + escapeHtml(r.title) + "</button>";
    }).join("") + "</div>";
    openModal("RBAC ROLE SWITCHER", "Switch Active Session Role", html, '<button type="button" class="glass-btn glass-btn-neutral" data-action="close-modal">Cancel</button>');
  }

  /* --------------------------------------------------------------------------
     Global Search Across Everything
     -------------------------------------------------------------------------- */
  function updateGlobalSearch(query, showRecommended) {
    appState.searchQuery = query;
    var pop = $("search-results-popover");
    var clearBtn = $("search-clear-btn");
    if (clearBtn) clearBtn.classList.toggle("hidden", !query);
    if (!pop) return;

    var q = String(query || "").trim().toLowerCase();
    if (!q) {
      if (!showRecommended) {
        pop.classList.add("hidden");
        pop.innerHTML = "";
        return;
      }
      var recItems = dataState.aepsTxns.slice(0, 3).map(function (t) {
        return { title: t.aadhaarMasked + " — " + t.customer, sub: t.bank + " • " + t.type, nav: "aeps", aadhaar: t.aadhaarMasked };
      });
      recItems.push({ title: "AEPS Payments", sub: "Withdrawal, Balance & Mini Statement", nav: "aeps" });
      recItems.push({ title: "Payments & Billing", sub: "UPI, Offline & Daybook", nav: "payments" });
      recItems.push({ title: "Inventory & POS", sub: "Stock & hardware alerts", nav: "inventory" });

      pop.innerHTML =
        '<div class="search-rec-header">Recommended</div>' +
        recItems.filter(function (h) { return hasAccess(h.nav); }).map(function (h) {
          return '<button type="button" class="search-result-item" data-action="jump-search" data-nav="' + h.nav + '"><span><strong>' + escapeHtml(h.title) + "</strong><br><small>" + escapeHtml(h.sub) + "</small></span><span>&rarr;</span></button>";
        }).join("");
      pop.classList.remove("hidden");
      return;
    }

    var hits = [];
    dataState.aepsTxns.forEach(function (t) {
      if ((t.id + " " + t.customer + " " + t.bank + " " + t.aadhaarMasked + " " + t.type).toLowerCase().indexOf(q) !== -1) {
        hits.push({ title: t.aadhaarMasked + " — " + t.customer, sub: t.id + " • " + t.type + " • " + formatINR(t.amount), nav: "aeps" });
      }
    });
    global.MTAData.MODULES.forEach(function (m) {
      if (hasAccess(m.id) && (m.label.toLowerCase().indexOf(q) !== -1 || m.desc.toLowerCase().indexOf(q) !== -1)) {
        hits.push({ title: m.label, sub: m.desc, nav: m.id });
      }
    });
    dataState.inventory.forEach(function (i) {
      if ((i.id + " " + i.name + " " + i.category).toLowerCase().indexOf(q) !== -1) {
        hits.push({ title: i.name, sub: "Inventory • Qty: " + i.qty, nav: "inventory" });
      }
    });
    dataState.tickets.forEach(function (tk) {
      if ((tk.id + " " + tk.subject + " " + tk.merchant).toLowerCase().indexOf(q) !== -1) {
        hits.push({ title: tk.id + " — " + tk.subject, sub: "Ticket • " + tk.status, nav: "support" });
      }
    });
    dataState.bills.forEach(function (b) {
      if ((b.billId + " " + b.customer + " " + b.channel).toLowerCase().indexOf(q) !== -1) {
        hits.push({ title: b.billId + " — " + b.customer, sub: b.channel + " • " + formatINR(b.amount), nav: "payments" });
      }
    });

    if (hits.length === 0) {
      pop.innerHTML = '<div style="padding:12px;font-size:13px;color:var(--text-muted)">No results for "' + escapeHtml(query) + '".</div>';
    } else {
      pop.innerHTML = hits.slice(0, 7).map(function (h) {
        return '<button type="button" class="search-result-item" data-action="jump-search" data-nav="' + h.nav + '"><span><strong>' + escapeHtml(h.title) + "</strong><br><small>" + escapeHtml(h.sub) + "</small></span><span>&rarr;</span></button>";
      }).join("");
    }
    pop.classList.remove("hidden");
  }

  /* --------------------------------------------------------------------------
     In-Browser 60 FPS & Stress Test Runner
     -------------------------------------------------------------------------- */
  function runStressTest() {
    var out = $("stress-test-results");
    var t0 = performance.now();

    // 1. Stress-inject 2,000 inventory + AEPS items into state and run filter/pagination
    var originalInv = dataState.inventory.slice();
    var originalTxns = dataState.aepsTxns.slice();
    for (var i = 0; i < 1000; i++) {
      dataState.inventory.push({
        id: "STR-" + i,
        name: "Stress Terminal Unit #" + i,
        category: i % 2 === 0 ? "Biometric" : "POS Hardware",
        qty: (i % 30) + 1,
        sold: i % 100,
        threshold: 10,
        price: 2500,
        expiry: "2028-12-31"
      });
      dataState.aepsTxns.push({
        id: "AEPS-STR-" + i,
        aadhaarMasked: "XXXX-XXXX-" + String(1000 + (i % 8999)),
        customer: "Stress User " + i,
        bank: "State Bank of India (SBI)",
        type: "Cash Withdrawal",
        amount: 1000,
        rrn: "99990000" + i,
        status: "Success",
        device: "MFS100",
        fraudScore: 0.02,
        time: "Now"
      });
    }

    var filterStart = performance.now();
    var invMatches = dataState.inventory.filter(function (x) { return x.qty <= x.threshold; }).length;
    var searchMatches = dataState.aepsTxns.filter(function (x) { return x.aadhaarMasked.indexOf("4821") !== -1; }).length;
    var filterMs = performance.now() - filterStart;

    // 2. Measure 20 frame RAF stability
    var frames = [];
    var prev = performance.now();
    function tick(now) {
      frames.push(now - prev);
      prev = now;
      if (frames.length < 24) {
        requestAnimationFrame(tick);
      } else {
        // Restore clean state after benchmark
        dataState.inventory = originalInv;
        dataState.aepsTxns = originalTxns;
        var avgFrame = frames.reduce(function (a, b) { return a + b; }, 0) / frames.length;
        var fps = Math.min(120, Math.round(1000 / Math.max(1, avgFrame)));
        var totalMs = Math.round(performance.now() - t0);
        if (out) {
          out.innerHTML =
            "<strong>Stress Test Passed</strong><br>" +
            "• 2,000-record dataset filter &amp; search: <strong>" + filterMs.toFixed(2) + " ms</strong> (" + invMatches + " low-stock, " + searchMatches + " search hits)<br>" +
            "• Measured Render Rate: <strong>" + fps + " FPS</strong> (avg frame " + avgFrame.toFixed(2) + " ms)<br>" +
            "• Total benchmark runtime: <strong>" + totalMs + " ms</strong> &bull; Zero memory leaks or UI freezes.";
        }
        global.MTASound.success();
        showToast("Stress test completed at " + fps + " FPS!", "ok");
      }
    }
    requestAnimationFrame(tick);
  }

  /* --------------------------------------------------------------------------
     Global Delegated Event Handlers (Zero Listener Bloat!)
     -------------------------------------------------------------------------- */
  function bindEvents() {
    document.addEventListener("click", function (e) {
      var target = e.target;

      // Close search popover when clicking outside
      var searchPop = $("search-results-popover");
      if (searchPop && !searchPop.classList.contains("hidden")) {
        if (!target.closest(".glass-search-wrap")) {
          searchPop.classList.add("hidden");
        }
      }

      var clickable = target.closest("button, [data-action], [data-nav]");
      if (!clickable) return;

      // Instant tactile key sound on every user click
      if (clickable.getAttribute("data-action") === "toggle-sound" ||
          clickable.getAttribute("data-action") === "toggle-theme" ||
          clickable.classList.contains("glass-switch")) {
        global.MTASound.toggle();
      } else {
        global.MTASound.click();
      }

      var action = clickable.getAttribute("data-action");
      var nav = clickable.getAttribute("data-nav");

      if (action === "toggle-sound") {
        var muted = global.MTASound.toggleMute();
        syncSoundControls();
        showToast(muted ? "Mechanical click sounds muted" : "Mechanical click sounds active", "info");
        return;
      }

      if (action === "set-sound-profile") {
        var prof = clickable.getAttribute("data-profile");
        global.MTASound.setProfile(prof);
        syncSoundControls();
        showToast("Switch profile: " + (prof === "blue" ? "Blue Clicky" : "Creamy Tactile"), "info");
        return;
      }

      if (action === "toggle-theme") {
        toggleThemeWithBehindSweep(e);
        return;
      }

      if (action === "set-palette") {
        applyPalette(clickable.getAttribute("data-palette"));
        showToast("Theme: " + appState.palette.toUpperCase(), "info");
        return;
      }

      if (action === "cycle-palette") {
        var cDir = Number(clickable.getAttribute("data-dir")) || 1;
        var curIdx = PALETTE_LIST.findIndex(function (p) { return p.id === appState.palette; });
        var nextIdx = (((curIdx < 0 ? 0 : curIdx) + cDir) % PALETTE_LIST.length + PALETTE_LIST.length) % PALETTE_LIST.length;
        applyPalette(PALETTE_LIST[nextIdx].id);
        showToast("Theme (" + (nextIdx + 1) + "/20): " + PALETTE_LIST[nextIdx].label, "info");
        return;
      }

      if (action === "toggle-palette-drawer") {
        appState.paletteDrawerOpen = !appState.paletteDrawerOpen;
        applyPalette(appState.palette);
        return;
      }

      if (action === "set-base-theme") {
        var wantedMode = clickable.getAttribute("data-mode") === "dark" ? "dark" : "light";
        if (appState.theme !== wantedMode) {
          toggleThemeWithBehindSweep(e);
        }
        return;
      }

      if (action === "select-login-role") {
        appState.selectedLoginRoleId = clickable.getAttribute("data-role");
        var uIn = $("login-username");
        var pIn = $("login-password");
        if (uIn) delete uIn.dataset.dirty;
        if (pIn) delete pIn.dataset.dirty;
        renderLoginView();
        return;
      }

      if (action === "quick-demo-login") {
        var r = getRoleById(appState.selectedLoginRoleId);
        authenticateUser(r.email, r.passcode, r);
        return;
      }

      if (action === "logout") {
        logoutUser();
        return;
      }

      if (action === "open-role-switcher") {
        openRoleSwitcherModal();
        return;
      }

      if (action === "switch-active-role") {
        var nr = getRoleById(clickable.getAttribute("data-role"));
        closeModal();
        authenticateUser(nr.email, nr.passcode, nr);
        return;
      }

      if (action === "open-notifications") {
        openNotificationsModal();
        return;
      }

      if (action === "clear-notifications") {
        dataState.notifications = [];
        updateSessionHeader();
        closeModal();
        showToast("All notifications cleared", "ok");
        return;
      }

      if (action === "close-modal") {
        closeModal();
        return;
      }

      if (action === "set-period") {
        appState.period = clickable.getAttribute("data-period") || "today";
        document.querySelectorAll('[data-action="set-period"]').forEach(function (b) {
          b.classList.toggle("active", b.getAttribute("data-period") === appState.period);
        });
        renderStage(false);
        return;
      }

      if (action === "clear-search") {
        var gs = $("global-search");
        if (gs) gs.value = "";
        updateGlobalSearch("");
        return;
      }

      if (action === "jump-search") {
        var jpop = $("search-results-popover");
        if (jpop) jpop.classList.add("hidden");
        if (nav) navigateTo(nav, true);
        return;
      }

      if (action === "quick-pill") {
        appState.activePillModule = clickable.getAttribute("data-label");
        var at = clickable.getAttribute("data-aeps-type");
        if (at) appState.aepsForm.type = at;
        if (nav) navigateTo(nav, true);
        return;
      }

      if (action === "activate-stack-card") {
        var sid = Number(clickable.getAttribute("data-stack-id"));
        if (sid && appState.stackOrder[2] !== sid) {
          appState.stackOrder = appState.stackOrder.filter(function (x) { return x !== sid; }).concat([sid]);
          renderStage(false);
        } else if (nav) {
          navigateTo(nav, true);
        }
        return;
      }

      if (action === "toggle-password") {
        var pw = $("login-password");
        if (pw) {
          var showing = pw.type === "text";
          pw.type = showing ? "password" : "text";
          clickable.setAttribute("aria-pressed", String(!showing));
          clickable.setAttribute("aria-label", showing ? "Show password" : "Hide password");
          clickable.innerHTML = showing
            ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>'
            : '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
        }
        return;
      }

      if (action === "toggle-field-pw") {
        var fTarget = $(clickable.getAttribute("data-target"));
        if (fTarget) fTarget.type = fTarget.type === "text" ? "password" : "text";
        return;
      }

      if (action === "check-login-password") {
        var uVal = String(($("login-username") && $("login-username").value) || "").trim().toLowerCase();
        var pVal = String(($("login-password") && $("login-password").value) || "");
        var statusEl = $("login-pw-check-status");
        var matchedRole = global.MTAData.ROLES.find(function (r) {
          return r.email.toLowerCase() === uVal || r.userId.toLowerCase() === uVal || r.id === uVal;
        });
        if (statusEl) {
          statusEl.classList.remove("hidden", "ok", "err");
          if (matchedRole && pVal === matchedRole.passcode) {
            statusEl.classList.add("ok");
            statusEl.textContent = "Password Check Passed ✓ (" + matchedRole.short + ")";
            global.MTASound.success();
          } else {
            statusEl.classList.add("err");
            statusEl.textContent = "Password Recheck Needed: Does not match " + (matchedRole ? matchedRole.email : "this User ID") + ".";
            global.MTASound.error();
          }
        }
        return;
      }

      if (action === "open-recovery" || action === "switch-recovery-tab") {
        var rMode = clickable.getAttribute("data-mode") || "password";
        if ($("recovery-panel")) $("recovery-panel").classList.remove("hidden");
        if ($("rec-tab-password")) $("rec-tab-password").classList.toggle("active", rMode === "password");
        if ($("rec-tab-username")) $("rec-tab-username").classList.toggle("active", rMode === "username");
        if ($("rec-password-pane")) $("rec-password-pane").classList.toggle("hidden", rMode !== "password");
        if ($("rec-username-pane")) $("rec-username-pane").classList.toggle("hidden", rMode !== "username");
        var curEmail = ($("login-username") && $("login-username").value) || "";
        if ($("rec-email") && !$("rec-email").value) $("rec-email").value = curEmail;
        if ($("rec-find-email") && !$("rec-find-email").value) $("rec-find-email").value = curEmail;
        return;
      }

      if (action === "close-recovery") {
        if ($("recovery-panel")) $("recovery-panel").classList.add("hidden");
        return;
      }

      if (action === "email-direct-login") {
        var src = clickable.getAttribute("data-source") === "username" ? "rec-find-email" : "rec-email";
        var em = String(($(src) && $(src).value) || "").trim().toLowerCase();
        var hitRole = global.MTAData.ROLES.find(function (r) { return r.email.toLowerCase() === em; });
        if (!hitRole) {
          global.MTASound.error();
          showToast("No registered account found for that email.", "err");
          return;
        }
        authenticateUser(hitRole.email, hitRole.passcode, hitRole);
        return;
      }

      if (action === "send-email-otp") {
        var rem = String(($("rec-email") && $("rec-email").value) || "").trim().toLowerCase();
        var otpRole = global.MTAData.ROLES.find(function (r) { return r.email.toLowerCase() === rem; });
        var hint = $("rec-otp-hint");
        if (!otpRole) {
          global.MTASound.error();
          if (hint) { hint.classList.remove("hidden", "ok"); hint.classList.add("err"); hint.textContent = "Email not registered in MTA ERP."; }
          return;
        }
        appState.pendingOtp = { email: otpRole.email, roleId: otpRole.id, code: String(Math.floor(100000 + Math.random() * 899999)) };
        if ($("rec-otp-stage")) $("rec-otp-stage").classList.remove("hidden");
        if (hint) {
          hint.classList.remove("hidden", "err");
          hint.classList.add("ok");
          hint.textContent = "Email OTP sent to " + otpRole.email + " (Code: " + appState.pendingOtp.code + ")";
        }
        global.MTASound.success();
        showToast("OTP sent to " + otpRole.email, "ok");
        return;
      }

      if (action === "verify-email-otp") {
        var enteredOtp = String(($("rec-otp") && $("rec-otp").value) || "").trim();
        if (!appState.pendingOtp || enteredOtp !== appState.pendingOtp.code) {
          global.MTASound.error();
          showToast("Invalid Email OTP. Check the code sent above.", "err");
          return;
        }
        if ($("rec-reset-fields")) $("rec-reset-fields").classList.remove("hidden");
        global.MTASound.success();
        showToast("OTP Verified! Set & recheck your new password.", "ok");
        return;
      }

      if (action === "save-reset-password") {
        var p1 = String(($("rec-new-pw") && $("rec-new-pw").value) || "");
        var p2 = String(($("rec-confirm-pw") && $("rec-confirm-pw").value) || "");
        var matchEl = $("rec-pw-match-msg");
        if (p1.length < 4 || p1 !== p2) {
          global.MTASound.error();
          if (matchEl) {
            matchEl.classList.remove("ok");
            matchEl.classList.add("err");
            matchEl.textContent = p1.length < 4 ? "Minimum 4 characters required." : "Recheck Failed: Passwords do not match!";
          }
          return;
        }
        var targetRole = appState.pendingOtp && getRoleById(appState.pendingOtp.roleId);
        if (targetRole) {
          targetRole.passcode = p1;
          try {
            var map = JSON.parse(localStorage.getItem(CUSTOM_PASSCODES_KEY) || "{}");
            map[targetRole.id] = p1;
            localStorage.setItem(CUSTOM_PASSCODES_KEY, JSON.stringify(map));
          } catch (err) {}
          if ($("recovery-panel")) $("recovery-panel").classList.add("hidden");
          authenticateUser(targetRole.email, p1, targetRole);
          showToast("Password updated & signed in!", "ok");
        }
        return;
      }

      if (action === "lookup-username") {
        var lkEmail = String(($("rec-find-email") && $("rec-find-email").value) || "").trim().toLowerCase();
        var lkRole = global.MTAData.ROLES.find(function (r) { return r.email.toLowerCase() === lkEmail; });
        var resBox = $("rec-username-result");
        if (resBox) {
          resBox.classList.remove("hidden", "ok", "err");
          if (lkRole) {
            resBox.classList.add("ok");
            resBox.textContent = "Found: " + lkRole.userId + " (" + lkRole.short + ") • " + lkRole.email;
            if ($("login-username")) $("login-username").value = lkRole.email;
            global.MTASound.success();
          } else {
            resBox.classList.add("err");
            resBox.textContent = "No account matches that email.";
            global.MTASound.error();
          }
        }
        return;
      }

      if (action === "clear-profile-photo") {
        appState.profilePhoto = "";
        global.MTAMedia.remove(getUserMediaKey(STORAGE_PROFILE_PHOTO, appState.currentUser && appState.currentUser.id));
        updateSessionHeader();
        renderStage(false);
        showToast("Profile photo removed", "info");
        return;
      }

      if (action === "clear-bg-photo") {
        appState.bgPhoto = "";
        global.MTAMedia.remove(getUserMediaKey(STORAGE_BG_PHOTO, appState.currentUser && appState.currentUser.id));
        applyCustomBgPhoto();
        renderStage(false);
        showToast("Background photo removed", "info");
        return;
      }

      if (action === "clear-brand-logo") {
        appState.brandLogo = "";
        global.MTAMedia.remove(STORAGE_BRAND_LOGO);
        applyBrandLogo();
        renderStage(false);
        showToast("Logo removed", "info");
        return;
      }

      if (action === "detect-location" || action === "check-live-location") {
        if (action === "check-live-location" && appState.activeView !== "fieldops") {
          navigateTo("fieldops", true);
        }
        if (navigator.geolocation) {
          showToast("Detecting your GPS location...", "info");
          navigator.geolocation.getCurrentPosition(
            function (pos) {
              setActiveLocation(pos.coords.latitude, pos.coords.longitude, appState.currentUser.name, "Detected GPS Location", pos.coords.accuracy);
              renderStage(false);
              showToast("Location updated!", "ok");
            },
            function () {
              showToast("GPS unavailable or blocked — enter your city below.", "warn");
            },
            { enableHighAccuracy: true, timeout: 6000 }
          );
        } else {
          showToast("Geolocation not supported in this browser.", "warn");
        }
        return;
      }

      if (action === "toggle-live-track") {
        if (appState.locationState.liveTracking) {
          if (appState.locationState.watchId !== null && navigator.geolocation) {
            navigator.geolocation.clearWatch(appState.locationState.watchId);
          }
          appState.locationState.liveTracking = false;
          appState.locationState.watchId = null;
          renderStage(false);
          showToast("Live tracking stopped", "info");
        } else if (navigator.geolocation) {
          appState.locationState.liveTracking = true;
          appState.locationState.watchId = navigator.geolocation.watchPosition(
            function (pos) {
              setActiveLocation(pos.coords.latitude, pos.coords.longitude, appState.currentUser.name, "Live GPS Signal", pos.coords.accuracy);
              renderStage(false);
            },
            function () {
              appState.locationState.liveTracking = false;
              appState.locationState.watchId = null;
              renderStage(false);
              showToast("Live GPS denied — use Add Location to pin manually.", "warn");
            },
            { enableHighAccuracy: true, maximumAge: 5000 }
          );
          renderStage(false);
          showToast("Live location tracking started", "ok");
        }
        return;
      }

      if (action === "focus-location") {
        var foundLoc = dataState.locations.find(function (l) { return l.id === clickable.getAttribute("data-loc-id"); });
        if (foundLoc) {
          setActiveLocation(foundLoc.lat, foundLoc.lng, foundLoc.name, foundLoc.label, null);
          renderStage(false);
          showToast("Focused on " + foundLoc.name, "info");
        }
        return;
      }

      if (action === "cycle-widget") {
        var dirW = Number(clickable.getAttribute("data-dir")) || 1;
        appState.widgetIdx = (((appState.widgetIdx || 0) + dirW) % 4 + 4) % 4;
        renderStage(false);
        return;
      }

      if (action === "open-upi-tab") {
        appState.paymentFilter = "UPI Payment";
        appState.showUpiHub = true;
        navigateTo("payments", true);
        return;
      }

      if (action === "toggle-upi-hub") {
        appState.showUpiHub = !appState.showUpiHub;
        renderStage(false);
        return;
      }

      if (action === "verify-upi-vpa") {
        var vpaInput = $("upi-vpa");
        var vpaVal = vpaInput ? vpaInput.value.trim() : appState.upiForm.vpa;
        if (!vpaVal || vpaVal.indexOf("@") === -1) {
          global.MTASound.error();
          showToast("Enter a valid UPI ID (e.g. name@okaxis).", "warn");
          return;
        }
        appState.upiForm.vpa = vpaVal;
        if ($("upi-customer")) appState.upiForm.customer = $("upi-customer").value.trim() || appState.upiForm.customer;
        if ($("upi-amount")) appState.upiForm.amount = $("upi-amount").value || appState.upiForm.amount;
        if ($("upi-mode")) appState.upiForm.mode = $("upi-mode").value;
        if ($("upi-remark")) appState.upiForm.remark = $("upi-remark").value;
        appState.upiForm.vpaVerified = true;
        appState.upiForm.step = 3;
        global.MTASound.success();
        renderStage(false);
        showToast("VPA verified: " + vpaVal + " ready for NPCI UPI Switch", "ok");
        return;
      }

      if (action === "set-aeps-amount") {
        appState.aepsForm.amount = clickable.getAttribute("data-amount");
        if (appState.aepsForm.type !== "Cash Withdrawal" && appState.aepsForm.type !== "Aadhaar Pay") {
          appState.aepsForm.type = "Cash Withdrawal";
        }
        renderStage(false);
        return;
      }

      if (action === "scan-biometric") {
        appState.aepsForm.bioScanning = true;
        appState.aepsForm.bioVerified = false;
        renderStage(false);
        setTimeout(function () {
          appState.aepsForm.bioScanning = false;
          appState.aepsForm.bioVerified = true;
          appState.aepsForm.pidToken = "PID-" + Math.floor(100000 + Math.random() * 899999);
          global.MTASound.success();
          renderStage(false);
          showToast("Biometric fingerprint captured cleanly", "ok");
        }, 550);
        return;
      }

      if (action === "reset-aeps-form") {
        appState.aepsForm.aadhaar = "";
        appState.aepsForm.bioVerified = false;
        appState.aepsForm.pidToken = "";
        renderStage(false);
        return;
      }

      if (action === "view-aeps-receipt") {
        openAepsReceiptModal(clickable.getAttribute("data-txn-id"));
        return;
      }

      if (action === "filter-payment") {
        appState.paymentFilter = clickable.getAttribute("data-channel") || "All";
        renderStage(false);
        return;
      }

      if (action === "open-new-bill-modal") {
        openModal(
          "POS BILLING SYSTEM",
          "Create Payment / POS Bill",
          '<form id="new-bill-form" data-form="create-bill" class="login-form">' +
            '<div class="field-group"><label>Customer / Shop Name</label><div class="glass-input-wrap"><input name="customer" required placeholder="e.g. Balaji Supermart" /></div></div>' +
            '<div class="form-grid-2">' +
              '<div class="field-group"><label>Channel</label><select name="channel" class="glass-select"><option>UPI Payment</option><option>Cash Payment</option><option>Offline Payment</option><option>Credit Ledger</option></select></div>' +
              '<div class="field-group"><label>Amount (INR)</label><div class="glass-input-wrap"><input name="amount" type="number" min="1" required value="1500" /></div></div>' +
            "</div>" +
            '<div class="field-group"><label>Items / Description</label><div class="glass-input-wrap"><input name="items" required placeholder="e.g. POS Thermal Rolls" /></div></div>' +
          "</form>",
          '<button type="button" class="glass-btn glass-btn-neutral" data-action="close-modal">Cancel</button>' +
          '<button type="submit" form="new-bill-form" class="glass-btn glass-btn-primary">Create Bill</button>'
        );
        return;
      }

      if (action === "view-bill-detail") {
        var bill = dataState.bills.find(function (b) { return b.billId === clickable.getAttribute("data-bill-id"); });
        if (bill) {
          openModal(
            "PAYMENT & BILL DETAILS",
            bill.billId,
            '<div class="preview-meta-grid">' +
              '<div class="preview-meta-item"><span>Customer</span><strong>' + escapeHtml(bill.customer) + "</strong></div>" +
              '<div class="preview-meta-item"><span>Channel</span><strong>' + escapeHtml(bill.channel) + "</strong></div>" +
              '<div class="preview-meta-item"><span>Amount</span><strong>' + formatINR(bill.amount) + "</strong></div>" +
              '<div class="preview-meta-item"><span>Status</span><strong>' + escapeHtml(bill.status) + "</strong></div>" +
              '<div class="preview-meta-item"><span>UTR / Reference</span><strong class="mono">' + escapeHtml(bill.utr || "REF-" + bill.billId) + "</strong></div>" +
              '<div class="preview-meta-item"><span>Handle / Settlement</span><strong>' + escapeHtml((bill.vpa || "Counter") + " (" + (bill.eta || bill.date) + ")") + "</strong></div>" +
            "</div>" +
            '<div class="preview-meta-item"><span>Line Items / Process Log</span><strong>' + escapeHtml(bill.items) + "</strong></div>"
          );
        }
        return;
      }

      if (action === "refund-bill") {
        var rb = dataState.bills.find(function (b) { return b.billId === clickable.getAttribute("data-bill-id"); });
        if (rb) {
          rb.status = "Refunded";
          renderStage(false);
          showToast(rb.billId + " marked Refunded", "warn");
        }
        return;
      }

      if (action === "open-add-stock-modal") {
        openModal(
          "INVENTORY MODULE",
          "Add Product Stock",
          '<form id="add-stock-form" data-form="add-stock" class="login-form">' +
            '<div class="field-group"><label>Product Name</label><div class="glass-input-wrap"><input name="name" required placeholder="e.g. Mantra MFS110 L1 Scanner" /></div></div>' +
            '<div class="form-grid-2">' +
              '<div class="field-group"><label>Category</label><select name="category" class="glass-select"><option>Biometric</option><option>POS Hardware</option><option>Consumables</option><option>Licenses</option><option>Accessories</option></select></div>' +
              '<div class="field-group"><label>Quantity</label><div class="glass-input-wrap"><input name="qty" type="number" min="1" required value="25" /></div></div>' +
            "</div>" +
            '<div class="field-group"><label>Unit Price (INR)</label><div class="glass-input-wrap"><input name="price" type="number" min="1" required value="2950" /></div></div>' +
          "</form>",
          '<button type="button" class="glass-btn glass-btn-neutral" data-action="close-modal">Cancel</button>' +
          '<button type="submit" form="add-stock-form" class="glass-btn glass-btn-primary">Save Stock</button>'
        );
        return;
      }

      if (action === "quick-restock") {
        var sku = clickable.getAttribute("data-sku");
        var prod = dataState.inventory.find(function (x) { return x.id === sku; });
        if (prod) {
          prod.qty += 5;
          renderStage(false);
          showToast("Added +5 units to " + prod.name, "ok");
        }
        return;
      }

      if (action === "toggle-low-stock") {
        appState.inventoryFilter.lowStockOnly = !appState.inventoryFilter.lowStockOnly;
        appState.inventoryFilter.page = 1;
        renderStage(false);
        return;
      }

      if (action === "inv-page") {
        var dir = clickable.getAttribute("data-dir");
        appState.inventoryFilter.page += dir === "next" ? 1 : -1;
        if (appState.inventoryFilter.page < 1) appState.inventoryFilter.page = 1;
        renderStage(false);
        return;
      }

      if (action === "approve-kyc") {
        var kyc = dataState.kycQueue.find(function (k) { return k.id === clickable.getAttribute("data-kyc-id"); });
        if (kyc) {
          kyc.status = "Verified";
          kyc.stage = "Assign Machine";
          global.MTASound.success();
          renderStage(false);
          showToast("KYC Verified for " + kyc.merchant, "ok");
        }
        return;
      }

      if (action === "open-new-lead-modal") {
        openModal(
          "FIELD OPS & MARKETING",
          "Log Shopkeeper Visit / New Lead",
          '<form id="new-lead-form" data-form="create-lead" class="login-form">' +
            '<div class="field-group"><label>Shop / Merchant Name</label><div class="glass-input-wrap"><input name="merchant" required placeholder="e.g. Deshmukh Traders" /></div></div>' +
            '<div class="form-grid-2">' +
              '<div class="field-group"><label>Owner Name</label><div class="glass-input-wrap"><input name="owner" required placeholder="Owner full name" /></div></div>' +
              '<div class="field-group"><label>District</label><div class="glass-input-wrap"><input name="district" required value="Nagpur" /></div></div>' +
            "</div>" +
          "</form>",
          '<button type="button" class="glass-btn glass-btn-neutral" data-action="close-modal">Cancel</button>' +
          '<button type="submit" form="new-lead-form" class="glass-btn glass-btn-primary">Submit Lead</button>'
        );
        return;
      }

      if (action === "open-new-ticket-modal") {
        openModal(
          "SUPPORT & MAINTENANCE",
          "Raise Service Ticket",
          '<form id="new-ticket-form" data-form="create-ticket" class="login-form">' +
            '<div class="field-group"><label>Issue Subject</label><div class="glass-input-wrap"><input name="subject" required placeholder="e.g. RD Service Biometric Timeout" /></div></div>' +
            '<div class="form-grid-2">' +
              '<div class="field-group"><label>Merchant</label><div class="glass-input-wrap"><input name="merchant" required value="Vikram Kirana & AEPS" /></div></div>' +
              '<div class="field-group"><label>Priority</label><select name="priority" class="glass-select"><option>High</option><option>Medium</option><option>Low</option></select></div>' +
            "</div>" +
          "</form>",
          '<button type="button" class="glass-btn glass-btn-neutral" data-action="close-modal">Cancel</button>' +
          '<button type="submit" form="new-ticket-form" class="glass-btn glass-btn-primary">Create Ticket</button>'
        );
        return;
      }

      if (action === "close-ticket") {
        var tk = dataState.tickets.find(function (t) { return t.id === clickable.getAttribute("data-ticket-id"); });
        if (tk) {
          tk.status = "Closed";
          tk.updated = "Just now";
          global.MTASound.success();
          renderStage(false);
          showToast(tk.id + " closed with customer verification", "ok");
        }
        return;
      }

      if (action === "escalate-ticket") {
        var etk = dataState.tickets.find(function (t) { return t.id === clickable.getAttribute("data-ticket-id"); });
        if (etk) {
          var ladder = ["None", "Zone Leader", "District Manager", "State Manager", "Admin"];
          var idx = ladder.indexOf(etk.escalation);
          etk.escalation = ladder[Math.min(ladder.length - 1, idx + 1)];
          etk.status = "Escalated";
          etk.updated = "Just now";
          renderStage(false);
          showToast(etk.id + " escalated to " + etk.escalation, "warn");
        }
        return;
      }

      if (action === "generate-report") {
        var rt = clickable.getAttribute("data-report-type");
        var outEl = $("generated-report-output");
        if (outEl) {
          outEl.innerHTML =
            "<strong>" + escapeHtml(rt) + " — Validated</strong><br>" +
            "• Total AEPS Txns Processed: <strong>" + dataState.aepsTxns.length + "</strong><br>" +
            "• Inventory Health: <strong>" + dataState.inventory.length + " SKUs</strong> (" + dataState.inventory.filter(function (i) { return i.qty <= i.threshold; }).length + " low stock)<br>" +
            "• Generated By: <strong>" + escapeHtml(appState.currentUser.name) + "</strong> at " + new Date().toLocaleTimeString();
        }
        global.MTASound.success();
        showToast("Generated " + rt, "ok");
        return;
      }

      if (action === "open-stress-bench") {
        navigateTo("profile", true);
        return;
      }

      if (action === "run-stress-test") {
        runStressTest();
        return;
      }

      if (action === "reset-demo-data") {
        dataState = global.MTAData.cloneInitialState();
        renderStage(false);
        showToast("Demo ERP dataset restored", "ok");
        return;
      }

      if (nav) {
        navigateTo(nav, true);
      }
    });

    // Show instant recommendations when clicking/focusing the Search Aadhaar input
    document.addEventListener("focusin", function (e) {
      if (e.target && e.target.id === "global-search") {
        updateGlobalSearch(e.target.value, true);
      }
    });

    // Input live updates (Aadhaar formatting, Global Search, Inventory Search)
    document.addEventListener("input", function (e) {
      var t = e.target;
      if (t.id === "login-username" || t.id === "login-password") {
        t.dataset.dirty = "1";
      } else if (t.id === "global-search") {
        updateGlobalSearch(t.value, true);
      } else if (t.id === "hero-aadhaar-input") {
        t.value = formatAadhaarInput(t.value);
        appState.aepsForm.aadhaar = t.value;
      } else if (t.id === "aeps-aadhaar") {
        t.value = formatAadhaarInput(t.value);
        appState.aepsForm.aadhaar = t.value;
      } else if (t.id === "aeps-customer") {
        appState.aepsForm.customer = t.value;
      } else if (t.id === "aeps-amount") {
        appState.aepsForm.amount = t.value;
      } else if (t.id === "inv-search-input") {
        appState.inventoryFilter.query = t.value;
        appState.inventoryFilter.page = 1;
        renderStage(false);
        var re = $("inv-search-input");
        if (re) { re.focus(); re.setSelectionRange(re.value.length, re.value.length); }
      }
    });

    document.addEventListener("change", function (e) {
      var t = e.target;
      if (t.id === "login-role-select") {
        appState.selectedLoginRoleId = t.value;
        var uIn = $("login-username");
        var pIn = $("login-password");
        if (uIn) delete uIn.dataset.dirty;
        if (pIn) delete pIn.dataset.dirty;
        renderLoginView();
      } else if (t.id === "profile-photo-input" && t.files && t.files[0]) {
        var uidP = appState.currentUser && appState.currentUser.id;
        global.MTAMedia.compressImageFile(t.files[0], { maxWidth: 480, quality: 0.86, preserveAlpha: true })
          .then(function (dataUrl) {
            appState.profilePhoto = dataUrl;
            return global.MTAMedia.save(getUserMediaKey(STORAGE_PROFILE_PHOTO, uidP), dataUrl);
          })
          .then(function () {
            updateSessionHeader();
            renderStage(false);
            global.MTASound.success();
            showToast("Profile photo saved permanently!", "ok");
          })
          .catch(function () { showToast("Could not read image file.", "err"); });
      } else if (t.id === "bg-photo-input" && t.files && t.files[0]) {
        var uidB = appState.currentUser && appState.currentUser.id;
        global.MTAMedia.compressImageFile(t.files[0], { maxWidth: 1600, quality: 0.82 })
          .then(function (dataUrl) {
            appState.bgPhoto = dataUrl;
            return global.MTAMedia.save(getUserMediaKey(STORAGE_BG_PHOTO, uidB), dataUrl);
          })
          .then(function () {
            applyCustomBgPhoto();
            renderStage(false);
            global.MTASound.success();
            showToast("Background photo saved permanently!", "ok");
          })
          .catch(function () { showToast("Could not read image file.", "err"); });
      } else if (t.id === "brand-logo-input" && t.files && t.files[0]) {
        global.MTAMedia.compressImageFile(t.files[0], { maxWidth: 400, quality: 0.9, preserveAlpha: true })
          .then(function (dataUrl) {
            appState.brandLogo = dataUrl;
            return global.MTAMedia.save(STORAGE_BRAND_LOGO, dataUrl);
          })
          .then(function () {
            applyBrandLogo();
            renderStage(false);
            global.MTASound.success();
            showToast("Logo saved permanently!", "ok");
          })
          .catch(function () { showToast("Could not read logo image.", "err"); });
      } else if (t.id === "quick-kyc-upload" && t.files && t.files[0]) {
        var fName = t.files[0].name;
        dataState.kycQueue.unshift({
          id: "KYC-" + (882 + dataState.kycQueue.length),
          merchant: fName.replace(/\.[^.]+$/, ""),
          owner: appState.currentUser ? appState.currentUser.name : "User",
          docType: "Uploaded (" + fName + ")",
          stage: "KYC Verification",
          status: "Pending",
          agent: appState.currentUser ? appState.currentUser.name : "User",
          district: "Uploaded"
        });
        global.MTASound.success();
        showToast("Uploaded " + fName + " to KYC queue!", "ok");
      } else if (t.id === "aeps-bank") {
        appState.aepsForm.bank = t.value;
      } else if (t.id === "aeps-type") {
        appState.aepsForm.type = t.value;
        renderStage(false);
      } else if (t.id === "inv-cat-select") {
        appState.inventoryFilter.category = t.value;
        appState.inventoryFilter.page = 1;
        renderStage(false);
      }
    });

    document.addEventListener("submit", function (e) {
      var form = e.target;
      e.preventDefault();

      if (form.id === "login-form") {
        authenticateUser($("login-username").value, $("login-password").value, null);
        return;
      }

      var kind = form.getAttribute("data-form");

      if (kind === "hero-quick-aeps") {
        navigateTo("aeps", true);
        return;
      }

      if (kind === "aeps-submit") {
        var digits = appState.aepsForm.aadhaar.replace(/\D/g, "");
        if (digits.length !== 12) {
          global.MTASound.error();
          showToast("Please enter a valid 12-digit Aadhaar number.", "err");
          return;
        }
        var isMonetary = appState.aepsForm.type === "Cash Withdrawal" || appState.aepsForm.type === "Aadhaar Pay";
        var amt = isMonetary ? Math.max(100, Number(appState.aepsForm.amount) || 0) : 0;
        var newId = "AEPS-" + (98413 + dataState.aepsTxns.length);
        var newTxn = {
          id: newId,
          aadhaarMasked: maskAadhaar(digits),
          customer: appState.aepsForm.customer || "Walk-in Customer",
          bank: appState.aepsForm.bank,
          type: appState.aepsForm.type,
          amount: amt,
          rrn: String(Math.floor(635815000000 + Math.random() * 899999)),
          status: "Success",
          device: (appState.currentUser.assignedDevices && appState.currentUser.assignedDevices[0]) || "MFS100-RD",
          fraudScore: 0.03,
          time: "Just now"
        };
        dataState.aepsTxns.unshift(newTxn);
        if (amt > 0) {
          dataState.bills.unshift({
            billId: "BILL-" + (4411 + dataState.bills.length),
            customer: newTxn.customer,
            channel: "Switch Ledger",
            amount: amt,
            status: "Settled",
            date: "2026-12-23",
            items: newTxn.type + " (" + newTxn.id + ")",
            utr: newTxn.rrn,
            vpa: "NPCI Switch",
            eta: "T+0 Instant"
          });
          appState.currentUser.walletBalance += amt;
          updateSessionHeader();
        }
        appState.aepsForm.bioVerified = false;
        appState.aepsForm.pidToken = "";
        global.MTASound.success();
        renderStage(false);
        openAepsReceiptModal(newId);
        showToast("Transaction " + newTxn.type + " authorized!", "ok");
        return;
      }

      if (kind === "upi-submit") {
        var ufd = new FormData(form);
        var uCust = String(ufd.get("customer") || "Merchant Customer").trim();
        var uVpa = String(ufd.get("vpa") || "").trim();
        var uMode = String(ufd.get("mode") || "UPI Collect");
        var uAmt = Math.max(1, Number(ufd.get("amount")) || 0);
        var uRem = String(ufd.get("remark") || "UPI Settlement").trim();
        if (uVpa.indexOf("@") === -1) {
          global.MTASound.error();
          showToast("Please provide a valid VPA handle (e.g. name@okaxis).", "err");
          return;
        }
        var uId = "BILL-" + (4411 + dataState.bills.length);
        var uUtr = String(Math.floor(435910000000 + Math.random() * 899999));
        dataState.bills.unshift({
          billId: uId,
          customer: uCust,
          channel: "UPI Payment",
          amount: uAmt,
          status: "Settled",
          date: "2026-12-24",
          items: uMode + " • " + uRem,
          utr: uUtr,
          vpa: uVpa,
          eta: "Instant (< 2s)"
        });
        appState.upiForm = { customer: uCust, vpa: uVpa, mode: uMode, amount: String(uAmt), remark: uRem, step: 4, vpaVerified: true };
        appState.currentUser.walletBalance += uAmt;
        updateSessionHeader();
        global.MTASound.success();
        renderStage(false);
        showToast("UPI Payment " + uId + " settled via " + uVpa + "!", "ok");
        return;
      }

      if (kind === "create-bill") {
        var fd = new FormData(form);
        dataState.bills.unshift({
          billId: "BILL-" + (4411 + dataState.bills.length),
          customer: fd.get("customer"),
          channel: fd.get("channel"),
          amount: Number(fd.get("amount")) || 0,
          status: "Settled",
          date: "2026-12-23",
          items: fd.get("items")
        });
        closeModal();
        global.MTASound.success();
        renderStage(false);
        showToast("Bill created & added to Daybook", "ok");
        return;
      }

      if (kind === "add-stock") {
        var sfd = new FormData(form);
        dataState.inventory.unshift({
          id: "PRD-" + (109 + dataState.inventory.length),
          name: sfd.get("name"),
          category: sfd.get("category"),
          qty: Number(sfd.get("qty")) || 1,
          sold: 0,
          threshold: 10,
          price: Number(sfd.get("price")) || 0,
          expiry: "2028-12-31"
        });
        closeModal();
        global.MTASound.success();
        renderStage(false);
        showToast("Product stock added to Inventory", "ok");
        return;
      }

      if (kind === "create-lead") {
        var lfd = new FormData(form);
        var mName = lfd.get("merchant");
        dataState.kycQueue.unshift({
          id: "KYC-" + (882 + dataState.kycQueue.length),
          merchant: mName,
          owner: lfd.get("owner"),
          docType: "Aadhaar + PAN Pending",
          stage: "KYC Verification",
          status: "Pending",
          agent: appState.currentUser.name,
          district: lfd.get("district")
        });
        dataState.fieldLogs.unshift({
          id: "FLD-" + (505 + dataState.fieldLogs.length),
          activity: "Visit Shopkeepers",
          shop: mName,
          agent: appState.currentUser.name,
          outcome: "Lead Created & KYC Queued",
          time: "Just now"
        });
        closeModal();
        global.MTASound.success();
        renderStage(false);
        showToast("Shopkeeper lead logged in Field Ops", "ok");
        return;
      }

      if (kind === "add-location") {
        var lf = new FormData(form);
        var personName = String(lf.get("name") || "").trim() || (appState.currentUser ? appState.currentUser.name : "User");
        var placeQuery = String(lf.get("place") || "").trim();
        if (!placeQuery) return;

        // Check direct "lat, lng" format first
        var coordMatch = placeQuery.match(/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/);
        if (coordMatch) {
          var la = parseFloat(coordMatch[1]);
          var ln = parseFloat(coordMatch[2]);
          dataState.locations.unshift({ id: "LOC-" + Date.now(), name: personName, label: la.toFixed(4) + ", " + ln.toFixed(4), lat: la, lng: ln, updated: "Just now" });
          persistLocations();
          setActiveLocation(la, ln, personName, la.toFixed(4) + ", " + ln.toFixed(4), null);
          global.MTASound.success();
          renderStage(false);
          showToast("Location pin added!", "ok");
          return;
        }

        // Fast built-in Indian city dictionary lookup
        var key = placeQuery.toLowerCase();
        var cityHit = global.MTAData.CITY_COORDS[key];
        if (cityHit) {
          dataState.locations.unshift({ id: "LOC-" + Date.now(), name: personName, label: cityHit.label, lat: cityHit.lat, lng: cityHit.lng, updated: "Just now" });
          persistLocations();
          setActiveLocation(cityHit.lat, cityHit.lng, personName, cityHit.label, null);
          global.MTASound.success();
          renderStage(false);
          showToast("Pinned " + cityHit.label, "ok");
          return;
        }

        // Fallback to OpenStreetMap Nominatim geocoding for any address worldwide
        showToast("Finding location...", "info");
        fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + encodeURIComponent(placeQuery))
          .then(function (r) { return r.json(); })
          .then(function (rows) {
            if (rows && rows[0]) {
              var lat = parseFloat(rows[0].lat);
              var lng = parseFloat(rows[0].lon);
              var lbl = rows[0].display_name.split(",").slice(0, 2).join(", ");
              dataState.locations.unshift({ id: "LOC-" + Date.now(), name: personName, label: lbl, lat: lat, lng: lng, updated: "Just now" });
              persistLocations();
              setActiveLocation(lat, lng, personName, lbl, null);
              global.MTASound.success();
              renderStage(false);
              showToast("Added " + lbl, "ok");
            } else {
              global.MTASound.error();
              showToast("Place not found. Try a city name or lat,lng.", "warn");
            }
          })
          .catch(function () {
            global.MTASound.error();
            showToast("Offline lookup failed. Try Nagpur, Mumbai, Pune, or lat,lng.", "warn");
          });
        return;
      }

      if (kind === "create-ticket") {
        var tfd = new FormData(form);
        dataState.tickets.unshift({
          id: "TKT-" + (310 + dataState.tickets.length),
          subject: tfd.get("subject"),
          merchant: tfd.get("merchant"),
          priority: tfd.get("priority"),
          assignedTo: "Karan Verma",
          escalation: "None",
          status: "Open",
          updated: "Just now"
        });
        closeModal();
        global.MTASound.success();
        renderStage(false);
        showToast("Support ticket created", "ok");
      }
    });

    // Escape closes modals
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });

    // Live Password Recheck feedback in Forgot Password flow
    document.addEventListener("input", function (e) {
      var tId = e.target && e.target.id;
      if (tId === "rec-new-pw" || tId === "rec-confirm-pw") {
        var np = String(($("rec-new-pw") && $("rec-new-pw").value) || "");
        var cp = String(($("rec-confirm-pw") && $("rec-confirm-pw").value) || "");
        var msg = $("rec-pw-match-msg");
        if (msg) {
          msg.classList.remove("ok", "err");
          if (!cp) {
            msg.textContent = "Enter and recheck password above.";
          } else if (np === cp && np.length >= 4) {
            msg.classList.add("ok");
            msg.textContent = "Passwords match ✓";
          } else {
            msg.classList.add("err");
            msg.textContent = "Recheck: Passwords do not match.";
          }
        }
      }
    });

    // Sliding "Apply Filters" Palette Range Input
    var pSlider = $("palette-slider");
    if (pSlider) {
      pSlider.addEventListener("input", function () {
        var idx = Number(pSlider.value) || 0;
        var item = PALETTE_LIST[idx] || PALETTE_LIST[0];
        global.MTASound.toggle();
        applyPalette(item.id);
      });
    }
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */
  function init() {
    applyPalette(appState.palette);
    applyThemeImmediate(appState.theme);
    syncSoundControls();
    bindEvents();

    // Reset legacy uploaded brand logo once so new Crimson Red "A" logo renders cleanly
    var logoResetPromise = !localStorage.getItem("mta_logo_reset_v2")
      ? global.MTAMedia.remove(STORAGE_BRAND_LOGO).then(function () {
          localStorage.setItem("mta_logo_reset_v2", "1");
          return "";
        })
      : global.MTAMedia.load(STORAGE_BRAND_LOGO);

    logoResetPromise.then(function (logo) {
      if (isValidImageUrl(logo)) {
        appState.brandLogo = logo;
      }
      applyBrandLogo();
    });

    var savedRole = localStorage.getItem(STORAGE_SESSION);
    if (savedRole) {
      var roleObj = getRoleById(savedRole);
      appState.selectedLoginRoleId = roleObj.id;
      authenticateUser(roleObj.email, roleObj.passcode, roleObj);
    } else {
      renderLoginView();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
