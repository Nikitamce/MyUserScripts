(() => {
  "use strict";

  const DATA = window.CATALOG_DATA;
  if (!DATA) return;

  /* ========================================================================
     1. Dark / Light Theme Toggle (Modern Web Guidance compliant)
     ======================================================================== */
  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggleBtn = document.getElementById("theme-toggle");

  function getSystemScheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getStoredScheme() {
    try {
      const val = localStorage.getItem("color-scheme");
      return val === "dark" || val === "light" ? val : null;
    } catch {
      return null;
    }
  }

  function getRenderedScheme() {
    return getStoredScheme() ?? getSystemScheme();
  }

  function applyColorScheme(value) {
    metaColorScheme.content = value || "light dark";
  }

  themeToggleBtn?.addEventListener("click", () => {
    const target = getRenderedScheme() === "dark" ? "light" : "dark";
    const system = getSystemScheme();
    try {
      if (target === system) {
        localStorage.removeItem("color-scheme");
        applyColorScheme("light dark");
      } else {
        localStorage.setItem("color-scheme", target);
        applyColorScheme(target);
      }
    } catch {
      applyColorScheme(target);
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      applyColorScheme(e.newValue === "dark" || e.newValue === "light" ? e.newValue : "light dark");
    }
  });

  /* ========================================================================
     2. Helpers & SVG Icons
     ======================================================================== */
  const esc = (str) =>
    String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");

  const LINK_STYLE_META = {
    telegram: {
      color: "#2aabee",
      icon: `<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M20.665 3.717 2.935 10.554c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434Z"/></svg>`,
    },
    telegramComments: {
      color: "#38bdf8",
      icon: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    },
    playground: {
      color: "#f97316",
      icon: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="4"/><path d="M7 12h4M9 10v4M15.5 11h.01M17.5 13h.01"/></svg>`,
    },
    zog: {
      color: "#e11d48",
      wide: true,
      wideClass: "res-link--zog",
      tag: "Zone of Games",
      icon: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h7l-7 12h7"/><path d="M14 6h6v12h-6z"/><path d="M17 12h3"/></svg>`,
    },
    boosty: {
      color: "#ee5d25",
      wide: true,
      wideClass: "res-link--boosty",
      tag: "Boosty",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M9.05 2.5h4.3L10.3 13.05h2.95L8.6 21.5c-3.15-.25-5.05-2.6-4.2-6.1L9.05 2.5Zm6.05 6.45c2.75.45 4.45 2.9 3.7 6.25-.65 3.1-3.15 5.45-6.95 6.1l3.25-6.65h-2.55l2.55-5.7Z"/></svg>`,
    },
    steam: {
      color: "#66c0f4",
      icon: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="15" cy="9" r="3"/><circle cx="8.5" cy="15.5" r="2.5"/><path d="M12.9 11.1 10.3 13.7M3 13l4 1.5"/></svg>`,
    },
    gdrive: {
      color: "#22c55e",
      icon: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 3.5h7l6 10.5-3.5 6H6l-3.5-6 6-10.5Z"/><path d="M8.5 3.5 15 14H2.5M15.5 3.5 9 14l3.5 6"/></svg>`,
    },
    yadisk: {
      color: "#eab308",
      icon: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    },
  };

  const EXTERNAL_ARROW = `<svg class="res-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>`;

  let toastTimer = null;
  const toastEl = document.getElementById("toast");

  function safeReplaceHash(newHash) {
    try {
      const base = location.href.split("#")[0];
      history.replaceState(null, "", newHash ? `${base}${newHash}` : base);
    } catch {
      // Ignore SecurityError on restricted file:// origins
    }
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    try {
      if (typeof toastEl.showPopover === "function") {
        if (toastEl.matches(":popover-open")) toastEl.hidePopover();
        toastEl.showPopover();
      }
    } catch {
      // Fallback to fixed positioning when popover API is unavailable
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      try {
        if (typeof toastEl.hidePopover === "function" && toastEl.matches(":popover-open")) {
          toastEl.hidePopover();
        }
      } catch {}
      toastEl.hidden = true;
    }, 2600);
  }

  function flashButtonCopied(btn, originalHTML, copiedLabel = "✓ Скопировано") {
    if (!btn) return;
    btn.classList.add("is-copied");
    btn.textContent = copiedLabel;
    clearTimeout(btn._copyResetTimer);
    btn._copyResetTimer = setTimeout(() => {
      btn.classList.remove("is-copied");
      btn.innerHTML = originalHTML;
    }, 1800);
  }

  async function copyText(text, successMsg = "Скопировано в буфер обмена", triggerBtn = null) {
    const origHTML = triggerBtn ? triggerBtn.innerHTML : null;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("fallback");
      }
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      const mountParent = dialog?.open ? dialog : document.body;
      mountParent.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {}
      ta.remove();
    }
    if (triggerBtn && origHTML !== null) {
      flashButtonCopied(triggerBtn, origHTML);
    }
    showToast(successMsg);
  }

  /* ========================================================================
     3. Hero Metrics & Featured Spotlight Carousel (with WCAG Pause Control)
     ======================================================================== */
  function renderHeroMetrics() {
    const metricsEl = document.getElementById("hero-metrics");
    if (!metricsEl) return;

    const totalGames = DATA.items.length;
    const totalBuilds = DATA.items.reduce((acc, item) => acc + item.platforms.length, 0);
    const uniquePlatforms = new Set(DATA.items.flatMap((i) => i.platforms.map((p) => p.id))).size;

    const metrics = [
      { value: String(totalGames), label: "Игр, модов и программ" },
      { value: String(uniquePlatforms), label: "Платформ" },
      { value: String(totalBuilds), label: "Сборок по платформам" },
      { value: DATA.site.totalLinesEstimate, label: "Переведённых реплик" },
    ];

    metricsEl.innerHTML = metrics
      .map(
        (m) => `
        <div class="metric-item">
          <dd>${esc(m.value)}</dd>
          <dt>${esc(m.label)}</dt>
        </div>`
      )
      .join("");
  }

  const featuredItems = DATA.items.filter((i) => i.featured);
  let spotlightIndex = 0;
  let spotlightPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let spotlightTimer = null;

  const spotlightCardEl = document.getElementById("spotlight-card");
  const spotlightDotsEl = document.getElementById("spotlight-dots");
  const spotlightPauseBtn = document.getElementById("spotlight-pause");

  function renderSpotlight(idx) {
    if (!spotlightCardEl || !featuredItems.length) return;
    spotlightIndex = (idx + featuredItems.length) % featuredItems.length;
    const item = featuredItems[spotlightIndex];

    spotlightCardEl.style.setProperty("--spot-accent", item.accent);
    spotlightCardEl.innerHTML = `
      <img class="spotlight-bg" src="${esc(item.cover)}" alt="" loading="eager" style="object-position: ${esc(item.coverPosition || "50% 25%")}">
      <div class="spotlight-scrim" aria-hidden="true"></div>
      <div class="spotlight-body">
        <div class="spotlight-top-row">
          <span class="spotlight-badge">★ Флагман · ${esc(item.version)}</span>
          <span class="spotlight-badge">${esc(item.categoryLabel)}</span>
        </div>
        ${
          item.logo
            ? `<img class="spotlight-logo" src="${esc(item.logo)}" alt="${esc(item.title)}">`
            : `<h2 class="spotlight-title">${esc(item.title)}</h2>`
        }
        ${item.logo ? `<h2 class="sr-only">${esc(item.title)}</h2>` : ""}
        <p class="spotlight-desc">${esc(item.shortDesc)}</p>
        <div class="spotlight-footer">
          <div class="spotlight-platforms">
            ${item.platforms
              .map((p) => {
                const meta = DATA.platformsMeta[p.id];
                return `<span class="spot-pill">${esc(meta ? meta.short : p.id)}</span>`;
              })
              .join("")}
          </div>
          <button type="button" class="btn btn--primary" data-open-game="${esc(item.id)}">
            <span>Ссылки и установка</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    `;

    if (spotlightDotsEl) {
      spotlightDotsEl.innerHTML = featuredItems
        .map(
          (f, i) => `
          <button
            type="button"
            class="spot-dot ${i === spotlightIndex ? "is-active" : ""}"
            aria-label="Показать ${esc(f.title)}"
            aria-current="${i === spotlightIndex ? "true" : "false"}"
            data-spot-idx="${i}"
          ></button>`
        )
        .join("");
    }
  }

  function syncSpotlightPauseUI() {
    if (!spotlightPauseBtn) return;
    spotlightPauseBtn.dataset.paused = String(spotlightPaused);
    spotlightPauseBtn.setAttribute(
      "aria-label",
      spotlightPaused ? "Возобновить автопереключение витрины" : "Приостановить автопереключение витрины"
    );
    const label = spotlightPauseBtn.querySelector(".pause-label");
    if (label) label.textContent = spotlightPaused ? "Пуск" : "Пауза";
  }

  function resetSpotlightTimer() {
    clearInterval(spotlightTimer);
    if (!spotlightPaused && featuredItems.length > 1) {
      spotlightTimer = setInterval(() => {
        renderSpotlight(spotlightIndex + 1);
      }, 6500);
    }
  }

  spotlightDotsEl?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-spot-idx]");
    if (!btn) return;
    renderSpotlight(Number(btn.dataset.spotIdx));
    resetSpotlightTimer();
  });

  spotlightPauseBtn?.addEventListener("click", () => {
    spotlightPaused = !spotlightPaused;
    syncSpotlightPauseUI();
    resetSpotlightTimer();
  });

  spotlightCardEl?.addEventListener("mouseenter", () => clearInterval(spotlightTimer));
  spotlightCardEl?.addEventListener("mouseleave", () => resetSpotlightTimer());

  /* ========================================================================
     4. Filtering, Searching, Sorting & View Transitions
     ======================================================================== */
  const state = {
    query: "",
    category: "all",
    platforms: new Set(), // empty Set = all platforms
    sort: "featured",
  };

  const searchInput = document.getElementById("search-input");
  const searchClearBtn = document.getElementById("search-clear");
  const quickSearchBtn = document.getElementById("quick-search-btn");
  const categoryFiltersEl = document.getElementById("category-filters");
  const allPlatformsBtn = document.getElementById("all-platforms-btn");
  const allPlatformsCountEl = document.getElementById("all-platforms-count");
  const platformTriggerBtn = document.getElementById("platform-dropdown-trigger");
  const platformTriggerLabel = document.getElementById("platform-trigger-label");
  const platformSelectedCountEl = document.getElementById("platform-selected-count");
  const selectedPlatformsRow = document.getElementById("selected-platforms-row");
  const platformPopover = document.getElementById("platform-popover");
  const platformCheckboxList = document.getElementById("platform-checkbox-list");
  const platSelectAllBtn = document.getElementById("plat-select-all");
  const platClearAllBtn = document.getElementById("plat-clear-all");
  const sortSelect = document.getElementById("sort-select");
  const catalogGridEl = document.getElementById("catalog-grid");
  const resultsCounterEl = document.getElementById("results-counter");
  const emptyStateEl = document.getElementById("empty-state");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  function getAvailablePlatforms() {
    const counts = {};
    for (const item of DATA.items) {
      for (const p of item.platforms) {
        counts[p.id] = (counts[p.id] || 0) + 1;
      }
    }
    return Object.values(DATA.platformsMeta)
      .filter((pm) => counts[pm.id] > 0)
      .map((pm) => ({ ...pm, count: counts[pm.id] }));
  }

  function syncPlatformFilterUI() {
    const available = getAvailablePlatforms();
    const selSize = state.platforms.size;
    const isAll = selSize === 0;

    if (allPlatformsCountEl) allPlatformsCountEl.textContent = String(DATA.items.length);
    if (allPlatformsBtn) {
      allPlatformsBtn.classList.toggle("is-active", isAll);
      allPlatformsBtn.setAttribute("aria-pressed", String(isAll));
    }

    if (platformTriggerBtn) {
      platformTriggerBtn.classList.toggle("has-selection", !isAll);
    }
    if (platformTriggerLabel) {
      platformTriggerLabel.textContent = isAll ? "Выбрать платформы" : "Платформы";
    }
    if (platformSelectedCountEl) {
      platformSelectedCountEl.hidden = isAll;
      platformSelectedCountEl.textContent = String(selSize);
    }

    // Sync checkboxes inside popover
    if (platformCheckboxList) {
      for (const cb of platformCheckboxList.querySelectorAll(".plat-checkbox")) {
        cb.checked = state.platforms.has(cb.value);
      }
    }

    // Render removable chips to the right of the dropdown
    if (selectedPlatformsRow) {
      selectedPlatformsRow.innerHTML = available
        .filter((pm) => state.platforms.has(pm.id))
        .map(
          (pm) => `
          <span class="selected-plat-tag" style="--chip-color: ${esc(pm.color)}">
            <span class="chip-dot" aria-hidden="true"></span>
            <span>${esc(pm.short)}</span>
            <button
              type="button"
              class="selected-plat-remove"
              data-remove-platform="${esc(pm.id)}"
              aria-label="Убрать платформу ${esc(pm.label)}"
              title="Убрать ${esc(pm.label)}"
            >×</button>
          </span>`
        )
        .join("");
    }
  }

  function renderPlatformFilterControls() {
    const available = getAvailablePlatforms();
    if (platformCheckboxList) {
      platformCheckboxList.innerHTML = available
        .map(
          (pm) => `
          <label class="plat-option" style="--chip-color: ${esc(pm.color)}">
            <input
              type="checkbox"
              class="plat-checkbox"
              value="${esc(pm.id)}"
              ${state.platforms.has(pm.id) ? "checked" : ""}
            >
            <span class="plat-option-dot" aria-hidden="true"></span>
            <span class="plat-option-name">${esc(pm.label)}</span>
            <span class="plat-option-count">${pm.count}</span>
          </label>`
        )
        .join("");
    }
    syncPlatformFilterUI();
  }

  // Fallback positioning for browsers without CSS Anchor Positioning (e.g. Firefox)
  function positionPlatformPopoverFallback() {
    if (!platformPopover || !platformTriggerBtn) return;
    if (CSS.supports("position-area: block-end")) return;
    const rect = platformTriggerBtn.getBoundingClientRect();
    const popW = Math.min(330, window.innerWidth - 24);
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - popW - 12));
    const spaceBelow = window.innerHeight - rect.bottom - 16;
    const top = spaceBelow >= 220 ? rect.bottom + 8 : Math.max(12, rect.top - 360);
    platformPopover.style.margin = "0";
    platformPopover.style.inset = "auto";
    platformPopover.style.position = "fixed";
    platformPopover.style.left = `${left}px`;
    platformPopover.style.top = `${top}px`;
  }

  platformPopover?.addEventListener("toggle", (e) => {
    const isOpen = e.newState === "open";
    platformTriggerBtn?.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) positionPlatformPopoverFallback();
  });

  window.addEventListener("resize", () => {
    if (platformPopover?.matches?.(":popover-open")) {
      positionPlatformPopoverFallback();
    }
  });

  function getFilteredItems() {
    const q = state.query.trim().toLowerCase();

    const filtered = DATA.items.filter((item) => {
      if (state.category !== "all" && item.category !== state.category) return false;
      if (state.platforms.size > 0 && !item.platforms.some((p) => state.platforms.has(p.id))) {
        return false;
      }

      if (q) {
        const haystack = [
          item.title,
          item.subtitle,
          item.shortDesc,
          item.engine,
          item.categoryLabel,
          ...item.tags,
          ...item.platforms.map((p) => `${p.name} ${p.id} ${p.format} ${p.compatibility}`),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });

    const sorted = [...filtered];
    if (state.sort === "featured") {
      sorted.sort((a, b) => a.order - b.order);
    } else if (state.sort === "newest") {
      sorted.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.order - b.order);
    } else if (state.sort === "platforms") {
      sorted.sort((a, b) => b.platforms.length - a.platforms.length || a.order - b.order);
    } else if (state.sort === "alpha") {
      sorted.sort((a, b) => a.title.localeCompare(b.title, "ru"));
    }
    return sorted;
  }

  function getActiveSourceBadges(item) {
    const firstUrlByGroup = { tg: null, pg: null, zog: null, boosty: null, steam: null, cloud: null };
    for (const p of item.platforms) {
      for (const l of p.links) {
        if (!l.url) continue;
        if ((l.type === "telegram" || l.type === "telegramComments") && !firstUrlByGroup.tg) {
          firstUrlByGroup.tg = l.url;
        } else if (l.type === "playground" && !firstUrlByGroup.pg) {
          firstUrlByGroup.pg = l.url;
        } else if (l.type === "zog" && !firstUrlByGroup.zog) {
          firstUrlByGroup.zog = l.url;
        } else if (l.type === "boosty" && !firstUrlByGroup.boosty) {
          firstUrlByGroup.boosty = l.url;
        } else if (l.type === "steam" && !firstUrlByGroup.steam) {
          firstUrlByGroup.steam = l.url;
        } else if ((l.type === "gdrive" || l.type === "yadisk") && !firstUrlByGroup.cloud) {
          firstUrlByGroup.cloud = l.url;
        }
      }
    }
    const badges = [];
    if (firstUrlByGroup.tg) {
      badges.push(
        `<a class="source-dot source-dot--tg" href="${esc(firstUrlByGroup.tg)}" target="_blank" rel="noopener noreferrer" title="Открыть в Telegram">TG</a>`
      );
    }
    if (firstUrlByGroup.pg) {
      badges.push(
        `<a class="source-dot source-dot--pg" href="${esc(firstUrlByGroup.pg)}" target="_blank" rel="noopener noreferrer" title="Открыть на PlayGround.ru">PG</a>`
      );
    }
    if (firstUrlByGroup.zog) {
      badges.push(
        `<a class="source-dot source-dot--zog" href="${esc(firstUrlByGroup.zog)}" target="_blank" rel="noopener noreferrer" title="Открыть на Zone of Games">ZoG</a>`
      );
    }
    if (firstUrlByGroup.boosty) {
      badges.push(
        `<a class="source-dot source-dot--boosty" href="${esc(firstUrlByGroup.boosty)}" target="_blank" rel="noopener noreferrer" title="Открыть на Boosty">Boosty</a>`
      );
    }
    if (firstUrlByGroup.steam) {
      badges.push(
        `<a class="source-dot source-dot--steam" href="${esc(firstUrlByGroup.steam)}" target="_blank" rel="noopener noreferrer" title="Открыть руководство Steam">ST</a>`
      );
    }
    if (firstUrlByGroup.cloud) {
      badges.push(
        `<a class="source-dot source-dot--cloud" href="${esc(firstUrlByGroup.cloud)}" target="_blank" rel="noopener noreferrer" title="Открыть облачное зеркало">☁</a>`
      );
    }
    return badges.join("");
  }

  function renderCatalogDOM() {
    const list = getFilteredItems();
    if (resultsCounterEl) {
      resultsCounterEl.textContent = `Показано ${list.length} из ${DATA.items.length}`;
    }

    if (emptyStateEl) {
      emptyStateEl.hidden = list.length > 0;
    }

    if (!catalogGridEl) return;

    catalogGridEl.innerHTML = list
      .map((item) => {
        const platButtons = item.platforms
          .map((p) => {
            const pm = DATA.platformsMeta[p.id];
            return `
              <button
                type="button"
                class="card-plat-btn"
                style="--plat-color: ${esc(pm ? pm.color : item.accent)}"
                data-open-game="${esc(item.id)}"
                data-open-platform="${esc(p.id)}"
                title="Открыть ссылки и установку для ${esc(p.name)}"
              >
                <span class="card-plat-dot" aria-hidden="true"></span>
                <span>${esc(pm ? pm.short : p.id)}</span>
              </button>`;
          })
          .join("");

        const hasBurn = Boolean(item.ruCover && item.ruLogo && item.logo);
        const mediaInner = hasBurn
          ? `
              <!-- RU layer underneath (revealed as EN layer burns away) -->
              <img class="card-cover card-cover--ru" src="${esc(item.ruCover)}" alt="Русифицированный постер ${esc(item.title)}" style="object-position: ${esc(item.ruCoverPosition || item.coverPosition || "50% 30%")}" loading="lazy">
              <div class="card-media-scrim" aria-hidden="true"></div>
              <div class="card-logo-wrap card-logo-wrap--ru">
                <img class="card-game-logo card-game-logo--ru" src="${esc(item.ruLogo)}" alt="" loading="lazy">
              </div>

              <!-- EN layer on top (ignites from bottom-left after 3s hover) -->
              <div class="burn-en-layer">
                <img class="card-cover card-cover--en" src="${esc(item.cardCover || item.cover)}" alt="Обложка ${esc(item.title)}" loading="eager">
                <div class="card-media-scrim" aria-hidden="true"></div>
                <div class="card-logo-wrap card-logo-wrap--en">
                  <img class="card-game-logo card-game-logo--en" src="${esc(item.logo)}" alt="" loading="eager">
                </div>
              </div>

              <div class="card-badges-top">
                <span class="badge badge--category">${esc(item.categoryLabel)}</span>
                <span class="badge ${item.status === "beta" ? "badge--beta" : "badge--version"}">${esc(item.version)}</span>
              </div>`
          : `
              <img class="card-cover" src="${esc(item.cardCover || item.cover)}" alt="Обложка ${esc(item.title)}" loading="lazy">
              <div class="card-media-scrim" aria-hidden="true"></div>
              <div class="card-badges-top">
                <span class="badge badge--category">${esc(item.categoryLabel)}</span>
                <span class="badge ${item.status === "beta" ? "badge--beta" : "badge--version"}">${esc(item.version)}</span>
              </div>
              ${
                item.logo
                  ? `<div class="card-logo-wrap"><img class="card-game-logo" src="${esc(item.logo)}" alt="" loading="lazy"></div>`
                  : ""
              }`;

        return `
          <article
            class="game-card"
            data-game-id="${esc(item.id)}"
            data-burned="false"
            style="--card-accent: ${esc(item.accent)}; --cover-pos: ${esc(item.coverPosition || "50% 30%")}; view-transition-name: card-${esc(item.id)}"
          >
            <div class="card-media" data-open-game="${esc(item.id)}" data-has-burn="${hasBurn}">
              ${mediaInner}
            </div>

            <div class="card-body">
              <button type="button" class="card-title-btn" data-open-game="${esc(item.id)}">
                <h3 class="card-title">${esc(item.title)}</h3>
                <p class="card-subtitle">${esc(item.subtitle)}</p>
              </button>

              <p class="card-desc">${esc(item.shortDesc)}</p>

              <div class="card-platforms" aria-label="Доступные платформы">
                ${platButtons}
              </div>

              <div class="card-footer">
                <div class="card-sources" aria-label="Доступные площадки">
                  ${getActiveSourceBadges(item)}
                </div>
                <button type="button" class="card-open-btn" data-open-game="${esc(item.id)}">
                  <span>Открыть</span>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    window.initBurnRevealCards?.(catalogGridEl);
  }

  function updateCatalog(animate = true) {
    const canTransition =
      animate &&
      typeof document.startViewTransition === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (canTransition) {
      document.startViewTransition(() => renderCatalogDOM());
    } else {
      renderCatalogDOM();
    }
  }

  // Pointer spotlight tracking on cards
  catalogGridEl?.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".game-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });

  // Category filter
  categoryFiltersEl?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    for (const b of categoryFiltersEl.querySelectorAll("[data-category]")) {
      b.classList.toggle("is-active", b === btn);
    }
    updateCatalog(true);
  });

  // "Все платформы" reset button
  allPlatformsBtn?.addEventListener("click", () => {
    if (state.platforms.size === 0) return;
    state.platforms.clear();
    syncPlatformFilterUI();
    updateCatalog(true);
  });

  // Checkbox toggle inside platform popover (instant update so view-transition snapshots never cover the open popover)
  platformCheckboxList?.addEventListener("change", (e) => {
    const cb = e.target.closest(".plat-checkbox");
    if (!cb) return;
    if (cb.checked) state.platforms.add(cb.value);
    else state.platforms.delete(cb.value);
    syncPlatformFilterUI();
    updateCatalog(false);
  });

  // Select all / Clear all inside platform popover
  platSelectAllBtn?.addEventListener("click", () => {
    for (const pm of getAvailablePlatforms()) {
      state.platforms.add(pm.id);
    }
    syncPlatformFilterUI();
    updateCatalog(false);
  });

  platClearAllBtn?.addEventListener("click", () => {
    state.platforms.clear();
    syncPlatformFilterUI();
    updateCatalog(false);
  });

  // Remove individual selected platform chip
  selectedPlatformsRow?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-platform]");
    if (!btn) return;
    state.platforms.delete(btn.dataset.removePlatform);
    syncPlatformFilterUI();
    updateCatalog(true);
  });

  // Search input
  let searchDebounce = null;
  searchInput?.addEventListener("input", () => {
    state.query = searchInput.value;
    if (searchClearBtn) searchClearBtn.hidden = !state.query;
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => updateCatalog(false), 120);
  });

  searchClearBtn?.addEventListener("click", () => {
    searchInput.value = "";
    state.query = "";
    searchClearBtn.hidden = true;
    searchInput.focus();
    updateCatalog(true);
  });

  sortSelect?.addEventListener("change", () => {
    state.sort = sortSelect.value;
    updateCatalog(true);
  });

  resetFiltersBtn?.addEventListener("click", () => {
    state.query = "";
    state.category = "all";
    state.platforms.clear();
    state.sort = "featured";
    if (searchInput) searchInput.value = "";
    if (searchClearBtn) searchClearBtn.hidden = true;
    if (sortSelect) sortSelect.value = "featured";
    for (const b of categoryFiltersEl.querySelectorAll("[data-category]")) {
      b.classList.toggle("is-active", b.dataset.category === "all");
    }
    syncPlatformFilterUI();
    updateCatalog(true);
  });

  quickSearchBtn?.addEventListener("click", () => {
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => searchInput?.focus(), 250);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = document.activeElement?.tagName;
      if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT" && !dialog?.open) {
        e.preventDefault();
        searchInput?.focus();
      }
    }
  });

  /* ========================================================================
     5. Native <dialog> Modal with Platform Tabs & Top-Layer Exit Fallbacks
     ======================================================================== */
  const dialog = document.getElementById("game-dialog");
  const dialogContent = document.getElementById("dialog-content");
  let activeGameId = null;
  let activePlatformId = null;

  // Modern Web Guidance: reliable probe for discrete display transition support
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.("overlay", "auto")) && canTransitionDisplay();
  }

  async function closeGameDialog() {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 450)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }
    dialog.close();
  }

  if (dialog) {
    dialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      closeGameDialog();
    });

    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
      activeGameId = null;
      activePlatformId = null;
      if (location.hash.startsWith("#game/")) {
        safeReplaceHash("");
      }
    });

    // Fallback for browsers without native closedby="any"
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e)) closeGameDialog();
      });
    }
  }

  function renderPlatformPanelMarkup(item, platform, isSelected) {
    // Standard 2-col links (active first, placeholders after), then full-width showcase banners (ZoG & Boosty)
    const normalLinks = platform.links
      .filter((l) => !LINK_STYLE_META[l.type]?.wide)
      .sort((a, b) => Number(Boolean(b.url)) - Number(Boolean(a.url)));
    const wideLinks = platform.links
      .filter((l) => LINK_STYLE_META[l.type]?.wide)
      .sort((a, b) => Number(Boolean(b.url)) - Number(Boolean(a.url)));
    const sortedLinks = [...normalLinks, ...wideLinks];

    const linksHTML = sortedLinks
      .map((link) => {
        const styleMeta = LINK_STYLE_META[link.type] || { color: item.accent, icon: "" };
        const wideClasses = styleMeta.wide ? `res-link--wide ${styleMeta.wideClass || ""}` : "";
        const tagBadge =
          styleMeta.wide && link.url
            ? `<span class="res-wide-tag">${esc(link.badge || styleMeta.tag || "")}</span>`
            : "";

        if (link.url) {
          return `
            <a
              class="res-link ${wideClasses}"
              href="${esc(link.url)}"
              target="_blank"
              rel="noopener noreferrer"
              style="--res-color: ${esc(styleMeta.color)}"
            >
              <span class="res-icon">${styleMeta.icon}</span>
              <span class="res-info">
                <span class="res-label">${esc(link.label)}</span>
                <span class="res-note">${esc(link.note)}</span>
              </span>
              ${tagBadge}
              ${EXTERNAL_ARROW}
            </a>`;
        }
        return `
          <button
            type="button"
            class="res-link res-link--placeholder ${styleMeta.wide ? "res-link--wide" : ""}"
            style="--res-color: ${esc(styleMeta.color)}"
            data-placeholder-label="${esc(link.label)}"
            title="Заглушка — добавьте URL в data/translations.js"
          >
            <span class="res-icon">${styleMeta.icon}</span>
            <span class="res-info">
              <span class="res-label">${esc(link.label)}</span>
              <span class="res-note">${esc(link.note || "Ссылка будет добавлена позже")}</span>
            </span>
            <span class="res-badge-soon">${esc(link.badge || "Скоро")}</span>
          </button>`;
      })
      .join("");

    const stepsHTML = platform.installSteps
      .map(
        (step) => `
        <li class="install-step">
          <div>
            <h4>${esc(step.title)}</h4>
            <p>${esc(step.text)}</p>
            ${
              step.code
                ? `<div class="copy-code-row">
                     <code>${esc(step.code)}</code>
                     <button type="button" class="copy-btn" data-copy-text="${esc(step.code)}">Копировать</button>
                   </div>`
                : ""
            }
          </div>
        </li>`
      )
      .join("");

    const panelId = `panel-${item.id}-${platform.id}`;
    const tabId = `tab-${item.id}-${platform.id}`;

    return `
      <div
        class="platform-panel"
        role="tabpanel"
        id="${esc(panelId)}"
        aria-labelledby="${esc(tabId)}"
        data-panel-platform="${esc(platform.id)}"
        ${isSelected ? 'tabindex="0"' : 'hidden="until-found"'}
      >
        <div class="platform-panel-inner">
          <div class="platform-meta-grid">
            <div class="pmeta-cell">
              <span class="pmeta-label">Версия</span>
              <span class="pmeta-val">${esc(platform.version)}</span>
            </div>
            <div class="pmeta-cell">
              <span class="pmeta-label">Размер</span>
              <span class="pmeta-val">${esc(platform.size)}</span>
            </div>
            <div class="pmeta-cell">
              <span class="pmeta-label">Формат</span>
              <span class="pmeta-val">${esc(platform.format)}</span>
            </div>
          </div>

          <p class="platform-compat"><strong>Совместимость:</strong> ${esc(platform.compatibility)}</p>
          <p style="margin:0;color:var(--text-muted);font-size:0.9rem;">${esc(platform.summary)}</p>

          <div>
            <h3 class="links-section-title">Ссылки для этой платформы</h3>
            <div class="links-grid">${linksHTML}</div>
          </div>

          <div>
            <h3 class="links-section-title">Инструкция по установке</h3>
            <ol class="install-steps">${stepsHTML}</ol>
          </div>

          ${platform.notes ? `<p class="platform-note"><strong>Примечание:</strong> ${esc(platform.notes)}</p>` : ""}
        </div>
      </div>`;
  }

  function selectModalPlatform(platformId) {
    if (!dialogContent || !activeGameId) return;
    activePlatformId = platformId;

    const tabs = [...dialogContent.querySelectorAll('[role="tab"]')];
    const panels = [...dialogContent.querySelectorAll('[role="tabpanel"]')];

    for (const tab of tabs) {
      const selected = tab.dataset.tabPlatform === platformId;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected) tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    }

    for (const panel of panels) {
      const selected = panel.dataset.panelPlatform === platformId;
      if (selected) {
        panel.removeAttribute("hidden");
        panel.tabIndex = 0;
      } else {
        panel.setAttribute("hidden", "until-found");
        panel.removeAttribute("tabindex");
      }
    }

    safeReplaceHash(`#game/${activeGameId}/${platformId}`);
  }

  function openGameDialog(gameId, preferredPlatformId = null, preferRuVisuals = false) {
    const item = DATA.items.find((i) => i.id === gameId);
    if (!item || !dialog || !dialogContent) return;

    const useRu = Boolean(preferRuVisuals && item.ruCover);
    const heroImgSrc = useRu ? item.ruCover : item.cover;
    const heroPos = useRu ? (item.ruCoverPosition || item.coverPosition || "50% 25%") : (item.coverPosition || "50% 25%");
    const heroLogoSrc = useRu && item.ruLogo ? item.ruLogo : item.logo;

    const matchingSelected =
      state.platforms.size > 0
        ? item.platforms.find((p) => state.platforms.has(p.id))
        : null;

    const initialPlat =
      preferredPlatformId && item.platforms.some((p) => p.id === preferredPlatformId)
        ? preferredPlatformId
        : matchingSelected
        ? matchingSelected.id
        : item.platforms[0].id;

    activeGameId = item.id;
    activePlatformId = initialPlat;

    const tabsHTML = item.platforms
      .map((p) => {
        const pm = DATA.platformsMeta[p.id];
        const selected = p.id === initialPlat;
        return `
          <button
            type="button"
            role="tab"
            class="platform-tab"
            id="tab-${esc(item.id)}-${esc(p.id)}"
            data-tab-platform="${esc(p.id)}"
            aria-selected="${selected}"
            tabindex="${selected ? "0" : "-1"}"
            style="--tab-accent: ${esc(pm ? pm.color : item.accent)}"
          >
            <span class="card-plat-dot" style="--plat-color: ${esc(pm ? pm.color : item.accent)}" aria-hidden="true"></span>
            <span>${esc(p.name)}</span>
          </button>`;
      })
      .join("");

    const panelsHTML = item.platforms
      .map((p) => renderPlatformPanelMarkup(item, p, p.id === initialPlat))
      .join("");

    dialogContent.innerHTML = `
      <div class="dialog-hero" style="--cover-pos: ${esc(heroPos)}">
        <img class="dialog-hero-img" src="${esc(heroImgSrc)}" alt="">
        <div class="dialog-hero-scrim" aria-hidden="true"></div>

        <div class="dialog-top-bar">
          <span class="badge badge--category">${esc(item.categoryLabel)} · ${esc(item.statusLabel)}</span>
          <div class="dialog-top-actions">
            <button type="button" class="dialog-action-btn" id="dialog-share-btn" title="Скопировать прямую ссылку">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>
              <span>Ссылка</span>
            </button>
            <button type="button" class="dialog-action-btn" id="dialog-close-btn" aria-label="Закрыть окно" autofocus>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </div>

        ${heroLogoSrc ? `<img class="dialog-logo" src="${esc(heroLogoSrc)}" alt="">` : ""}
        <h1 class="dialog-title" id="dialog-title">${esc(item.title)}</h1>
        <p class="dialog-subtitle">${esc(item.subtitle)}</p>
      </div>

      <div class="dialog-content">
        <div class="dialog-stats">
          ${item.stats
            .map(
              (s) => `
              <div class="stat-box">
                <span class="stat-box-label">${esc(s.label)}</span>
                <span class="stat-box-value">${esc(s.value)}</span>
              </div>`
            )
            .join("")}
        </div>

        <div class="dialog-overview">
          <p>${esc(item.fullDesc)}</p>
          <ul class="highlights-list">
            ${item.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
          </ul>
        </div>

        <section class="platform-tabs-block" aria-label="Выбор платформы и установка">
          <h2 class="platform-tabs-heading">Платформы, ссылки и установка</h2>
          <div class="platform-tablist" role="tablist" aria-label="Доступные платформы">
            ${tabsHTML}
          </div>
          <div class="platform-panels">
            ${panelsHTML}
          </div>
        </section>
      </div>
    `;

    // Sync find-in-page beforematch on hidden="until-found" panels
    for (const panel of dialogContent.querySelectorAll('[role="tabpanel"]')) {
      panel.addEventListener("beforematch", () => {
        selectModalPlatform(panel.dataset.panelPlatform);
      });
    }

    dialogContent.scrollTop = 0;
    safeReplaceHash(`#game/${item.id}/${initialPlat}`);
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  // Event delegation inside modal
  dialogContent?.addEventListener("click", (e) => {
    if (e.target.closest("#dialog-close-btn")) {
      closeGameDialog();
      return;
    }

    const shareBtn = e.target.closest("#dialog-share-btn");
    if (shareBtn) {
      const base = location.href.split("#")[0];
      const shareUrl = `${base}#game/${activeGameId}/${activePlatformId}`;
      copyText(shareUrl, "Прямая ссылка на русификатор скопирована!", shareBtn);
      return;
    }

    const tab = e.target.closest('[role="tab"]');
    if (tab) {
      selectModalPlatform(tab.dataset.tabPlatform);
      return;
    }

    const copyBtn = e.target.closest("[data-copy-text]");
    if (copyBtn) {
      copyText(copyBtn.dataset.copyText, "Путь / имя файла скопировано!", copyBtn);
      return;
    }

    const placeholderBtn = e.target.closest("[data-placeholder-label]");
    if (placeholderBtn) {
      showToast(`«${placeholderBtn.dataset.placeholderLabel}» — заглушка, ссылку можно вписать в data/translations.js`);
    }
  });

  // Keyboard arrow navigation for accessible platform tablist
  dialogContent?.addEventListener("keydown", (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (!tab) return;
    const tabs = [...dialogContent.querySelectorAll('[role="tab"]')];
    const idx = tabs.indexOf(tab);
    if (idx < 0) return;

    let nextIdx = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      tabs[nextIdx].focus();
      selectModalPlatform(tabs[nextIdx].dataset.tabPlatform);
    }
  });

  // Global delegation for opening any game card / platform chip / spotlight CTA
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-game]");
    if (!trigger) return;
    e.preventDefault();
    const cardEl = trigger.closest(".game-card");
    const isBurned = cardEl?.dataset.burned === "true";
    openGameDialog(trigger.dataset.openGame, trigger.dataset.openPlatform || null, isBurned);
  });

  /* ========================================================================
     6. Fallbacks for Scroll-Driven Animations & Horizontal Scroll Fades
     ======================================================================== */
  function initScrollFallbacks() {
    const prefersMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

    if (
      prefersMotion &&
      !CSS.supports("(animation-timeline: view()) and (animation-range: entry)")
    ) {
      const revealEls = document.querySelectorAll(".reveal-on-scroll");
      revealEls.forEach((el) => el.classList.add("reveal-fallback"));
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* ========================================================================
     7. Deep Link Support (#game/<id>/<platform>)
     ======================================================================== */
  function openFromHash() {
    const match = location.hash.match(/^#game\/([^/]+)(?:\/([^/]+))?$/);
    if (match) {
      openGameDialog(decodeURIComponent(match[1]), match[2] ? decodeURIComponent(match[2]) : null);
    }
  }

  window.addEventListener("hashchange", openFromHash);

  /* ========================================================================
     Init
     ======================================================================== */
  renderHeroMetrics();
  renderPlatformFilterControls();
  renderSpotlight(0);
  syncSpotlightPauseUI();
  resetSpotlightTimer();
  renderCatalogDOM();
  initScrollFallbacks();
  openFromHash();
})();
