(function () {
  "use strict";

  const cfg = window.OBSIDIAN_CONFIG;
  if (!cfg) return;

  // HTML biztonságos escape (pl. "&" a GAPI&Backported névben)
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Minecraft §0-§f és §r kódok átalakítása színes <span> elemekre
  function parseMcText(input, defaultCode) {
    const base = defaultCode || "f";
    const safe = escapeHtml(input);
    const parts = safe.split(/(§[0-9a-frA-FR])/g);
    let current = base;
    let out = "";

    for (let i = 0; i < parts.length; i++) {
      const token = parts[i];
      if (/^§[0-9a-frA-FR]$/.test(token)) {
        const code = token[1].toLowerCase();
        current = code === "r" ? base : code;
      } else if (token.length > 0) {
        out += '<span class="mc-' + current + '">' + token.replace(/\n/g, "<br>") + "</span>";
      }
    }
    return out;
  }

  // Fejléc + hó + grass_block_snow + dirt + híradós csík + bal oldali menü
  function renderChrome() {
    const pageId = document.body.getAttribute("data-page") || "home";
    const headerSlot = document.getElementById("site-header");
    if (headerSlot) {
      const splashes = Array.isArray(cfg.splashTexts) ? cfg.splashTexts : [];
      const splash = splashes.length ? splashes[Math.floor(Math.random() * splashes.length)] : "";
      const splashHtml = splash ? '<span class="hero-splash">' + escapeHtml(splash) + "</span>" : "";
      headerSlot.innerHTML =
        '<header class="hero">' +
          '<div class="hero-snow" aria-hidden="true"></div>' +
          '<a class="hero-logo-link" href="index.html" aria-label="' + escapeHtml(cfg.siteTitle) + '">' +
            '<img class="hero-logo" src="' + escapeHtml(cfg.logoImage) + '" alt="' + escapeHtml(cfg.siteTitle) + '">' +
            splashHtml +
          '</a>' +
        '</header>' +
        '<div class="layer-grass" aria-hidden="true"></div>' +
        '<div class="layer-dirt" aria-hidden="true"></div>';
    }

    const tickerSlot = document.getElementById("site-ticker");
    if (tickerSlot && cfg.ticker && cfg.ticker.enabled && Array.isArray(cfg.ticker.items) && cfg.ticker.items.length > 0) {
      const dirClass = cfg.ticker.direction === "rtl" ? "dir-rtl" : "dir-ltr";
      const speed = Number(cfg.ticker.speedSeconds) > 0 ? Number(cfg.ticker.speedSeconds) : 22;
      const sep = cfg.ticker.separator != null ? cfg.ticker.separator : "§8  •  ";

      let trackHtml = "";
      cfg.ticker.items.forEach(function (item, idx) {
        trackHtml += '<span class="ticker-item">' + parseMcText(item, "f") + "</span>";
        if (idx < cfg.ticker.items.length - 1 || cfg.ticker.items.length > 0) {
          trackHtml += '<span class="ticker-item" aria-hidden="true">' + parseMcText(sep, "8") + "</span>";
        }
      });

      tickerSlot.innerHTML =
        '<div class="ticker-wrap ' + dirClass + '" style="--ticker-speed: ' + speed + 's;">' +
          '<div class="ticker-track">' + trackHtml + "</div>" +
          '<div class="ticker-track" aria-hidden="true">' + trackHtml + "</div>" +
        "</div>";
    }

    const navSlot = document.getElementById("site-nav");
    if (navSlot && Array.isArray(cfg.nav)) {
      let buttonsHtml = "";
      cfg.nav.forEach(function (item) {
        const isActive = item.id === pageId ? " active" : "";
        buttonsHtml +=
          '<a class="mc-btn' + isActive + '" href="' + escapeHtml(item.href) + '">' +
            escapeHtml(item.label) +
          "</a>";
      });
      navSlot.innerHTML = '<nav class="nav-list" aria-label="Menu">' + buttonsHtml + "</nav>";
    }
  }

  // A launcher news.json formátuma és az oldalankénti hírek.
  function newsUrl(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const url = new URL(value, cfg.news.githubJsonUrl || document.baseURI);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch (error) {
      return "";
    }
  }

  function renderNewsList(container, entries) {
    const sorted = Array.isArray(entries) ? entries.filter(function (entry) {
      return entry && typeof entry === "object";
    }).sort(function (a, b) {
      return String(b.date || "").localeCompare(String(a.date || "")) ||
        (Number(b.id) - Number(a.id) || 0);
    }) : [];

    if (sorted.length === 0) {
      container.innerHTML = '<p class="news-status">' + parseMcText("§7Nincs még megjeleníthető hír.", "7") + "</p>";
      return;
    }

    const pageSize = 10;
    const pageCount = Math.ceil(sorted.length / pageSize);

    function showPage(page) {
      let html = '<div class="news-list">';
      sorted.slice(page * pageSize, (page + 1) * pageSize).forEach(function (entry) {
        html += '<article class="news-entry">';
        if (entry.date || entry.author) {
          const meta = [entry.date, entry.author].filter(Boolean).join("  |  ");
          html += '<div class="news-meta">' + parseMcText(meta, "7") + "</div>";
        }
        if (entry.title) {
          html += '<h3 class="news-title">' + parseMcText(entry.title, "e") + "</h3>";
        }
        const content = entry.content ?? entry.description ?? entry.text;
        if (content) {
          html += '<p class="news-text">' + parseMcText(content, "f") + "</p>";
        }
        const image = newsUrl(entry.image);
        if (image) {
          html += '<img class="news-image" src="' + escapeHtml(image) +
            '" alt="' + escapeHtml(entry.title || "News") + '" loading="lazy">';
        }
        const link = newsUrl(entry.link);
        if (link) {
          html += '<a class="news-link mc-e" href="' + escapeHtml(link) +
            '" target="_blank" rel="noopener noreferrer">Read more</a>';
        }
        html += "</article>";
      });
      html += "</div>";

      if (pageCount > 1) {
        const first = Math.max(0, Math.min(page - 2, pageCount - 5));
        const last = Math.min(pageCount, first + 5);
        html += '<nav class="news-pagination" aria-label="News pages">';
        if (page > 0) {
          html += '<button type="button" class="mc-e" data-news-page="' + (page - 1) +
            '" aria-label="Previous page">&lt;</button>';
        }
        for (let index = first; index < last; index++) {
          const current = index === page;
          html += '<button type="button" class="mc-e" data-news-page="' + index +
            '"' + (current ? ' aria-current="page"' : "") + '>' + index + '</button>';
        }
        if (page < pageCount - 1) {
          html += '<button type="button" class="mc-e" data-news-page="' + (page + 1) +
            '" aria-label="Next page">&gt;</button>';
        }
        html += "</nav>";
      }

      container.innerHTML = html;
      container.querySelectorAll("[data-news-page]").forEach(function (button) {
        button.addEventListener("click", function () {
          showPage(Number(button.dataset.newsPage));
          const heading = document.getElementById("news-heading");
          if (heading) heading.scrollIntoView({ block: "start" });
        });
      });
    }

    showPage(0);
  }

  function initNews() {
    const heading = document.getElementById("news-heading");
    if (heading && cfg.news && cfg.news.heading) {
      heading.innerHTML = parseMcText(cfg.news.heading, "e");
    }

    const body = document.getElementById("news-body");
    if (!body || !cfg.news) return;

    const remoteUrl = (cfg.news.githubJsonUrl || "").trim();
    const fallback = Array.isArray(cfg.news.fallback) ? cfg.news.fallback : [];

    if (!remoteUrl) {
      renderNewsList(body, fallback);
      return;
    }

    body.innerHTML = '<p class="news-status">' + parseMcText("§7Betöltés...", "7") + "</p>";
    const requestUrl = new URL(remoteUrl, document.baseURI);
    requestUrl.searchParams.set("_", Date.now());
    fetch(requestUrl.href, { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        const list = Array.isArray(data) ? data : data.news;
        if (!Array.isArray(list)) throw new Error("Invalid news feed");
        renderNewsList(body, list);
      })
      .catch(function () {
        body.innerHTML = '<p class="news-status mc-7">A hírek jelenleg nem érhetők el.</p>';
      });
  }

  function renderDownloadGroup(group, id) {
    const heading = document.getElementById(id + "-heading");
    const body = document.getElementById(id + "-body");
    if (!group || !body) return;

    if (heading) heading.innerHTML = parseMcText(group.heading, "e");
    const items = Array.isArray(group.items) ? group.items : [];
    let html = "";
    if (group.announcement) {
      html += '<p class="dl-announcement">' + escapeHtml(group.announcement) + '</p>';
    }
    if (items.length === 0) {
      body.innerHTML = html + '<p class="news-status mc-7">Nincs még feltöltött letöltés.</p>';
      return;
    }

    html += '<ul class="dl-list">';
    items.forEach(function (item) {
      const href = item.url || "#";
      const isExternal = /^https?:\/\//i.test(href);
      const attrs = isExternal && !item.download ? ' target="_blank" rel="noopener noreferrer"' : "";
      html += '<li class="dl-item">';
      html += '<a class="dl-link" href="' + escapeHtml(href) + '"' + attrs + '>';
      html += '<span class="dl-icon" aria-hidden="true"></span><span>' + escapeHtml(item.name) + '</span>';
      html += '</a>';
      if (item.note) {
        html += '<span class="dl-note">' + parseMcText(item.note, "7") + '</span>';
      }
      html += '</li>';
    });
    body.innerHTML = html + '</ul>';
  }

  function initDownloads() {
    if (!cfg.downloads) return;
    renderDownloadGroup(cfg.downloads.projects, "projects");
    renderDownloadGroup(cfg.downloads.mods, "mods");
  }

  function initServer() {
    const card = document.getElementById("server-card");
    const server = cfg.server;
    if (!card || !server || !server.address) return;

    card.hidden = false;
    const address = document.getElementById("server-address");
    const result = document.getElementById("copy-result");
    address.value = server.address;
    let reset;
    address.addEventListener("click", () => address.select());
    document.getElementById("copy-address").addEventListener("click", async function () {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(address.value);
        result.textContent = "IP copied!";
      } catch {
        address.focus();
        address.select();
        result.textContent = "Press Ctrl+C to copy";
      }
      reset = setTimeout(() => { result.textContent = ""; }, 3000);
    });

    const state = document.getElementById("server-state");
    const count = document.getElementById("server-count");
    const open = document.getElementById("show-map");
    if (!server.mapUrl) {
      open.hidden = true;
      state.textContent = "Unknown";
      return;
    }

    const mapUrl = new URL(server.mapUrl);
    open.href = mapUrl.href;
    const useSnapshot = location.protocol === "https:" && mapUrl.protocol === "http:";
    const statusUrl = useSnapshot ? server.statusUrl : new URL("api/status", mapUrl);
    if (!useSnapshot) {
      const preview = document.getElementById("map-preview");
      preview.src = mapUrl.href;
      preview.hidden = false;
    }

    async function refresh() {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 7000);
      try {
        const response = await fetch(statusUrl, {
          cache: "no-store", signal: controller.signal
        });
        if (!response.ok) throw new Error("Status unavailable");
        const { online, players, updated } = await response.json();
        if (useSnapshot) {
          const age = Date.now() / 1000 - updated;
          if (!Number.isFinite(age) || age < -120 || age > 1200) throw new Error("Stale status");
          count.title = "Last checked: " + new Date(updated * 1000).toLocaleString();
        }
        if (typeof online !== "boolean") throw new Error("Invalid status");
        state.className = online ? "mc-a" : "mc-c";
        state.textContent = online ? "Online" : "Offline";
        count.textContent = online && Number.isInteger(players?.online) && Number.isInteger(players.max)
          ? players.online + " / " + players.max : "— / —";
      } catch {
        count.removeAttribute("title");
        state.className = "mc-7";
        state.textContent = "Unknown";
        count.textContent = "— / —";
      } finally {
        clearTimeout(timeout);
        setTimeout(refresh, useSnapshot ? 90000 : 30000);
      }
    }
    refresh();
  }

  renderChrome();
  initServer();

  const pageId = document.body.getAttribute("data-page");
  if (pageId === "home") {
    initNews();
  } else if (pageId === "downloads") {
    initDownloads();
  }
})();
