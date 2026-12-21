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
      headerSlot.innerHTML =
        '<header class="hero">' +
          '<div class="hero-snow" aria-hidden="true"></div>' +
          '<a class="hero-logo-link" href="index.html" aria-label="' + escapeHtml(cfg.siteTitle) + '">' +
            '<img class="hero-logo" src="' + escapeHtml(cfg.logoImage) + '" alt="' + escapeHtml(cfg.siteTitle) + '">' +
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

  // News bejegyzések kirajzolása
  function renderNewsList(container, entries) {
    if (!Array.isArray(entries) || entries.length === 0) {
      container.innerHTML = '<p class="news-status">' + parseMcText("§7Nincs még megjeleníthető hír.", "7") + "</p>";
      return;
    }

    let html = '<div class="news-list">';
    entries.forEach(function (entry) {
      html += '<article class="news-entry">';
      if (entry.date) {
        html += '<div class="news-meta">' + parseMcText(entry.date, "7") + "</div>";
      }
      if (entry.title) {
        html += '<h3 class="news-title">' + parseMcText(entry.title, "e") + "</h3>";
      }
      if (entry.text) {
        html += '<p class="news-text">' + parseMcText(entry.text, "f") + "</p>";
      }
      html += "</article>";
    });
    html += "</div>";
    container.innerHTML = html;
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
    fetch(remoteUrl, { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        const list = Array.isArray(data) ? data : (Array.isArray(data.news) ? data.news : []);
        renderNewsList(body, list);
      })
      .catch(function () {
        renderNewsList(body, fallback);
      });
  }

  function initDownloads() {
    const heading = document.getElementById("downloads-heading");
    if (heading && cfg.downloads && cfg.downloads.heading) {
      heading.innerHTML = parseMcText(cfg.downloads.heading, "e");
    }

    const body = document.getElementById("downloads-body");
    if (!body || !cfg.downloads) return;

    const items = Array.isArray(cfg.downloads.items) ? cfg.downloads.items : [];
    if (items.length === 0) {
      body.innerHTML = '<p class="news-status">' + parseMcText("§7Nincs még feltöltött letöltés.", "7") + "</p>";
      return;
    }

    let html = '<ul class="dl-list">';
    items.forEach(function (item) {
      const href = item.url || "#";
      const isExternal = /^https?:\/\//i.test(href);
      const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
      html += '<li class="dl-item">';
      html += '<a class="dl-link" href="' + escapeHtml(href) + '"' + attrs + '>';
      html += '<span>&gt;</span><span>' + parseMcText(item.name, "9") + '</span>';
      html += '</a>';
      if (item.note) {
        html += '<span class="dl-note">' + parseMcText(item.note, "7") + '</span>';
      }
      html += '</li>';
    });
    html += '</ul>';
    body.innerHTML = html;
  }

  renderChrome();

  const pageId = document.body.getAttribute("data-page");
  if (pageId === "home") {
    initNews();
  } else if (pageId === "downloads") {
    initDownloads();
  }
})();
