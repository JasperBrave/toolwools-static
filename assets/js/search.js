// search.js — header search over a static tool index.
// The source used a live autocomplete over the full content index; this
// static build ships the tool catalogue (titles + descriptions from
// src/lib/tools/registry.ts) and filters it in the browser. Arrow keys move,
// Enter opens, Escape closes. Links to /tools/<slug> (live tools), t.url when set
// (e.g. /generators, which lives outside /tools), or /tools
// for coming-soon entries, matching the source behaviour.
(function () {
  var TOOLS = [
    { slug: "system-requirements", title: "GTA 6 System Requirements Checker", desc: "Instant verdict against community-estimated Minimum, Recommended and Ultra tiers. GPU, CPU, RAM and storage." },
    { slug: "download-time", title: "GTA 6 Download Time Calculator", desc: "Estimate how long the ~212 GB base install will take on your connection, plus pre-launch update math." },
    { slug: "storage-planner", title: "GTA 6 Storage Planner", desc: "Budget every gigabyte: base install, pre-launch update, seasonal DLC and safe headroom for updates." },
    { slug: "add-to-calendar", title: "GTA 6 Release Date Reminder", desc: "Add the GTA 6 launch to your calendar in your timezone." },
    { slug: "readiness-score", title: "GTA 6 Readiness Score", desc: "One score for your whole rig: performance, VRAM, storage and network." },
    { slug: "bottleneck-calculator", title: "GTA 6 Bottleneck Calculator", desc: "Check CPU vs GPU balance for GTA 6 at 1080p, 1440p and 4K. Live bottleneck percentage, FPS band and the smallest upgrade that rebalances your rig." },
    { slug: "vram-calculator", title: "GTA 6 VRAM Requirements Checker", desc: "Check the minimum VRAM you need for GTA 6 at 1080p, 1440p and 4K. Verdict for 6 GB, 8 GB, 12 GB and 16 GB cards." },
    { slug: "fps-calculator", title: "GTA 6 FPS Calculator", desc: "Estimate frame rate for your GPU at 1080p, 1440p and 4K across Low, Medium, High and Ultra." },
    { slug: "gpu-tier-list", title: "GTA 6 GPU Tier List", desc: "Best graphics cards for GTA 6, ranked by tier." },
    { slug: "interactive-map", title: "GTA 6 Interactive Map", desc: "Leonida explorer and size comparison for the GTA 6 map." },
    { slug: "pre-order-tracker", title: "Where to Buy GTA 6: Editions & Channels Compared", desc: "Where to buy GTA 6, compared by channel." },
    { slug: "edition-comparison", title: "GTA 6 Edition Picker", desc: "Every GTA 6 edition compared: bonuses, price and what each unlocks." },
    { slug: "internet-speed-check", title: "GTA 6 Internet Speed Advisor", desc: "Check whether your connection is fast enough for GTA 6 downloads and Online." },
    { slug: "price-by-country", title: "GTA 6 Price by Country", desc: "GTA 6 price by country in local currency." },
    { slug: "economy-calculator", title: "GTA 6 Money Calculator: Best Method by $/Hour & Business ROI", desc: "Work out the fastest way to earn GTA$ and which businesses pay back first." },
    { slug: "gta-6-tracker", title: "GTA 6 Launch Milestones", desc: "Launch milestones and completed preload windows for GTA 6." },
    { slug: "settings-optimizer", title: "Graphics Settings Optimizer", desc: "Dial in graphics settings for your target FPS and rig." },
    { slug: "hardware-comparison", title: "Hardware Comparison", desc: "Compare two GPUs or CPUs head to head for GTA 6." },
    { slug: "server-status", title: "GTA 6 Server Status | Are the Servers Down?", desc: "GTA 6 has no servers to go down — it launched 19 Nov 2026 as a single-player game with no online mode. Check the three services it depends on: Rockstar Authentication, PlayStation Network and Xbox network, hand-checked 6 Dec 2026, with the official pages linked." },
    { slug: "preload-tracker", title: "GTA 6 Preload History & Update Schedule", desc: "GTA 6 preload history and update schedule: the launch preload (10–19 Nov 2026), title updates 1.002.000, 1.002.001 and the latest patch 01.003.000 (30 Nov, with official notes). No DLC announced. Last checked 6 Dec 2026." },
    { slug: "vehicle-comparison", title: "GTA 6 Vehicle Comparison | Ratings, Register Cost & Sell Value", desc: "Compare GTA 6 vehicles head-to-head on the five in-game ratings out of 10 — Speed, Acceleration, Asphalt Handling, Off-Road Handling, Strength — plus cost to register and sell value. No measured top speed exists yet; this tool shows the numbers the game shows. Last checked 10 Dec 2026." },
    { slug: "weapon-comparison", title: "GTA 6 Weapon Comparison | Ratings, Magazine & Price", desc: "Compare the 53 base GTA 6 guns on Damage, Accuracy, Handling and Range — the four in-game ratings out of 10 — plus magazine size, fire mode and price. No fire-rate stat exists in the game; this tool shows the numbers the game shows. Last checked 10 Dec 2026." },
    { slug: "generators", title: "GTA 6 Name Generator", desc: "Character names, crew tags, license plates, radio callsigns and gamertags — generated instantly.", url: "/generators", tags: "name generator gta 6" },
    { slug: "business-tracker", title: "GTA 6 Business Tracker", desc: "GTA 6 business calculator and tracker: no business can be bought yet, so track the 12 Leonida businesses, simulate payback with your own numbers, and compare story money methods."},
    { slug: "cheats", title: "GTA 6 Cheats for Xbox and PS5: All 19 Verified Codes", desc: "All 19 verified GTA 6 cheats for Xbox and PS5, with D-pad button sequences, effects and unlock requirements. Codes found: 19 of 61, updated 11 Dec 2026." },
    { slug: "wallpaper-maker", title: "GTA 6 Wallpaper Maker", desc: "Turn your GTA 6 screenshot into a phone, 4K, desktop or ultrawide wallpaper. No upload, no watermark.", tags: "wallpaper 4k phone desktop background gta 6" },
    { slug: "250000-money", title: "$250,000 GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Instantly gives you $250,000 Finish the story. Up, Right, Down, Left, Up, Left, Down, Right.", url: "/tools/cheats/250000-money" },
    { slug: "body-armor", title: "Body Armor GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Adds body armor to your loadout Complete 100 workouts. Down, Up, Left, Up, Up, Up, Up, Up, Down, Down.", url: "/tools/cheats/body-armor" },
    { slug: "raise-heat-level", title: "Raise Heat Level GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Raises your level of heat across the map Lose a 3-star wanted level 25 times. Left, Down, Right, Down, Up, Down, Up.", url: "/tools/cheats/raise-heat-level" },
    { slug: "unlimited-focus", title: "Unlimited Focus GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Focus never runs out Finish the story. Down, Up, Up, Down, Up, Down, Up, Down, Up, Right.", url: "/tools/cheats/unlimited-focus" },
    { slug: "attack-force", title: "Attack Force GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Bullets and melee attacks launch targets on impact Finish the story. Down, Up, Left, Left, Right, Down, Down, Up, Down.", url: "/tools/cheats/attack-force" },
    { slug: "cycle-weather", title: "Cycle Weather GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Cycles through the weather Finish the story. Down, Right, Up, Down, Right, Up, Right.", url: "/tools/cheats/cycle-weather" },
    { slug: "spawn-hvy-bulldozer", title: "Spawn HVY Bulldozer GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Spawns an HVY Bulldozer Discover the HVY Bulldozer in the Progress menu. Left, Up, Right, Down, Left, Right, Right, Down.", url: "/tools/cheats/spawn-hvy-bulldozer" },
    { slug: "spawn-mtl-pumper", title: "Spawn MTL Pumper GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Spawns an MTL Pumper Discover the MTL Pumper in the Progress menu. Left, Up, Right, Down, Left, Right, Right, Up.", url: "/tools/cheats/spawn-mtl-pumper" },
    { slug: "spawn-maibatsu-boomazoom", title: "Spawn Maibatsu Boomazoom GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Spawns a Maibatsu Boomazoom Complete 5 shopping challenges. Left, Up, Right, Down, Left, Left, Up, Left.", url: "/tools/cheats/spawn-maibatsu-boomazoom" },
    { slug: "max-ammo", title: "Max Ammo GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Fills all ammo to maximum Win 25 bronze medals or higher at shooting ranges. Down, Up, Right, Down, Left, Left, Up, Up, Down, Left.", url: "/tools/cheats/max-ammo" },
    { slug: "infinite-ammo", title: "Infinite Ammo GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Ammo never runs out Win 25 silver medals or higher at shooting ranges. Down, Up, Right, Down, Left, Left, Up, Down, Down, Down.", url: "/tools/cheats/infinite-ammo" },
    { slug: "no-reload", title: "No Reload GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Ammo never runs out with no need to reload Win 25 gold medals at shooting ranges. Down, Up, Right, Down, Left, Left, Up, Down, Down, Up.", url: "/tools/cheats/no-reload" },
    { slug: "exploding-balls", title: "Exploding Balls GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Sports balls explode on impact Hit 20 enemies with explosive damage. Down, Up, Left, Left, Right, Down, Down, Up, Right.", url: "/tools/cheats/exploding-balls" },
    { slug: "vehicle-force", title: "Vehicle Force GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Vehicle collisions launch targets Kill 25 enemies with a vehicle (driving over civilians counts too). Down, Up, Left, Left, Right, Down, Left, Up, Down.", url: "/tools/cheats/vehicle-force" },
    { slug: "cataclysm", title: "Cataclysm GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Fills the world with murky smoke Discover Martha's Vamos in the Progress menu. Down, Down, Up, Right, Right, Up, Left, Left, Right, Right.", url: "/tools/cheats/cataclysm" },
    { slug: "dollhouse", title: "Dollhouse GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Applies a vivid filter with a narrow aspect ratio Spend 8 hours with your partner. Down, Down, Up, Right, Right, Up, Left, Left, Down, Right.", url: "/tools/cheats/dollhouse" },
    { slug: "faded-glory", title: "Faded Glory GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Applies a color CRT TV filter Rob 50 stores with your partner. Down, Down, Up, Right, Right, Up, Left, Left, Left, Right.", url: "/tools/cheats/faded-glory" },
    { slug: "raise-wanted-level", title: "Raise Wanted Level GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Raises your wanted level across the map Lose a 3-star wanted level 50 times. Left, Down, Right, Down, Up, Right, Up.", url: "/tools/cheats/raise-wanted-level" },
    { slug: "drunk", title: "Drunk GTA 6 Cheat: D-Pad Code, Effect and Unlock", desc: "Instantly makes you and your partner drunk Spend $2,500 on alcohol. Up, Left, Right, Up, Up, Left, Right, Up, Left, Right.", url: "/tools/cheats/drunk" },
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
        empty.textContent = 'No tools match "' + q.trim() + '". Try "FPS", "VRAM" or "bottleneck".';
        list.appendChild(empty);
      } else {
        hits.forEach(function (t, i) {
          var a = document.createElement("a");
          a.href = t.url || "/tools/" + t.slug;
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
