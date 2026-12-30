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

  // Veletlenszeru splash szoveg minden oldalbetolteskor.
  splashTexts: [
    "Made by Notch",
    "Long live Beta!",
    "Party like it's 2011!",
    "Powered by GAPI!",
    "Still mining!",
    "Back to the Golden Age!",
    "100% Obsidian!",
    "Punch more trees!",
    "No hunger bar!",
    "Herobrine was here!",
    "Beta never dies!",
    "Keep crafting!",
    "Facebook creeps me out!",
    "It's okay to be Steve!",
    "#HPD"
  ],

  server: {
    address: "144.76.92.78:25608",
    // HTTPS címmel az előnézet és az élő státusz is elérhető a GitHub Pages oldalon.
    mapUrl: "http://144.76.92.78:25627/",
    statusUrl: "https://raw.githubusercontent.com/Nosferatu8/obsidian-hub/server-status/server-status.json"
  },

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

  // DOWNLOADS dobozok (downloads.html)
  downloads: {
    projects: {
      heading: "§eProjects",
      announcement: "GAPI is officially out!",
      items: [
        { name: "GAPI 1.0", url: "https://github.com/Nosferatu8/GAPI-MC173/releases/download/gapi-1.0/GAPI.Launcher.exe", download: true }
      ]
    },
    mods: {
      heading: "§eMods",
      items: [
        { name: "Classic Capes", url: "https://www.curseforge.com/minecraft/mc-mods/classic-capes" },
        { name: "Expanded Experience", url: "https://www.curseforge.com/minecraft/mc-mods/expanded-experience" },
        { name: "Runecraft: Heritage of the Dragonkin", url: "https://www.curseforge.com/minecraft/mc-mods/runecraft-heritage-of-the-dragonkin" },
        { name: "Horrors of October", url: "https://www.curseforge.com/minecraft/mc-mods/horrors-of-october" },
        { name: "Legendary Tales RPG", url: "https://www.curseforge.com/minecraft/mc-mods/legendarytales" },
        { name: "Runecraft: The Barrows Brothers", url: "https://www.curseforge.com/minecraft/mc-mods/runecraft-the-barrows-brothers" },
        { name: "Runecraft: Metals of Gielinor", url: "https://www.curseforge.com/minecraft/mc-mods/runecraft-metals-of-gielinor" },
        { name: "Nether Armory", url: "https://www.curseforge.com/minecraft/mc-mods/nether-armory" },
        { name: "RuneCraft", url: "https://www.curseforge.com/minecraft/mc-mods/runecraft-mod" },
        { name: "Concrete Mixer", url: "https://www.curseforge.com/minecraft/mc-mods/concrete-mixer" },
        { name: "RuneCraft Reworked", url: "https://www.curseforge.com/minecraft/mc-mods/runecraft-renewed" },
        { name: "Hunter Toolkit Mod", url: "https://www.curseforge.com/minecraft/mc-mods/hunter-toolkit-mod" }
      ]
    }
  }
};
