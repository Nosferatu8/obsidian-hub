// ============================================================
// OBSIDIAN HUB - KONFIGURACIO (szerkesztheto sima Jegyzettombbel)
// ============================================================
// Minecraft szinkodok barmelyik szovegben hasznalhatok:
//   §0 fekete      §4 sotet piros   §8 sotet szurke  §c piros
//   §1 sotet kek   §5 sotet lila    §9 kek           §d rozsaszin
//   §2 sotet zold  §6 arany         §a zold          §e sarga
//   §3 sotet cian  §7 szurke        §b cian          §f feher
//   §r visszaallitas alapertelemezettre
// ============================================================

window.OBSIDIAN_CONFIG = {
  // Oldal cime (a bongeszofulon is ez jelenik meg)
  siteTitle: "Obsidian Hub",
  logoImage: "assets/txt_header.png",

  // Bal oldali menu gombok (buttons.png hasznalataval)
  // Uj oldalhoz egyszeruen masolj le egy sort!
  nav: [
    { id: "home",      label: "Home",      href: "index.html" },
    { id: "downloads", label: "Downloads", href: "downloads.html" }
  ],

  // Hirados csik a fold/dirt sor alatt
  ticker: {
    enabled: true,
    // "ltr" = balrol jobbra mozog | "rtl" = jobbrol balra mozog
    direction: "ltr",
    // Egy teljes kor ideje masodpercben (kisebb szam = gyorsabb)
    speedSeconds: 22,
    // Elvalaszto a szovegek kozott
    separator: "§8  •  ",
    // Ide johetnek a modokkal / fejlesztesekkel kapcsolatos sorok:
    items: [
      "§aGAPI&Backported mods for 1.7.3",
      "§cMods for 1.12.2/1.20.1"
    ]
  },

  // NEWS doboz (index.html)
  news: {
    heading: "§eNews",
    // Ha egy masik nyilvanos GitHub repobol akarod betolteni a news.json-t,
    // illeszd be a RAW linkjet ide, pl.:
    // githubJsonUrl: "https://raw.githubusercontent.com/felhasznalo/repo/main/news.json",
    githubJsonUrl: "https://raw.githubusercontent.com/Nosferatu8/GAPI-MC173/main/news.json"
    ,

    // Ez jelenik meg, ha githubJsonUrl ures, vagy ha helybol (file://) nyitod meg:
    fallback: [
      {
        date: "2026-12-21",
        title: "§eObsidian Hub",
        text: "§fA §aGAPI&Backported §fés a §c1.12.2/1.20.1 §fmodok oldala.\n§7Szerkesztes: config.js (vagy a GitHubos news.json)."
      }
    ]
  },

  // DOWNLOADS doboz (downloads.html)
  downloads: {
    heading: "§eDownloads",
    items: [
      { name: "GAPI+ v.1.6",              url: "#", note: "" },
      { name: "OldSchool Runecraft 1.0.5", url: "#", note: "" }
    ]
  }
};
