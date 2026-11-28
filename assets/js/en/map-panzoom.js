// map-panzoom.js — ToolWools interactive map (Workstream 2).
//
// The SVG pan/zoom path is RETIRED: Leaflet (assets/js/map-real.js) owns
// pan/zoom/keyboard now. This file keeps only the dataset-failure fallback:
// if interactive-map.js never signals ready, show the honest message + a
// text list of regions/districts built from the page's own static tables.
// It also exposes window.__twShowMapFallback for the tiles-failed path
// (interactive-map.js calls it when Leaflet reports no tiles loaded).
(function () {
  "use strict";

  function showFallback() {
    var box = document.querySelector("[data-pz-fallback]");
    if (!box || !box.hidden) return;
    var list = box.querySelector("[data-pz-fallback-list]");
    var names = [];
    document
      .querySelectorAll(
        'section[aria-labelledby="regions-table"] tbody th, section[aria-labelledby="districts-table"] tbody th',
      )
      .forEach(function (th) {
        names.push(th.textContent.trim());
      });
    if (list) {
      list.innerHTML = names
        .map(function (n) {
          return "<li>" + n.replace(/</g, "&lt;") + "</li>";
        })
        .join("");
    }
    box.hidden = false;
  }

  window.__twShowMapFallback = showFallback;

  setTimeout(function () {
    if (!window.__twMapReady) showFallback();
  }, 2500);

  window.addEventListener("error", function (e) {
    if (
      e &&
      e.filename &&
      (e.filename.indexOf("map-data.js") !== -1 ||
        e.filename.indexOf("interactive-map.js") !== -1)
    ) {
      showFallback();
    }
  });
})();
