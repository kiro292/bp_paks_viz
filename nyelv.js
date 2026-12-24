// ver3
// ============================================================================
// FÁJLNÉV: nyelv.js
// ver3 (2026.12.24.): saját látogatás kihagyása (?sajat=1 / ?sajat=0),
//   részletes leírás a számláló blokk fölött.
// ver2 (2026.12.24.): Cloudflare látogatószámláló a fájl végén
//   (mind a négy lap ezt a fájlt tölti be, ezért elég egy helyen).
//
// MIT CSINÁL: a weboldal mind a négy lapjának feliratait három nyelven
// (magyar, angol, német) tárolja, és kirakja a HU / EN / DE gombokat.
//
// HOGYAN MŰKÖDIK:
//   - a HTML-ben a data-i18n="kulcs" jelöli a lefordítandó feliratot;
//   - a gombbal választott nyelvet a böngésző megjegyzi;
//   - alapértelmezett nyelv a magyar.
//
// ÚJ FELIRAT: ugyanazzal a kulccsal mind a három listába be kell írni.
// ============================================================================
(function () {
  var SZOTAR = {
    hu: {
      cimAsztali: "Budapest, Paks vízállásai", cimMobil: "DUNA VÍZÁLLÁS",
      mobilNezet: "Mobil nézet", asztaliNezet: "Asztali nézet",
      duna: "DUNA", fkm: "fkm", vizmerce: "vízmérce", nincsAdat: "nincs adat",
      grafikon: "Grafikon", grafikonNyit: "Grafikon megnyitása",
      grafikonAsztali: "Grafikon asztali nézet",
      forras: "Forrás: Vízügyi honlap", forrasMobil: "Forrás: Vízügyi honlap - mobilbarát verzió",
      lapGraf: "Budapest Paks Grafikon", lapGrafMob: "Duna Grafikon Mobil",
      lapMobil: "Budapest Paks Mobil",
      vAsztali: "← Asztali kijelző", mobilGraf: "Mobil grafikon", mobilKijelzo: "Mobil kijelző",
      grafCim: "Budapest – Paks vízállás (teljes elérhető idősor)",
      teljesAdat: "TELJES ADATBÁZIS", asztali: "Asztali",
      idoszak: "Időszak", bontas: "Bontás", nezet: "Nézet (csak min-max bontásnál)",
      maxErtek: "Maximum értékek", minErtek: "Minimum értékek",
      nagyitasVissza: "Nagyítás visszaállítása", betoltes: "Adatok betöltése...",
      vMobil: "← Vissza a mobil kijelzőre",
      tippAsztali: "Egérgörgővel nagyíthatsz / húzva eltolhatod a grafikont. Az adatok automatikusan frissülnek minden alkalommal, amikor újratöltöd ezt az oldalt.",
      tippMobil: "Csippents/húzz a grafikonon a nagyításhoz. Az adatok minden újratöltéskor frissülnek.",
      p_1d: "24 óra", p_7d: "7 nap", p_30d: "30 nap", p_1y: "1 év", p_all: "Teljes",
      b_nyers: "Óránkénti (nyers)", b_napi: "Napi min-max", b_heti: "Heti min-max",
      b_havi: "Havi min-max", b_eves: "Éves min-max",
      n_egy: "Egy grafikon", n_ketto: "Két panel (max / min külön)",
      pontok: "Betöltött pontok száma", pontokRovid: "Pontok száma", legfrissebb: "Legfrissebb",
      hiba: "Hiba történt az adatok betöltésekor", nemElerheto: "A bp_d_adat.txt nem érhető el"
    },
    en: {
      cimAsztali: "Water levels: Budapest, Paks", cimMobil: "DANUBE WATER LEVEL",
      mobilNezet: "Mobile view", asztaliNezet: "Desktop view",
      duna: "DANUBE", fkm: "river km", vizmerce: "gauge", nincsAdat: "no data",
      grafikon: "Chart", grafikonNyit: "Open chart", grafikonAsztali: "Chart, desktop view",
      forras: "Source: Hungarian water authority website",
      forrasMobil: "Source: Hungarian water authority website - mobile version",
      lapGraf: "Budapest Paks Chart", lapGrafMob: "Danube Chart Mobile",
      lapMobil: "Budapest Paks Mobile",
      vAsztali: "← Desktop display", mobilGraf: "Mobile chart", mobilKijelzo: "Mobile display",
      grafCim: "Budapest – Paks water level (full available series)",
      teljesAdat: "FULL DATABASE", asztali: "Desktop",
      idoszak: "Period", bontas: "Grouping", nezet: "View (min-max grouping only)",
      maxErtek: "Maximum values", minErtek: "Minimum values",
      nagyitasVissza: "Reset zoom", betoltes: "Loading data...",
      vMobil: "← Back to mobile display",
      tippAsztali: "Zoom with the mouse wheel / drag to move the chart. Data updates every time you reload this page.",
      tippMobil: "Pinch/drag on the chart to zoom. Data updates on every reload.",
      p_1d: "24 hours", p_7d: "7 days", p_30d: "30 days", p_1y: "1 year", p_all: "All",
      b_nyers: "Hourly (raw)", b_napi: "Daily min-max", b_heti: "Weekly min-max",
      b_havi: "Monthly min-max", b_eves: "Yearly min-max",
      n_egy: "One chart", n_ketto: "Two panels (max / min)",
      pontok: "Points loaded", pontokRovid: "Points", legfrissebb: "Latest",
      hiba: "Error while loading data", nemElerheto: "bp_d_adat.txt is not available"
    },
    de: {
      cimAsztali: "Wasserstände: Budapest, Paks", cimMobil: "DONAU-WASSERSTAND",
      mobilNezet: "Mobile Ansicht", asztaliNezet: "Desktop-Ansicht",
      duna: "DONAU", fkm: "Strom-km", vizmerce: "Pegel", nincsAdat: "keine Daten",
      grafikon: "Diagramm", grafikonNyit: "Diagramm öffnen", grafikonAsztali: "Diagramm, Desktop-Ansicht",
      forras: "Quelle: Website der ungarischen Wasserbehörde",
      forrasMobil: "Quelle: Website der ungarischen Wasserbehörde - mobile Version",
      lapGraf: "Budapest Paks Diagramm", lapGrafMob: "Donau Diagramm Mobil",
      lapMobil: "Budapest Paks Mobil",
      vAsztali: "← Desktop-Anzeige", mobilGraf: "Mobiles Diagramm", mobilKijelzo: "Mobile Anzeige",
      grafCim: "Wasserstand Budapest – Paks (gesamte Zeitreihe)",
      teljesAdat: "GESAMTE DATEN", asztali: "Desktop",
      idoszak: "Zeitraum", bontas: "Gruppierung", nezet: "Ansicht (nur bei Min-Max)",
      maxErtek: "Höchstwerte", minErtek: "Tiefstwerte",
      nagyitasVissza: "Zoom zurücksetzen", betoltes: "Daten werden geladen...",
      vMobil: "← Zurück zur mobilen Anzeige",
      tippAsztali: "Mit dem Mausrad zoomen / durch Ziehen verschieben. Die Daten werden bei jedem Neuladen aktualisiert.",
      tippMobil: "Zum Zoomen auf dem Diagramm mit zwei Fingern ziehen. Die Daten werden bei jedem Neuladen aktualisiert.",
      p_1d: "24 Stunden", p_7d: "7 Tage", p_30d: "30 Tage", p_1y: "1 Jahr", p_all: "Alles",
      b_nyers: "Stündlich (roh)", b_napi: "Täglich Min-Max", b_heti: "Wöchentlich Min-Max",
      b_havi: "Monatlich Min-Max", b_eves: "Jährlich Min-Max",
      n_egy: "Ein Diagramm", n_ketto: "Zwei Felder (Max / Min)",
      pontok: "Geladene Punkte", pontokRovid: "Punkte", legfrissebb: "Neuester Wert",
      hiba: "Fehler beim Laden der Daten", nemElerheto: "bp_d_adat.txt ist nicht erreichbar"
    }
  };

  var nyelv = "hu";
  try {
    var mentett = localStorage.getItem("nyelv");
    if (SZOTAR[mentett]) nyelv = mentett;
  } catch (e) { /* ha a böngésző nem enged tárolni, marad a magyar */ }

  window.t = function (kulcs) { return SZOTAR[nyelv][kulcs] || SZOTAR.hu[kulcs] || kulcs; };

  function alkalmaz() {
    document.documentElement.lang = nyelv;
    document.querySelectorAll("[data-i18n]").forEach(function (elem) {
      elem.textContent = window.t(elem.getAttribute("data-i18n"));
    });
    document.querySelectorAll(".nyelvvalto button").forEach(function (g) {
      var aktiv = g.dataset.nyelv === nyelv;
      g.style.background = aktiv ? "#111" : "#fff";
      g.style.color = aktiv ? "#fff" : "#111";
    });
    document.dispatchEvent(new Event("nyelvvaltas"));
  }

  function gombok() {
    document.querySelectorAll(".nyelvvalto").forEach(function (doboz) {
      doboz.style.cssText = "display:flex;justify-content:center;gap:8px;padding:10px 0;";
      ["hu", "en", "de"].forEach(function (kod) {
        var g = document.createElement("button");
        g.type = "button";
        g.textContent = kod.toUpperCase();
        g.dataset.nyelv = kod;
        g.style.cssText = "min-width:56px;padding:8px 12px;font-size:15px;font-weight:700;border:2px solid #111;border-radius:20px;cursor:pointer;";
        g.onclick = function () {
          nyelv = kod;
          try { localStorage.setItem("nyelv", kod); } catch (e) {}
          alkalmaz();
        };
        doboz.appendChild(g);
      });
    });
    alkalmaz();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", gombok);
  else gombok();
})();

// ============================================================================
// CLOUDFLARE LÁTOGATÓSZÁMLÁLÓ (Web Analytics)
//
// MIT CSINÁL: a lap megnyitásakor betölti a Cloudflare számlálóját.
// A lapon semmi látható nem jelenik meg.
//
// CSERE: ha a Cloudflare új kódrészletet ad, csak a TOKEN sorban kell az
// idézőjelek közti 32 karaktert átírni (pontosan, kisbetű/nagybetű számít).
// KIKAPCSOLÁS: ez a teljes blokk törölhető, a fordítás tőle független.
//
// SAJÁT LÁTOGATÁS KIHAGYÁSA (ver3):
//   - BEKAPCSOLÁS (ne számoljon engem): a cím végére ?sajat=1
//       https://bp-paks-viz-292.kiro1111111.workers.dev/?sajat=1
//   - KIKAPCSOLÁS (számoljon újra):     a cím végére ?sajat=0
//   - a "sajat" szót kisbetűvel kell írni, ékezet nélkül;
//   - elég egyszer: a böngésző megjegyzi (localStorage, kulcs: "sajat"),
//     és utána mind a négy lapon érvényes, végződés nélkül is;
//   - minden eszközön és böngészőben (PC, iPhone) külön kell beállítani;
//   - a böngészési adatok törlése után, illetve privát ablakban újra számol;
//   - nem IP-cím alapján működik, ezért VPN mellett is jó.
// ============================================================================
(function () {
  var TOKEN = "39148a66aabc4ab29313c9b77f75f9d1";

  // 1. lépés: van-e a cím végén ?sajat=1 vagy ?sajat=0
  //    (ha nincs, a "kapcsolo" értéke null)
  var kapcsolo = new URLSearchParams(window.location.search).get("sajat");

  // 2. lépés: a beállítás elmentése, majd visszaolvasása.
  //    A try/catch azért kell, mert ha a böngésző tiltja a tárolást,
  //    a localStorage hibát dob; ilyenkor a lap ettől még működjön.
  var sajatGep = false;
  try {
    if (kapcsolo === "1") localStorage.setItem("sajat", "1");
    if (kapcsolo === "0") localStorage.removeItem("sajat");
    sajatGep = localStorage.getItem("sajat") === "1";
  } catch (e) {}

  // 3. lépés: saját látogatásnál itt kilépünk, a számláló be sem töltődik.
  //    (A kapcsolo === "1" akkor is kihagy, ha a mentés nem sikerült.)
  if (sajatGep || kapcsolo === "1") return;

  // ugyanaz a típus és cím, mint a Cloudflare kódrészletében
  var szamlalo = document.createElement("script");
  szamlalo.type = "module";
  szamlalo.src = "https://static.cloudflareinsights.com/beacon.min.js";

  // az oldal azonosítója
  szamlalo.setAttribute("data-cf-beacon", JSON.stringify({ token: TOKEN }));

  // hozzáadás a laphoz: ettől töltődik be
  document.head.appendChild(szamlalo);
})();
