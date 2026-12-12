// search.js — header search over a static tool index.
// The source used a live autocomplete over the full content index; this
// static build ships the tool catalogue (titles + descriptions from
// src/lib/tools/registry.ts) and filters it in the browser. Arrow keys move,
// Enter opens, Escape closes. Links to /tools/<slug> (live tools), t.url when set
// (e.g. /generators, which lives outside /tools), or /tools
// for coming-soon entries, matching the source behaviour.
(function () {
  var TOOLS = [
    { slug: "system-requirements", title: "GTA-6-Systemanforderungen-Prüfer", desc: "Sofort-Urteil gegen Community-geschätzte Minimum-, Empfohlen- und Ultra-Tiers. GPU, CPU, RAM und Speicher." },
    { slug: "download-time", title: "GTA-6-Download-Zeit-Rechner", desc: "Schätze, wie lange die ~212-GB-Basis-Installation auf deiner Verbindung dauert, plus Pre-Launch-Update-Mathe." },
    { slug: "storage-planner", title: "GTA-6-Speicher-Planer", desc: "Budgetiere jedes Gigabyte: Basis-Installation, Pre-Launch-Update, saisonale DLC und sicheren Headroom für Updates." },
    { slug: "add-to-calendar", title: "GTA-6-Release-Date-Erinnerung", desc: "Füge Patch- und DLC-Erinnerungen für GTA 6 zu deinem Kalender in deiner Zeitzone hinzu." },
    { slug: "readiness-score", title: "GTA-6-Readiness-Score", desc: "Ein Score für deinen ganzen PC: Performance, VRAM, Speicher und Netzwerk." },
    { slug: "bottleneck-calculator", title: "GTA-6-Bottleneck-Rechner", desc: "Prüfe CPU- vs. GPU-Balance für GTA 6 bei 1080p, 1440p und 4K. Live-Bottleneck-Prozentsatz, FPS-Band und das kleinste Upgrade, das deinen PC neu ausbalanciert." },
    { slug: "vram-calculator", title: "GTA-6-VRAM-Anforderungs-Prüfer", desc: "Prüfe die Minimum-VRAM, die du für GTA 6 bei 1080p, 1440p und 4K brauchst. Urteil für 6-GB-, 8-GB-, 12-GB- und 16-GB-Karten." },
    { slug: "fps-calculator", title: "GTA-6-FPS-Rechner", desc: "Schätze die Frame-Rate für deine GPU bei 1080p, 1440p und 4K von Low bis Ultra." },
    { slug: "gpu-tier-list", title: "GTA-6-GPU-Tier-Liste", desc: "Beste Grafikkarten für GTA 6, nach Tier gerankt." },
    { slug: "interactive-map", title: "GTA-6-Interaktive-Karte", desc: "Leonida-Explorer und Größen-Vergleich für die GTA-6-Karte." },
    { slug: "pre-order-tracker", title: "GTA 6 kaufen: Editionen und Kanäle im Vergleich", desc: "Wo man GTA 6 kaufen kann, nach Kanal verglichen." },
    { slug: "edition-comparison", title: "GTA-6-Editions-Picker", desc: "Jede GTA-6-Edition verglichen: Boni, Preis und was jede freischaltet." },
    { slug: "internet-speed-check", title: "GTA-6-Internet-Speed-Berater", desc: "Prüfe, ob deine Verbindung schnell genug ist für GTA-6-Downloads und Online." },
    { slug: "price-by-country", title: "GTA-6-Preis nach Land", desc: "GTA-6-Preis nach Land in lokaler Währung." },
    { slug: "economy-calculator", title: "GTA-6-Geld- und Business-ROI-Rechner", desc: "Finde den schnellsten Weg, GTA$ zu verdienen, und welche Businesses sich zuerst amortisieren." },
    { slug: "gta-6-tracker", title: "GTA-6-Launch-Meilensteine", desc: "Launch-Meilensteine und abgeschlossene Preload-Fenster für GTA 6." },
    { slug: "settings-optimizer", title: "Grafik-Einstellungs-Optimierer", desc: "Stelle Grafik-Einstellungen ein für dein Ziel-FPS und deinen PC." },
    { slug: "hardware-comparison", title: "Hardware-Vergleich", desc: "Vergleiche zwei GPUs oder CPUs im direkten Vergleich für GTA 6." },
    { slug: "server-status", title: "GTA-6-Server-Status: Sind die Server down?", desc: "GTA 6 hat keine Server, die ausfallen könnten — es erschien am 19. Nov. 2026 als Singleplayer-Spiel ohne Online-Modus. Prüfe die drei Dienste, von denen es abhängt: Rockstar Authentication, PlayStation Network und Xbox network, von Hand geprüft am 6. Dez. 2026, mit Links zu den offiziellen Seiten." },
    { slug: "preload-tracker", title: "GTA-6-Preload-Verlauf und Update-Zeitplan", desc: "GTA-6-Preload-Verlauf und Update-Zeitplan: der Launch-Preload (10.–19. Nov. 2026), die Titel-Updates 1.002.000, 1.002.001 und der neueste Patch 01.003.000 (30. Nov., mit offiziellen Notizen). Kein DLC angekündigt. Zuletzt geprüft am 6. Dez. 2026." },
    { slug: "vehicle-comparison", title: "GTA-6-Fahrzeugvergleich | Werte, Registrierungskosten & Verkaufswert", desc: "Vergleiche GTA-6-Fahrzeuge direkt auf Basis der fünf Ingame-Werte von 10 — Tempo, Beschleunigung, Fahrverhalten auf Asphalt, Fahrverhalten im Gelände, Stärke — plus Registrierungskosten und Verkaufswert. Eine gemessene Höchstgeschwindigkeit gibt es noch nicht; dieses Tool zeigt die Zahlen, die das Spiel zeigt. Zuletzt geprüft 10. Dez. 2026." },
    { slug: "weapon-comparison", title: "GTA-6-Waffenvergleich | Werte, Magazin & Preis", desc: "Vergleiche die 53 Basis-Waffen von GTA 6 nach Schaden, Genauigkeit, Handling und Reichweite — den vier Ingame-Werten von 10 — plus Magazingröße, Feuermodus und Preis. Eine Feuerrate gibt es im Spiel nicht; dieses Tool zeigt die Zahlen, die das Spiel zeigt. Zuletzt geprüft 10. Dez. 2026." },
    { slug: "generators", title: "GTA-6-Namens-Generator", desc: "Charakter-Namen, Crew-Tags, Kennzeichen, Funk-Rufzeichen und Gamertags — sofort generiert.", url: "/de/generators", tags: "name generator namensgenerator gta 6" },
    { slug: "business-tracker", title: "GTA-6-Business-Tracker", desc: "GTA-6-Business-Rechner und -Tracker: Noch kann kein Business gekauft werden — verfolge die 12 Leonida-Businesses, simuliere den Payback mit deinen eigenen Zahlen und vergleiche Story-Geldmethoden." },
    { slug: "cheats", title: "GTA-6-Cheats für Xbox und PS5: alle 19 verifizierten Codes", desc: "Alle 19 verifizierten GTA-6-Cheats für Xbox und PS5, mit D-Pad-Tastenfolgen, Effekten und Freischaltungen. Gefundene Codes: 19 von 61, aktualisiert am 11. Dez. 2026." },
    { slug: "wallpaper-maker", title: "GTA-6-Wallpaper-Maker", desc: "Mache aus deinem GTA-6-Screenshot ein Wallpaper für Handy, 4K, Desktop oder Ultrawide. Ohne Upload, ohne Wasserzeichen.", tags: "wallpaper hintergrundbild 4k handy desktop gta 6" },
    { slug: "250000-money", title: "$250,000: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Gibt dir sofort 250.000 $ Schließe die Story ab. Oben, Rechts, Unten, Links, Oben, Links, Unten, Rechts.", url: "/de/tools/cheats/250000-money" },
    { slug: "body-armor", title: "Body Armor: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Fügt deinem Loadout eine Schutzweste hinzu Absolviere 100 Trainingseinheiten. Unten, Oben, Links, Oben, Oben, Oben, Oben, Oben, Unten, Unten.", url: "/de/tools/cheats/body-armor" },
    { slug: "raise-heat-level", title: "Raise Heat Level: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Erhöht dein Heat-Level auf der ganzen Karte Verliere 25-mal einen 3-Sterne-Fahndungslevel. Links, Unten, Rechts, Unten, Oben, Unten, Oben.", url: "/de/tools/cheats/raise-heat-level" },
    { slug: "unlimited-focus", title: "Unlimited Focus: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Der Fokus geht nie zur Neige Schließe die Story ab. Unten, Oben, Oben, Unten, Oben, Unten, Oben, Unten, Oben, Rechts.", url: "/de/tools/cheats/unlimited-focus" },
    { slug: "attack-force", title: "Attack Force: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Kugeln und Nahkampfangriffe schleudern Ziele bei Treffern weg Schließe die Story ab. Unten, Oben, Links, Links, Rechts, Unten, Unten, Oben, Unten.", url: "/de/tools/cheats/attack-force" },
    { slug: "cycle-weather", title: "Cycle Weather: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Wechselt das Wetter Schließe die Story ab. Unten, Rechts, Oben, Unten, Rechts, Oben, Rechts.", url: "/de/tools/cheats/cycle-weather" },
    { slug: "spawn-hvy-bulldozer", title: "Spawn HVY Bulldozer: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Spawnt einen HVY Bulldozer Entdecke den HVY Bulldozer im Fortschrittsmenü. Links, Oben, Rechts, Unten, Links, Rechts, Rechts, Unten.", url: "/de/tools/cheats/spawn-hvy-bulldozer" },
    { slug: "spawn-mtl-pumper", title: "Spawn MTL Pumper: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Spawnt einen MTL Pumper Entdecke den MTL Pumper im Fortschrittsmenü. Links, Oben, Rechts, Unten, Links, Rechts, Rechts, Oben.", url: "/de/tools/cheats/spawn-mtl-pumper" },
    { slug: "spawn-maibatsu-boomazoom", title: "Spawn Maibatsu Boomazoom: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Spawnt eine Maibatsu Boomazoom Schließe 5 Einkaufs-Herausforderungen ab. Links, Oben, Rechts, Unten, Links, Links, Oben, Links.", url: "/de/tools/cheats/spawn-maibatsu-boomazoom" },
    { slug: "max-ammo", title: "Max Ammo: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Füllt die gesamte Munition auf Maximum auf Gewinne 25 Bronze-Medaillen oder besser auf Schießständen. Unten, Oben, Rechts, Unten, Links, Links, Oben, Oben, Unten, Links.", url: "/de/tools/cheats/max-ammo" },
    { slug: "infinite-ammo", title: "Infinite Ammo: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Die Munition geht nie aus Gewinne 25 Silber-Medaillen oder besser auf Schießständen. Unten, Oben, Rechts, Unten, Links, Links, Oben, Unten, Unten, Unten.", url: "/de/tools/cheats/infinite-ammo" },
    { slug: "no-reload", title: "No Reload: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Die Munition geht nie aus, Nachladen ist nicht nötig Gewinne 25 Gold-Medaillen auf Schießständen. Unten, Oben, Rechts, Unten, Links, Links, Oben, Unten, Unten, Oben.", url: "/de/tools/cheats/no-reload" },
    { slug: "exploding-balls", title: "Exploding Balls: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Sportbälle explodieren beim Aufprall Triff 20 Gegner mit Explosionsschaden. Unten, Oben, Links, Links, Rechts, Unten, Unten, Oben, Rechts.", url: "/de/tools/cheats/exploding-balls" },
    { slug: "vehicle-force", title: "Vehicle Force: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Fahrzeugkollisionen schleudern Ziele weg Töte 25 Gegner mit einem Fahrzeug (Überfahren von Zivilisten zählt auch). Unten, Oben, Links, Links, Rechts, Unten, Links, Oben, Unten.", url: "/de/tools/cheats/vehicle-force" },
    { slug: "cataclysm", title: "Cataclysm: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Füllt die Welt mit trübem Rauch Entdecke Marthas Vamos im Fortschrittsmenü. Unten, Unten, Oben, Rechts, Rechts, Oben, Links, Links, Rechts, Rechts.", url: "/de/tools/cheats/cataclysm" },
    { slug: "dollhouse", title: "Dollhouse: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Wendet einen lebhaften Filter mit schmalem Seitenverhältnis an Verbringe 8 Stunden mit deinem Partner. Unten, Unten, Oben, Rechts, Rechts, Oben, Links, Links, Unten, Rechts.", url: "/de/tools/cheats/dollhouse" },
    { slug: "faded-glory", title: "Faded Glory: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Wendet einen Farb-CRT-TV-Filter an Raube 50 Geschäfte mit deinem Partner aus. Unten, Unten, Oben, Rechts, Rechts, Oben, Links, Links, Links, Rechts.", url: "/de/tools/cheats/faded-glory" },
    { slug: "raise-wanted-level", title: "Raise Wanted Level: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Erhöht deinen Fahndungslevel auf der ganzen Karte Verliere 50-mal einen 3-Sterne-Fahndungslevel. Links, Unten, Rechts, Unten, Oben, Rechts, Oben.", url: "/de/tools/cheats/raise-wanted-level" },
    { slug: "drunk", title: "Drunk: GTA-6-Cheat, D-Pad-Code, Effekt und Freischaltung", desc: "Macht dich und deinen Partner sofort betrunken Gib 2.500 $ für Alkohol aus. Oben, Links, Rechts, Oben, Oben, Links, Rechts, Oben, Links, Rechts.", url: "/de/tools/cheats/drunk" },
  ];

  // Normalize for matching: fold Turkish dotted/dotless I before lowercasing.
  // Plain toLowerCase() turns "İ" into "i" + U+0307 combining dot, so "İsim"
  // never matches "isim"; folding first fixes every İ-word query in all locales.
  function norm(s) { return s.replace(/[İI]/g, "i").replace(/ı/g, "i").toLowerCase(); }

  var searchUid = 0;

  function setup(input) {
    if (!input) return;
    var box = input.closest(".header-search, .mobile-nav-search");
    if (!box) return;
    var list = box.querySelector("[data-search-results]");
    if (!list) return;
    var active = -1;
    var uid = "nav-sr-" + (++searchUid);

    function close() { list.hidden = true; list.innerHTML = ""; active = -1; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); }
    function render(q) {
      var query = norm(q.trim());
      list.innerHTML = "";
      if (query.length < 2) { close(); return; }
      // F-3 (7 Dec 2026): rank by relevance, not catalogue order. Title
      // matches outrank description matches; a match at the start of a
      // title word outranks a mid-title match. Stable sort keeps catalogue
      // order inside each tier; the result SET is unchanged, only the order.
      function wordStart(hay, q) {
        var i = hay.indexOf(q);
        while (i !== -1) {
          if (i === 0 || /[^a-z0-9]/.test(hay.charAt(i - 1))) return true;
          i = hay.indexOf(q, i + 1);
        }
        return false;
      }
      function rank(t) {
        var title = norm(t.title);
        if (title.indexOf(query) !== -1) return wordStart(title, query) ? 0 : 1;
        if (norm(t.tags || "").indexOf(query) !== -1) return 2;
        return 3;
      }
      var hits = TOOLS.filter(function (t) {
        return norm(t.title + " " + t.desc + " " + (t.tags || "")).indexOf(query) !== -1;
      }).map(function (t, i) { return { t: t, score: rank(t), i: i }; })
        .sort(function (a, b) { return (a.score - b.score) || (a.i - b.i); })
        .map(function (x) { return x.t; }).slice(0, 6);
      if (!hits.length) {
        var empty = document.createElement("div");
        empty.className = "search-results-empty";
        empty.textContent = 'Keine Tools passen zu "' + q.trim() + '". Versuche "FPS", "VRAM" oder "Bottleneck".';
        list.appendChild(empty);
      } else {
        hits.forEach(function (t, i) {
          var a = document.createElement("a");
          a.href = t.url || "/de/tools/" + t.slug;
          a.setAttribute("role", "option");
          a.id = uid + "-" + i;
          var strong = document.createElement("span");
          strong.textContent = t.title;
          var small = document.createElement("span");
          small.className = "search-result-desc";
          small.textContent = t.desc;
          a.appendChild(strong);
          a.appendChild(small);
          list.appendChild(a);
        });
      }
      list.hidden = false;
      input.setAttribute("aria-expanded", "true");
      active = -1;
      input.removeAttribute("aria-activedescendant");
    }
    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("focus", function () { if (input.value.trim().length >= 2) render(input.value); });
    input.addEventListener("keydown", function (e) {
      var links = list.querySelectorAll("a");
      if (e.key === "Escape") { close(); input.blur(); return; }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (!links.length) return;
        e.preventDefault();
        active = e.key === "ArrowDown" ? (active + 1) % links.length : (active - 1 + links.length) % links.length;
        links.forEach(function (l) { l.classList.remove("active"); });
        links[active].classList.add("active");
        input.setAttribute("aria-activedescendant", links[active].id);
        return;
      }
      if (e.key === "Enter" && active >= 0 && links[active]) {
        e.preventDefault();
        window.location.href = links[active].href;
      }
    });
    document.addEventListener("click", function (e) {
      if (!box.contains(e.target)) close();
    });
  }

  document.querySelectorAll("[data-header-search-input]").forEach(setup);
})();
