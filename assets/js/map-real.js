// map-real.js — ToolWools real tiled map engine (Workstream 2).
//
// Leaflet 1.9.4 (BSD-2-Clause, vendored under assets/js/vendor/leaflet-1.9.4/)
// over self-hosted gtadb.org `day` tiles (CC BY 4.0, see attribution below).
// Shipped zooms are 0-5 (7,840 tiles, ~42 MB); the full set runs to z6
// (31,022 tiles, ~149 MB) — display zooms 6-7 overzoom from z5, exactly as
// the research plan allows when the tileset is large. CRS.Simple with the
// (itself built on gtadb.org): Transformation(1/32, 512, -1/32, 512), so an
// in-game gtadb [x, y] plots as L.latLng(y, x). Tile files are named
// {z},{y},{x}.jpg inside a {z}/ dir — a plain {z}/{x}/{y} template 404s, so
// the tile layer uses a custom getTileUrl with the per-zoom valid ranges
// copied from gta6art's `day` ranges table (Ft).
//
// Classic script (defer), loaded after Leaflet and before interactive-map.js.
// Exposes window.TWMapReal. No data is imported here: the caller passes the
// region/district records + translated strings, and this module fetches the
// curated POI JSON once and shares it between the two panel maps.
(function () {
  "use strict";

  var BLANK_TILE =
    "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
  var TILE_BASE = "/assets/tiles/gta6/day/";
  var POI_URL = "/assets/data/gta6-landmarks.json";
  // Valid tile ranges per zoom for the gtadb `day` tileset, copied from
  // gta6art's ranges table: [xMin, yMin, xMax, yMax]. Out of range -> blank.
  var TILE_RANGES = {
    0: [0, 0, 2, 3],
    1: [1, 1, 5, 6],
    2: [2, 2, 10, 12],
    3: [4, 4, 20, 25],
    4: [8, 8, 41, 51],
    5: [17, 17, 83, 103],
    6: [34, 34, 167, 206],
  };
  // Whole-state bounds in Leaflet lat/lng (= in-game [y, x]), from gta6art.
  var STATE_BOUNDS = [
    [-8100, -9000],
    [10000, 2700],
  ];
  var FOUND_KEY = "tw-map-found-v1";

  var reducedMotion = false;
  try {
    reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {
    reducedMotion = false;
  }
  var coarsePointer = false;
  try {
    coarsePointer =
      window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  } catch (e) {
    coarsePointer = false;
  }

  function latLngFor(xy) {
    // xy is gtadb in-game [x, y] -> Leaflet latlng [y, x].
    return [xy[1], xy[0]];
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // ---- shared POI data (fetched once) ----
  var poiPromise = null;
  function loadPois() {
    if (!poiPromise) {
      poiPromise = fetch(POI_URL)
        .then(function (r) {
          if (!r.ok) throw new Error("poi json " + r.status);
          return r.json();
        })
        .then(function (json) {
          return json && json.places ? json.places : [];
        })
        .catch(function (err) {
          if (typeof console !== "undefined" && console.warn) {
            console.warn("[TWMapReal] POI fetch failed:", err && err.message ? err.message : err);
          }
          return null;
        });
    }
    return poiPromise;
  }

  function getFound() {
    try {
      var raw = localStorage.getItem(FOUND_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }
  function saveFound(set) {
    try {
      localStorage.setItem(FOUND_KEY, JSON.stringify(Array.from(set)));
    } catch (e) {
      /* storage unavailable (private mode): flags just don't persist */
    }
  }

  function createMap(container, opts) {
    var L = window.L;
    var strings = opts.strings || {};
    var categories = opts.categories || [];
    var catById = {};
    categories.forEach(function (c) {
      catById[c.id] = c;
    });

    var crs = L.extend({}, L.CRS.Simple, {
      transformation: new L.Transformation(1 / 32, 512, -1 / 32, 512),
    });

    var map = L.map(container, {
      crs: crs,
      minZoom: 0,
      maxZoom: 7,
      maxNativeZoom: opts.maxNativeZoom || 5,
      zoomSnap: 0.25,
      zoomControl: false,
      attributionControl: true,
      preferCanvas: true,
      zoomAnimation: !reducedMotion,
      fadeAnimation: !reducedMotion,
      markerZoomAnimation: !reducedMotion,
      // Phase 5 (G-33): was +/-16384 (whole CRS world) with viscosity 0.85,
      // then 1.0 — neither stopped the view past the tile layer's edge
      // (STATE_BOUNDS lng -9000..2700), leaving a ~97px empty strip at the
      // far east edge at z7. Clamping to STATE_BOUNDS (the tile layer's own
      // bounds) holds viewEast <= 2700 at z6/z7. Side effect, measured:
      // the zoom-0 fitBounds view recentres lng -2432 -> -3136 (~22px) because
      // the z0 viewport is wider than the state; the framing shift is small
      // and the map content is unchanged.
      maxBounds: STATE_BOUNDS,
      maxBoundsViscosity: 1.0,
      scrollWheelZoom: false,
      doubleClickZoom: true,
      touchZoom: true,
      tap: true,
      keyboard: true,
    });
    map.attributionControl.setPrefix(
      '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">Leaflet</a>',
    );

    var GtadbTiles = L.TileLayer.extend({
      getTileUrl: function (coords) {
        var z = coords.z;
        var r = TILE_RANGES[z];
        if (!r) return BLANK_TILE;
        if (
          coords.x < r[0] ||
          coords.x > r[2] ||
          coords.y < r[1] ||
          coords.y > r[3]
        )
          return BLANK_TILE;
        return TILE_BASE + z + "/" + z + "," + coords.y + "," + coords.x + ".jpg";
      },
    });
    var tiles = new GtadbTiles("", {
      tileSize: 256,
      minZoom: 0,
      maxZoom: 7,
      maxNativeZoom: opts.maxNativeZoom || 5,
      zoomSnap: 0.25,
      noWrap: true,
      bounds: STATE_BOUNDS,
      attribution:
        'Map tiles &amp; landmark data: <a href="https://gtadb.org">GTA VI Mapping Community / gtadb.org</a> (CC BY 4.0)',
      errorTileUrl: BLANK_TILE,
    });
    tiles.addTo(map);

    // RTL pages mirror the zoom control to bottom-left (the attribution
    // stays bottom-right; a CSS flip cannot work here because the
    // attribution text stretches the bottom-right corner full-width).
    var isRtl =
      typeof document !== "undefined" &&
      document.documentElement.getAttribute("dir") === "rtl";
    L.control
      .zoom({ position: isRtl ? "bottomleft" : "bottomright" })
      .addTo(map);

    // ---- tile health: if nothing loads, the caller falls back to the SVG ----
    var tileOk = 0;
    var tileErr = 0;
    var readyFired = false;
    function fireReady(ok) {
      if (readyFired) return;
      readyFired = true;
      if (opts.onReady) opts.onReady(ok);
    }
    tiles.on("tileload", function (e) {
      // Out-of-range tiles load the 1px blank data URI, not a real tile:
      // they must not count as proof the tileset is healthy, or a
      // fully-blocked tileset would report ready.
      if (e && e.tile && e.tile.src === BLANK_TILE) return;
      tileOk += 1;
      if (tileOk >= 2) fireReady(true);
    });
    tiles.on("tileerror", function () {
      tileErr += 1;
    });
    setTimeout(function () {
      if (!readyFired) fireReady(tileOk > 0);
    }, 8000);

    // Ctrl/Cmd + wheel zooms; plain wheel scrolls the page (and shows a hint).
    var wheelHint = null;
    container.addEventListener(
      "wheel",
      function (e) {
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          if (e.deltaY < 0) map.zoomIn();
          else map.zoomOut();
          if (wheelHint) wheelHint.hidden = true;
          return;
        }
        if (Math.abs(e.deltaY) > 4 && wheelHint) {
          wheelHint.hidden = false;
          clearTimeout(wheelHint._t);
          wheelHint._t = setTimeout(function () {
            wheelHint.hidden = true;
          }, 1800);
        }
      },
      { passive: false },
    );

    // ---- region / district markers ----
    var regionLayer = L.layerGroup().addTo(map);
    var regionMarkers = {}; // id -> L.Marker
    var regionItems = [];
    var selectedId = null;

    function regionIcon(item, active) {
      var color =
        item.confidence === "confirmed"
          ? "var(--accent-blue)"
          : item.confidence === "implied"
            ? "var(--accent-purple)"
            : "var(--accent-pink)";
      var cls = "map-real-region-marker" + (active ? " is-active" : "");
      return L.divIcon({
        className: "map-real-region-icon",
        html:
          '<span class="' +
          cls +
          '" style="--mc:' +
          color +
          '"><span class="map-real-region-dot"></span></span>',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });
    }

    function setRegionMarkers(items, selId) {
      regionItems = items || [];
      selectedId = selId || null;
      regionLayer.clearLayers();
      regionMarkers = {};
      regionItems.forEach(function (item) {
        if (!item.tileAnchor || !item.tileAnchor.xy) return;
        var ll = latLngFor(item.tileAnchor.xy);
        var active = item.id === selectedId;
        var marker = L.marker(ll, {
          icon: regionIcon(item, active),
          title:
            item.name +
            ", " +
            item.kind +
            ", " +
            (item.confLabel || item.confidence),
          keyboard: true,
          riseOnHover: true,
        });
        // labelDir (from map-data.js) breaks the label collisions at
        // fit zoom (directions chosen by a packing search over the
        // anchors; see real-map-build.md). Default "top"; "right"/"left"
        // put the label east/west of the marker, "bottom" below it.
        // Offsets keep the label clear of the ring.
        // G9-P3-3 (10 Dec 2026): marker 28px -> 40px, so each offset grows
        // by the 6px radius delta to keep the same clearance.
        var labelDir = item.labelDir || "top";
        var labelOffset =
          labelDir === "right"
            ? [18, 0]
            : labelDir === "bottom"
              ? [0, 18]
              : labelDir === "left"
                ? [-18, 0]
                : [0, -20];
        marker.bindTooltip(item.name, {
          permanent: true,
          direction: labelDir,
          offset: labelOffset,
          className: "map-real-label",
          opacity: 1,
        });
        marker.on("click", function () {
          if (opts.onRegionSelect) opts.onRegionSelect(item.id, { fromMap: true });
        });
        marker.addTo(regionLayer);
        regionMarkers[item.id] = marker;
      });
      updateLabelVisibility();
    }

    // Name labels are permanent tooltips, but at fit zoom on a narrow
    // screen the markers sit too close for every label to fit (the
    // districts fit is zoom ~0 at 375px), and edge labels can run under
    // the zoom control or the attribution bar. So measure the real label
    // boxes: a label that overlaps another label or a map control hides
    // (opacity, not display, so its box stays measurable) until the user
    // zooms in far enough for it to fit. The selected marker's label is
    // always visible (chip-tap feedback; fly-to centres it away from
    // the edges). Re-measured on zoomend/moveend.
    function rectOf(el, cr) {
      var r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return null; // map hidden
      return {
        x0: r.left - cr.left, y0: r.top - cr.top,
        x1: r.right - cr.left, y1: r.bottom - cr.top,
      };
    }
    function overlaps(A, B) {
      return (
        Math.min(A.x1, B.x1) - Math.max(A.x0, B.x0) > 0 &&
        Math.min(A.y1, B.y1) - Math.max(A.y0, B.y0) > 0
      );
    }
    function updateLabelVisibility() {
      var cr = container.getBoundingClientRect();
      var boxes = [];
      Object.keys(regionMarkers).forEach(function (id) {
        var mk = regionMarkers[id];
        var tip = mk && mk.getTooltip ? mk.getTooltip() : null;
        var el = tip && tip.getElement ? tip.getElement() : null;
        if (!el) return;
        var box = rectOf(el, cr);
        if (box) boxes.push({ id: id, box: box });
      });
      var obstacles = [];
      [".leaflet-control-zoom", ".leaflet-control-attribution"].forEach(
        function (sel) {
          var el = container.querySelector(sel);
          if (!el) return;
          var box = rectOf(el, cr);
          if (box) obstacles.push(box);
        },
      );
      var hidden = {};
      var cw = cr.width, ch = cr.height;
      boxes.forEach(function (a, i) {
        boxes.forEach(function (b, j) {
          if (i !== j && overlaps(a.box, b.box)) hidden[a.id] = true;
        });
        obstacles.forEach(function (ob) {
          if (overlaps(a.box, ob)) hidden[a.id] = true;
        });
        // A label running past the map edge is clipped by the map's
        // overflow:hidden (Impeccable clipped-overflow-container): hide
        // it until zoom/pan brings it inside.
        if (
          a.box.x0 < 0 || a.box.y0 < 0 ||
          a.box.x1 > cw || a.box.y1 > ch
        ) hidden[a.id] = true;
      });
      boxes.forEach(function (a) {
        var mk = regionMarkers[a.id];
        var tip = mk && mk.getTooltip ? mk.getTooltip() : null;
        if (tip) tip.setOpacity(hidden[a.id] && a.id !== selectedId ? 0 : 1);
      });
    }
    map.on("zoomend", updateLabelVisibility);
    map.on("moveend", updateLabelVisibility);

    function setSelected(id) {
      selectedId = id;
      updateLabelVisibility();
      regionItems.forEach(function (item) {
        var m = regionMarkers[item.id];
        if (m) m.setIcon(regionIcon(item, item.id === id));
      });
    }

    function showRegions(visibleIds) {
      regionItems.forEach(function (item) {
        var m = regionMarkers[item.id];
        if (!m) return;
        if (visibleIds.has(item.id)) {
          if (!map.hasLayer(m)) m.addTo(regionLayer);
        } else {
          regionLayer.removeLayer(m);
        }
      });
    }

    function flyToRegion(item, opts2) {
      if (!item || !item.tileAnchor || !item.tileAnchor.xy) return false;
      var ll = latLngFor(item.tileAnchor.xy);
      var zoom = Math.max(map.getZoom(), item.tileAnchor.zoom || 3);
      if (reducedMotion) map.setView(ll, zoom);
      else map.flyTo(ll, zoom, { duration: 0.8 });
      if (item.tileAnchor.nearest) {
        if (opts2 && opts2.onNearest) opts2.onNearest(item);
      }
      return true;
    }

    function fitToItems(items) {
      // Re-measure first: a map created while its panel was hidden
      // (the districts map) still reports the 0x0 size it was born with,
      // and fitBounds would compute the zoom for that size. Without this
      // the districts map opened on a wrong ocean view with its markers
      // cut off at the top (found in acceptance probing, 29 Nov 2026).
      map.invalidateSize();
      var pts = [];
      (items || []).forEach(function (item) {
        if (item.tileAnchor && item.tileAnchor.xy)
          pts.push(latLngFor(item.tileAnchor.xy));
      });
      if (pts.length) map.fitBounds(L.latLngBounds(pts).pad(0.35));
      else map.fitBounds(STATE_BOUNDS);
    }

    // ---- POI markers ----
    var poiLayers = {}; // category id -> L.LayerGroup
    var poiById = {};
    var pois = [];
    var activePoiCats = new Set(categories.map(function (c) { return c.id; }));
    var showUnconfirmed = true;
    var foundSet = getFound();
    var poiSelectedId = null;

    categories.forEach(function (c) {
      poiLayers[c.id] = L.layerGroup().addTo(map);
    });

    function poiStyle(poi) {
      var cat = catById[poi.cat] || {};
      var found = foundSet.has(poi.id);
      return {
        radius: poi.id === poiSelectedId ? 8 : found ? 6 : 5,
        color: found ? "#15803d" : "#ffffff",
        weight: found ? 2.5 : 1.5,
        fillColor: cat.color || "#888888",
        fillOpacity: poi.unconfirmed && !showUnconfirmed ? 0 : 0.95,
      };
    }

    function addPoiMarker(poi) {
      var cat = catById[poi.cat];
      var layer = poiLayers[poi.cat];
      if (!layer) return;
      var ll = latLngFor(poi.xy);
      var marker = L.circleMarker(ll, poiStyle(poi));
      marker.bindTooltip(
        poi.name + (poi.unconfirmed ? " (" + (strings.unconfirmed || "Unconfirmed") + ")" : ""),
        { direction: "top", offset: [0, -6], className: "map-real-poi-label" },
      );
      marker.on("click", function () {
        setPoiSelected(poi.id);
        if (opts.onPoiSelect) opts.onPoiSelect(poi);
      });
      marker._twPoiId = poi.id;
      layer.addLayer(marker);
      poi._marker = marker;
    }

    function rebuildPoiMarkers() {
      Object.keys(poiLayers).forEach(function (k) {
        poiLayers[k].clearLayers();
      });
      pois.forEach(function (poi) {
        if (!activePoiCats.has(poi.cat)) return;
        if (poi.unconfirmed && !showUnconfirmed) return;
        addPoiMarker(poi);
      });
    }

    function setPoiSelected(id) {
      poiSelectedId = id;
      pois.forEach(function (poi) {
        if (poi._marker) poi._marker.setStyle(poiStyle(poi));
      });
    }

    function setPoiCategories(activeSet) {
      activePoiCats = new Set(activeSet);
      rebuildPoiMarkers();
    }

    function setUnconfirmedVisible(v) {
      showUnconfirmed = !!v;
      rebuildPoiMarkers();
    }

    function setFound(id, found) {
      if (found) foundSet.add(id);
      else foundSet.delete(id);
      saveFound(foundSet);
      var poi = poiById[id];
      if (poi && poi._marker) poi._marker.setStyle(poiStyle(poi));
    }

    function flyToPoi(poi, zoom) {
      if (!poi) return;
      var ll = latLngFor(poi.xy);
      var z = zoom || Math.max(map.getZoom(), 4);
      if (reducedMotion) map.setView(ll, z);
      else map.flyTo(ll, z, { duration: 0.8 });
      setPoiSelected(poi.id);
    }

    function searchPois(q, limit) {
      q = (q || "").trim().toLowerCase();
      if (q.length < 2) return [];
      var out = [];
      for (var i = 0; i < pois.length && out.length < (limit || 8); i++) {
        var p = pois[i];
        if (
          p.name.toLowerCase().indexOf(q) !== -1 ||
          (p.area && p.area.toLowerCase().indexOf(q) !== -1) ||
          (p.rl && p.rl.toLowerCase().indexOf(q) !== -1)
        ) {
          if (!activePoiCats.has(p.cat)) continue;
          if (p.unconfirmed && !showUnconfirmed) continue;
          out.push(p);
        }
      }
      return out;
    }

    // ---- coarse-pointer cooperative gestures ----
    var tapOverlay = null;
    if (coarsePointer) {
      map.dragging.disable();
      tapOverlay = el("button", "map-real-tap", strings.tapToExplore || "Tap to explore the map");
      tapOverlay.type = "button";
      tapOverlay.addEventListener("click", function () {
        map.dragging.enable();
        if (tapOverlay) tapOverlay.hidden = true;
        if (doneBtn) doneBtn.hidden = false;
        container.focus();
      });
      container.appendChild(tapOverlay);
      var doneBtn = el("button", "map-real-done", strings.done || "Done");
      doneBtn.type = "button";
      doneBtn.hidden = true;
      doneBtn.addEventListener("click", function () {
        map.dragging.disable();
        doneBtn.hidden = true;
        if (tapOverlay) tapOverlay.hidden = false;
      });
      container.appendChild(doneBtn);
    }

    if (strings.wheelHint) {
      wheelHint = el("div", "map-real-wheel-hint", strings.wheelHint);
      wheelHint.hidden = true;
      wheelHint.setAttribute("role", "status");
      container.appendChild(wheelHint);
    }

    // ---- boot: load POIs lazily (deferred until the map is scrolled into
    // view or first interacted with), fit view ----
    var poisStarted = false;
    function startPois() {
      if (poisStarted) return;
      poisStarted = true;
      loadPois().then(function (list) {
        pois = list || [];
        pois.forEach(function (p) {
          poiById[p.id] = p;
        });
        rebuildPoiMarkers();
        if (opts.onPoisLoaded) opts.onPoisLoaded(pois.length, list !== null);
      });
    }
    var mapEl = (container && container.nodeType === 1) ? container : (typeof container === "string" ? document.getElementById(container) : null);
    if (mapEl && typeof IntersectionObserver !== "undefined") {
      var poiObserver = new IntersectionObserver(function (entries) {
        if (entries && entries[0] && entries[0].isIntersecting) {
          poiObserver.disconnect();
          startPois();
        }
      });
      poiObserver.observe(mapEl);
      mapEl.addEventListener("pointerdown", startPois, { once: true });
      mapEl.addEventListener("focusin", startPois, { once: true });
    } else {
      startPois();
    }

    if (opts.fitItems) fitToItems(opts.fitItems);
    else map.fitBounds(STATE_BOUNDS);

    return {
      map: map,
      setRegionMarkers: setRegionMarkers,
      setSelected: setSelected,
      showRegions: showRegions,
      flyToRegion: flyToRegion,
      fitToItems: fitToItems,
      setPoiCategories: setPoiCategories,
      setUnconfirmedVisible: setUnconfirmedVisible,
      setFound: setFound,
      getFound: function () {
        return new Set(foundSet);
      },
      setPoiSelected: setPoiSelected,
      flyToPoi: flyToPoi,
      searchPois: searchPois,
      getPois: function () {
        return pois.slice();
      },
      findPoi: function (id) {
        return poiById[id] || null;
      },
      invalidateSize: function () {
        map.invalidateSize();
      },
      latLngFor: latLngFor,
    };
  }

  window.TWMapReal = {
    createMap: createMap,
    loadPois: loadPois,
    latLngFor: latLngFor,
    TILE_RANGES: TILE_RANGES,
    STATE_BOUNDS: STATE_BOUNDS,
    FOUND_KEY: FOUND_KEY,
  };
})();
