/* ToolWools GTA 6 Wallpaper Maker (13 Dec 2026, polished same day).
   Free client-side tool: the image is read, edited and exported entirely in
   the browser. No uploads, no network calls, no dependencies.
   Dynamic strings come from data-* attributes on #wm-tool so locale pages
   can localize without JS changes. */
(function () {
  'use strict';

  var root = document.getElementById('wm-tool');
  if (!root) return;

  function $(id) { return document.getElementById(id); }

  var canvas = $('wm-canvas');
  var wrap = $('wm-preview-wrap');
  var previewCol = wrap ? wrap.parentElement : null;
  var dropzone = $('wm-dropzone');
  var dropTitle = root.querySelector('.wm-drop-title');
  var fileInput = $('wm-file');
  var chooseBtn = $('wm-choose');
  var status = $('wm-status');
  var alertBox = $('wm-alert');
  var hint = $('wm-hint');
  var badge = $('wm-placeholder-badge');
  var sizeBadge = $('wm-size-badge');
  var downloadNote = $('wm-download-note');
  var resetBtn = $('wm-reset');
  var downloadBtns = Array.prototype.slice.call(root.querySelectorAll('[data-download]'));
  var zoomInput = $('wm-zoom');
  var vignetteInput = $('wm-vignette');
  var grainInput = $('wm-grain');
  var letterboxInput = $('wm-letterbox');
  var captionInput = $('wm-caption');
  var captionSizeInput = $('wm-caption-size');
  var captionCount = $('wm-caption-count');

  function attr(name, fallback) { return root.getAttribute(name) || fallback; }
  var msg = {
    loaded: attr('data-msg-loaded', 'Image loaded: {w} × {h} pixels.'),
    error: attr('data-msg-error', 'That file could not be read as an image. Try a PNG, JPG or WebP screenshot instead.'),
    exported: attr('data-msg-exported', 'Your wallpaper is ready.'),
    preparing: attr('data-msg-preparing', 'Preparing your wallpaper…'),
    exportError: attr('data-msg-export-error', 'The download could not be created. Try the JPG button, or a smaller screenshot.'),
    quality: attr('data-msg-quality', 'Source {sw} × {sh} · Export {w} × {h}.'),
    small: attr('data-msg-small', 'Your screenshot is smaller than this format, so the wallpaper may look softer.'),
    large: attr('data-msg-large', 'This is a very large image, so editing and exporting may take a moment.'),
    multi: attr('data-msg-multi', 'Only the first image was loaded. Drop one image at a time to replace it.'),
    url: attr('data-msg-url', 'That was a link, not an image file. Save the image first, then drop the file here.'),
    edge: attr('data-msg-edge', 'You have reached the edge of the frame.')
  };
  var labels = {
    choose: chooseBtn ? chooseBtn.textContent.trim() : 'Choose image',
    replace: attr('data-label-replace', 'Replace image'),
    dropTitle: dropTitle ? dropTitle.textContent.trim() : 'Drop your screenshot here',
    loadedTitle: attr('data-label-loaded-title', 'Screenshot loaded'),
    hintEmpty: attr('data-hint-empty', 'Add an image, then drag the preview to reposition it.'),
    hintLoaded: attr('data-hint-loaded', 'Drag the preview to reposition. On a keyboard, focus the preview and use the arrow keys.'),
    hintZoom: attr('data-hint-zoom', 'Zoom in to reposition the image. At 100% this screenshot already fills the frame.'),
    ariaEmpty: attr('data-aria-empty', 'Wallpaper placeholder preview. Add an image to start framing your wallpaper.'),
    ariaLoaded: attr('data-aria-loaded', 'Wallpaper preview. Drag to reposition the image, pinch or use the zoom slider to zoom, or focus here and use the arrow keys.')
  };
  var filePrefix = attr('data-file-prefix', 'gta6-wallpaper');
  var lang = document.documentElement.lang || 'en';

  var state = {
    img: null,
    previewImg: null,
    imgUrl: null,
    sourceW: 0,
    sourceH: 0,
    preset: 'desktop-4k',
    width: 3840,
    height: 2160,
    mode: 'fill',
    grade: 'original',
    zoom: 1,
    offsetX: 0,
    offsetY: 0,
    vignette: 35,
    grain: 15,
    letterbox: false,
    caption: '',
    captionSize: 45,
    captionPos: 'bottom',
    exporting: false,
    loadToken: 0,
    backdropCache: null,
    edgeAnnouncedAt: 0
  };

  var GRADES = {
    'original': { filter: 'none', overlays: [] },
    'leonida-sunset': {
      filter: 'saturate(1.28) contrast(1.08) brightness(1.03) hue-rotate(-8deg)',
      overlays: [
        { op: 'overlay', alpha: 0.55, from: 'rgba(255,94,58,0.85)', to: 'rgba(122,32,120,0.85)', dir: 'down' },
        { op: 'screen', alpha: 0.35, from: 'rgba(255,170,80,0.9)', to: 'rgba(255,170,80,0)', dir: 'down' }
      ]
    },
    'neon-nights': {
      filter: 'contrast(1.16) saturate(1.45) brightness(0.96) hue-rotate(10deg)',
      overlays: [
        { op: 'overlay', alpha: 0.55, from: 'rgba(0,210,255,0.8)', to: 'rgba(255,0,170,0.8)', dir: 'diag' },
        { op: 'multiply', alpha: 0.3, from: 'rgba(30,20,90,0)', to: 'rgba(30,20,90,0.9)', dir: 'down' }
      ]
    },
    'vice-teal': {
      filter: 'contrast(1.1) saturate(1.18) hue-rotate(-14deg)',
      overlays: [
        { op: 'overlay', alpha: 0.5, from: 'rgba(255,150,90,0.75)', to: 'rgba(0,140,150,0.85)', dir: 'down' },
        { op: 'screen', alpha: 0.22, from: 'rgba(255,190,140,0.9)', to: 'rgba(255,190,140,0)', dir: 'down' }
      ]
    },
    'golden-hour': {
      filter: 'sepia(0.32) saturate(1.32) brightness(1.06) contrast(1.05)',
      overlays: [
        { op: 'screen', alpha: 0.4, from: 'rgba(255,180,70,0.9)', to: 'rgba(255,120,40,0)', dir: 'down' },
        { op: 'overlay', alpha: 0.35, from: 'rgba(255,200,110,0.7)', to: 'rgba(140,70,20,0.7)', dir: 'down' }
      ]
    },
    'noir': {
      filter: 'grayscale(1) contrast(1.28) brightness(0.98)',
      overlays: [
        { op: 'multiply', alpha: 0.25, from: 'rgba(0,0,0,0)', to: 'rgba(0,0,0,0.85)', dir: 'down' }
      ]
    },
    'vivid': {
      filter: 'saturate(1.62) contrast(1.12) brightness(1.02)',
      overlays: [
        { op: 'overlay', alpha: 0.28, from: 'rgba(255,120,60,0.65)', to: 'rgba(40,80,200,0.65)', dir: 'down' }
      ]
    }
  };

  var filterSupported = (function () {
    try {
      var c = document.createElement('canvas').getContext('2d');
      return typeof c.filter === 'string';
    } catch (e) { return false; }
  })();

  var grainTile = (function () {
    var size = 256;
    var c = document.createElement('canvas');
    c.width = size; c.height = size;
    var g = c.getContext('2d');
    var data = g.createImageData(size, size);
    for (var i = 0; i < data.data.length; i += 4) {
      var v = Math.floor(Math.random() * 256);
      data.data[i] = v; data.data[i + 1] = v; data.data[i + 2] = v;
      data.data[i + 3] = 255;
    }
    g.putImageData(data, 0, 0);
    return c;
  })();

  function sourceDims(source) {
    return {
      w: source.naturalWidth || source.width || 0,
      h: source.naturalHeight || source.height || 0
    };
  }

  function imageRect(W, H, source) {
    var dims = sourceDims(source || state.img);
    var scale = state.mode === 'blur'
      ? Math.min(W / dims.w, H / dims.h) * state.zoom
      : Math.max(W / dims.w, H / dims.h) * state.zoom;
    var w = dims.w * scale, h = dims.h * scale;
    return {
      x: (W - w) / 2 + state.offsetX * W,
      y: (H - h) / 2 + state.offsetY * H,
      w: w, h: h
    };
  }

  function movableRanges() {
    if (!state.img) return { x: 0, y: 0 };
    var rect = imageRect(state.width, state.height, state.img);
    var maxX = Math.max(0, (rect.w - state.width) / 2) / state.width;
    var maxY = Math.max(0, (rect.h - state.height) / 2) / state.height;
    if (state.mode === 'blur') {
      maxX = Math.max(maxX, 0.35);
      maxY = Math.max(maxY, 0.35);
    }
    return { x: maxX, y: maxY };
  }

  function clampOffsets(announce) {
    var ranges = movableRanges();
    var beforeX = state.offsetX, beforeY = state.offsetY;
    state.offsetX = Math.min(ranges.x, Math.max(-ranges.x, state.offsetX));
    state.offsetY = Math.min(ranges.y, Math.max(-ranges.y, state.offsetY));
    var hitEdge = Math.abs(beforeX - state.offsetX) > 0.0001 ||
      Math.abs(beforeY - state.offsetY) > 0.0001;
    if (announce && hitEdge && state.img) {
      var now = Date.now();
      if (now - state.edgeAnnouncedAt > 1800) {
        state.edgeAnnouncedAt = now;
        setStatus(msg.edge);
      }
    }
    return hitEdge;
  }

  function drawPlaceholder(ctx, W, H) {
    var sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#2b1055');
    sky.addColorStop(0.45, '#7597de');
    sky.addColorStop(0.72, '#ff7e5f');
    sky.addColorStop(1, '#feb47b');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    var sunR = Math.min(W, H) * 0.16;
    var sunX = W * 0.5, sunY = H * 0.62;
    var glow = ctx.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 3.2);
    glow.addColorStop(0, 'rgba(255,214,140,0.85)');
    glow.addColorStop(1, 'rgba(255,140,90,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();

    var seaY = H * 0.78;
    var sea = ctx.createLinearGradient(0, seaY, 0, H);
    sea.addColorStop(0, '#3a2a6b');
    sea.addColorStop(1, '#191233');
    ctx.fillStyle = sea;
    ctx.fillRect(0, seaY, W, H - seaY);
    ctx.fillStyle = 'rgba(255,190,120,0.35)';
    ctx.beginPath();
    ctx.moveTo(sunX - sunR * 0.5, seaY);
    ctx.lineTo(sunX + sunR * 0.5, seaY);
    ctx.lineTo(sunX + sunR * 1.1, H);
    ctx.lineTo(sunX - sunR * 1.1, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#14092e';
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var x = -W * 0.02;
    while (x < W * 1.02) {
      var bw = W * (0.03 + rnd() * 0.05);
      var bh = H * (0.08 + rnd() * 0.22);
      ctx.fillRect(x, seaY - bh, bw, bh);
      if (rnd() > 0.55) ctx.fillRect(x + bw * 0.35, seaY - bh - H * 0.03, bw * 0.3, H * 0.03);
      x += bw + W * 0.006;
    }
    ctx.strokeStyle = '#14092e';
    ctx.lineCap = 'round';
    [0.06, 0.94].forEach(function (fx) {
      var px = W * fx, py = seaY;
      var lean = fx < 0.5 ? 1 : -1;
      var topX = px + lean * W * 0.035, topY = py - H * 0.3;
      ctx.lineWidth = Math.max(2, W * 0.006);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.quadraticCurveTo(px + lean * W * 0.01, py - H * 0.18, topX, topY);
      ctx.stroke();
      ctx.lineWidth = Math.max(1.5, W * 0.004);
      for (var i = 0; i < 6; i++) {
        var ang = Math.PI * (0.08 + i * 0.17);
        ctx.beginPath();
        ctx.moveTo(topX, topY);
        ctx.quadraticCurveTo(
          topX + Math.cos(ang) * W * 0.05, topY - Math.sin(ang) * H * 0.05,
          topX + Math.cos(ang) * W * 0.085, topY - Math.sin(ang) * H * 0.02 + H * 0.035
        );
        ctx.stroke();
      }
    });
  }

  function drawBackdrop(ctx, W, H, source) {
    var dims = sourceDims(source);
    var aspectKey = Math.round((W / H) * 1000);
    var cache = state.backdropCache;
    if (!cache || cache.source !== source || cache.aspect !== aspectKey) {
      var small = document.createElement('canvas');
      var sw = Math.max(8, Math.round(160 * (W / H)));
      var sh = 160;
      if (W < H) { sw = 72; sh = Math.max(8, Math.round(72 * (H / W))); }
      small.width = sw; small.height = sh;
      var sg = small.getContext('2d');
      var s = Math.max(sw / dims.w, sh / dims.h);
      sg.drawImage(source, (sw - dims.w * s) / 2, (sh - dims.h * s) / 2, dims.w * s, dims.h * s);
      cache = state.backdropCache = { source: source, aspect: aspectKey, canvas: small };
    }
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
    if (filterSupported) ctx.filter = 'brightness(0.55) saturate(1.15)';
    ctx.drawImage(cache.canvas, 0, 0, W, H);
    ctx.restore();
    if (!filterSupported) {
      ctx.fillStyle = 'rgba(8,8,14,0.45)';
      ctx.fillRect(0, 0, W, H);
    }
  }

  function applyGradeOverlays(ctx, W, H) {
    var grade = GRADES[state.grade] || GRADES.original;
    if (state.grade === 'noir' && !filterSupported) {
      ctx.save();
      ctx.globalCompositeOperation = 'saturation';
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    grade.overlays.forEach(function (o) {
      var grad = o.dir === 'diag'
        ? ctx.createLinearGradient(0, 0, W, H)
        : ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, o.from);
      grad.addColorStop(1, o.to);
      ctx.save();
      ctx.globalCompositeOperation = o.op;
      ctx.globalAlpha = o.alpha;
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    });
  }

  function wrapCaption(ctx, text, maxW) {
    var words = text.split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    var lines = [''];
    words.forEach(function (word) {
      var candidate = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + word : word;
      if (ctx.measureText(candidate).width <= maxW || !lines[lines.length - 1]) {
        lines[lines.length - 1] = candidate;
      } else if (lines.length < 2) {
        lines.push(word);
      } else {
        lines[1] += ' ' + word;
      }
    });
    return lines;
  }

  function render(ctx, W, H, sourceOverride) {
    var source = sourceOverride || state.img;
    ctx.save();
    ctx.fillStyle = '#101014';
    ctx.fillRect(0, 0, W, H);
    var grade = GRADES[state.grade] || GRADES.original;

    if (!source) {
      if (filterSupported && grade.filter !== 'none') ctx.filter = grade.filter;
      drawPlaceholder(ctx, W, H);
      ctx.filter = 'none';
    } else {
      if (state.mode === 'blur') drawBackdrop(ctx, W, H, source);
      var rect = imageRect(W, H, source);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
      if (filterSupported && grade.filter !== 'none') ctx.filter = grade.filter;
      ctx.drawImage(source, rect.x, rect.y, rect.w, rect.h);
      ctx.restore();
    }

    applyGradeOverlays(ctx, W, H);

    if (state.vignette > 0) {
      var r = Math.sqrt(W * W + H * H) / 2;
      var vg = ctx.createRadialGradient(W / 2, H / 2, r * 0.45, W / 2, H / 2, r);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(0,0,0,' + (0.75 * state.vignette / 100).toFixed(3) + ')');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    }

    if (state.grain > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'overlay';
      ctx.globalAlpha = 0.38 * state.grain / 100;
      var pattern = ctx.createPattern(grainTile, 'repeat');
      if (pattern) {
        var tileScale = Math.max(0.5, H / 1440);
        if (typeof DOMMatrix !== 'undefined' && pattern.setTransform) {
          try { pattern.setTransform(new DOMMatrix().scale(tileScale)); } catch (e) { /* keep tile */ }
        }
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, W, H);
      }
      ctx.restore();
    }

    var barH = state.letterbox ? Math.round(H * 0.08) : 0;
    if (barH > 0) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, W, barH);
      ctx.fillRect(0, H - barH, W, barH);
    }

    var caption = state.caption.trim();
    if (caption) {
      var fontPx = Math.max(10, H * state.captionSize / 1000);
      var family = '"Manrope","Inter",ui-sans-serif,system-ui,sans-serif';
      var maxW = W * 0.92;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      function setFont(px) { ctx.font = '800 ' + px + 'px ' + family; }
      setFont(fontPx);
      var lines = wrapCaption(ctx, caption, maxW);
      var widest = Math.max.apply(null, lines.map(function (line) { return ctx.measureText(line).width; }));
      if (widest > maxW) {
        fontPx = fontPx * maxW / widest;
        setFont(fontPx);
        lines = wrapCaption(ctx, caption, maxW);
      }
      if (barH > 0 && lines.length === 1) {
        fontPx = Math.min(fontPx, barH * 0.52);
        setFont(fontPx);
      }
      var lineH = fontPx * 1.08;
      var blockH = lineH * lines.length;
      var firstBaseline;
      if (state.captionPos === 'top') {
        firstBaseline = barH > 0 && lines.length === 1
          ? barH / 2 + fontPx * 0.35
          : barH + fontPx * 1.25;
      } else {
        firstBaseline = barH > 0 && lines.length === 1
          ? H - barH / 2 + fontPx * 0.35
          : H - barH - fontPx * 0.55 - (blockH - lineH);
      }
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = fontPx * 0.18;
      ctx.shadowOffsetY = fontPx * 0.04;
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(1, fontPx / 7);
      ctx.strokeStyle = 'rgba(10,10,16,0.85)';
      ctx.fillStyle = '#ffffff';
      lines.forEach(function (line, i) {
        var y = firstBaseline + i * lineH;
        ctx.strokeText(line, W / 2, y);
        ctx.fillText(line, W / 2, y);
      });
      ctx.restore();
    }
    ctx.restore();
  }

  var rafPending = false;
  function drawPreview() {
    if (!canvas || !wrap || !previewCol) return;
    var wrapStyle = window.getComputedStyle(wrap);
    var extraW = parseFloat(wrapStyle.paddingLeft) + parseFloat(wrapStyle.paddingRight) +
      parseFloat(wrapStyle.borderLeftWidth) + parseFloat(wrapStyle.borderRightWidth);
    var availW = Math.max(160, previewCol.clientWidth - extraW);
    var maxH = window.innerWidth <= 640 ? 560 : 648;
    var aspect = state.width / state.height;
    var cssW = Math.min(availW, maxH * aspect);
    var cssH = cssW / aspect;
    if (cssH > maxH) { cssH = maxH; cssW = cssH * aspect; }
    wrap.style.width = Math.round(cssW + extraW) + 'px';
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.width = Math.round(cssW) + 'px';
    canvas.style.height = Math.round(cssH) + 'px';
    render(canvas.getContext('2d'), canvas.width, canvas.height, state.previewImg || state.img);
  }
  function scheduleDraw() {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(function () {
      rafPending = false;
      drawPreview();
    });
  }

  function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, function (_, key) {
      return values[key] != null ? values[key] : '';
    });
  }

  function isolateDims(text) {
    return String(text).replace(/(\d+) × (\d+)/g, '\u2066$1 × $2\u2069');
  }
  function setStatus(text, isError) {
    text = isolateDims(text);
    if (!status) return;
    status.classList.toggle('is-error', !!isError);
    status.textContent = '';
    window.requestAnimationFrame(function () { status.textContent = text; });
    if (alertBox) {
      alertBox.textContent = '';
      if (isError) {
        window.requestAnimationFrame(function () { alertBox.textContent = text; });
      }
    }
  }

  function isSmallSource() {
    return !!state.img && (state.sourceW < state.width || state.sourceH < state.height);
  }
  function isLargeSource() {
    return !!state.img && (state.sourceW > 8000 || state.sourceH > 8000 ||
      state.sourceW * state.sourceH > 50000000);
  }

  function updateQualityNote() {
    if (!downloadNote || !state.img) return;
    var text = fill(msg.quality, {
      sw: state.sourceW, sh: state.sourceH, w: state.width, h: state.height
    });
    if (isSmallSource()) text += ' ' + msg.small;
    if (isLargeSource()) text += ' ' + msg.large;
    downloadNote.textContent = isolateDims(text);
    downloadNote.classList.toggle('is-warning', isSmallSource() || isLargeSource());
  }

  function updateStateUI() {
    var hasImage = !!state.img;
    root.classList.toggle('has-image', hasImage);
    root.classList.toggle('is-exporting', state.exporting);
    if (chooseBtn) chooseBtn.textContent = hasImage ? labels.replace : labels.choose;
    if (dropTitle) dropTitle.textContent = hasImage ? labels.loadedTitle : labels.dropTitle;
    if (badge) badge.hidden = hasImage;
    if (sizeBadge) sizeBadge.textContent = state.width + ' × ' + state.height;
    if (resetBtn) resetBtn.disabled = !hasImage;
    downloadBtns.forEach(function (btn) {
      btn.disabled = !hasImage || state.exporting;
      btn.setAttribute('aria-busy', state.exporting ? 'true' : 'false');
      var size = btn.querySelector('.wm-download-size');
      if (size) size.textContent = state.width + ' × ' + state.height;
    });
    var ranges = movableRanges();
    var movable = hasImage && (ranges.x > 0.0001 || ranges.y > 0.0001);
    if (hint) hint.textContent = !hasImage ? labels.hintEmpty : (movable ? labels.hintLoaded : labels.hintZoom);
    if (canvas) {
      canvas.setAttribute('aria-label', hasImage ? labels.ariaLoaded : labels.ariaEmpty);
      canvas.style.cursor = movable ? 'grab' : 'default';
      canvas.style.touchAction = hasImage ? 'none' : 'pan-y';
    }
    updateQualityNote();
  }

  function makePreviewCopy(source) {
    var dims = sourceDims(source);
    var longest = Math.max(dims.w, dims.h);
    if (!longest || longest <= 2048) return source;
    var scale = 2048 / longest;
    var copy = document.createElement('canvas');
    copy.width = Math.max(1, Math.round(dims.w * scale));
    copy.height = Math.max(1, Math.round(dims.h * scale));
    var g = copy.getContext('2d');
    g.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in g) g.imageSmoothingQuality = 'high';
    g.drawImage(source, 0, 0, copy.width, copy.height);
    return copy;
  }

  function decodeFile(file) {
    if (window.createImageBitmap) {
      return window.createImageBitmap(file, { imageOrientation: 'from-image' })
        .catch(function () { return window.createImageBitmap(file); });
    }
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () { img._objectUrl = url; resolve(img); };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('decode')); };
      img.src = url;
    });
  }

  function loadFile(file, extraCount) {
    if (!file) return;
    if (file.type && file.type.indexOf('image/') !== 0) {
      setStatus(msg.error, true);
      return;
    }
    var token = ++state.loadToken;
    decodeFile(file).then(function (img) {
      if (token !== state.loadToken) {
        if (img && img.close) img.close();
        if (img && img._objectUrl) URL.revokeObjectURL(img._objectUrl);
        return;
      }
      var dims = sourceDims(img);
      if (!dims.w || !dims.h) throw new Error('empty image');
      if (state.img && state.img.close) state.img.close();
      if (state.imgUrl) URL.revokeObjectURL(state.imgUrl);
      state.img = img;
      state.imgUrl = img._objectUrl || null;
      state.sourceW = dims.w;
      state.sourceH = dims.h;
      state.previewImg = makePreviewCopy(img);
      state.backdropCache = null;
      state.offsetX = 0;
      state.offsetY = 0;
      state.zoom = 1;
      if (zoomInput) zoomInput.value = '100';
      updateOutputs();
      updateStateUI();
      drawPreview();
      var loadedText = fill(msg.loaded, { w: dims.w, h: dims.h });
      if (isSmallSource()) loadedText += ' ' + msg.small;
      if (extraCount > 0) loadedText += ' ' + msg.multi;
      setStatus(loadedText);
    }).catch(function () {
      if (token === state.loadToken) setStatus(msg.error, true);
    });
  }

  function handleFiles(files) {
    if (!files || !files.length) return;
    loadFile(files[0], files.length - 1);
  }

  if (chooseBtn && fileInput) {
    chooseBtn.addEventListener('click', function () { fileInput.click(); });
    fileInput.addEventListener('change', function () {
      handleFiles(fileInput.files);
      fileInput.value = '';
    });
  }

  var dragDepth = 0;
  function hasFiles(e) {
    return e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') !== -1;
  }
  function setDragState(on) {
    root.classList.toggle('is-drag', on);
    if (dropzone) dropzone.classList.toggle('is-drag', on);
    if (wrap) wrap.classList.toggle('is-drag', on);
  }
  window.addEventListener('dragenter', function (e) {
    if (!hasFiles(e)) return;
    e.preventDefault();
    dragDepth += 1;
    setDragState(true);
  });
  window.addEventListener('dragover', function (e) {
    if (!hasFiles(e)) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    setDragState(true);
  });
  window.addEventListener('dragleave', function (e) {
    if (!hasFiles(e)) return;
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) setDragState(false);
  });
  window.addEventListener('drop', function (e) {
    if (!hasFiles(e) && !(e.dataTransfer && e.dataTransfer.types &&
        Array.prototype.indexOf.call(e.dataTransfer.types, 'text/uri-list') !== -1)) return;
    e.preventDefault();
    dragDepth = 0;
    setDragState(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length) {
      handleFiles(e.dataTransfer.files);
    } else {
      setStatus(msg.url, true);
    }
  });

  document.addEventListener('paste', function (e) {
    var target = e.target;
    if (target && target.closest && target.closest('input, textarea, select, [contenteditable]')) return;
    var items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (var i = 0; i < items.length; i++) {
      if (items[i].type && items[i].type.indexOf('image/') === 0) {
        e.preventDefault();
        loadFile(items[i].getAsFile(), 0);
        return;
      }
    }
  });

  var pointers = new Map();
  var pinch = null;
  var lastPoint = null;
  function pointerDistance(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }
  function pointerMidpoint(a, b) {
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }
  if (canvas) {
    canvas.addEventListener('pointerdown', function (e) {
      if (!state.img) return;
      e.preventDefault();
      canvas.focus({ preventScroll: true });
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ }
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        lastPoint = { x: e.clientX, y: e.clientY };
        canvas.style.cursor = 'grabbing';
      } else if (pointers.size === 2) {
        var pts = Array.from(pointers.values());
        pinch = {
          distance: pointerDistance(pts[0], pts[1]),
          midpoint: pointerMidpoint(pts[0], pts[1]),
          zoom: state.zoom,
          offsetX: state.offsetX,
          offsetY: state.offsetY
        };
      }
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!state.img || !pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      var rect = canvas.getBoundingClientRect();
      if (pointers.size === 1 && lastPoint) {
        state.offsetX += (e.clientX - lastPoint.x) / rect.width;
        state.offsetY += (e.clientY - lastPoint.y) / rect.height;
        lastPoint = { x: e.clientX, y: e.clientY };
        clampOffsets(false);
        scheduleDraw();
      } else if (pointers.size === 2 && pinch) {
        var pts = Array.from(pointers.values());
        var distance = pointerDistance(pts[0], pts[1]);
        var midpoint = pointerMidpoint(pts[0], pts[1]);
        if (pinch.distance > 0) {
          state.zoom = Math.min(3, Math.max(1, pinch.zoom * distance / pinch.distance));
          if (zoomInput) zoomInput.value = String(Math.round(state.zoom * 100));
        }
        state.offsetX = pinch.offsetX + (midpoint.x - pinch.midpoint.x) / rect.width;
        state.offsetY = pinch.offsetY + (midpoint.y - pinch.midpoint.y) / rect.height;
        clampOffsets(false);
        updateOutputs();
        updateStateUI();
        scheduleDraw();
      }
    });
    function endPointer(e) {
      pointers.delete(e.pointerId);
      pinch = null;
      if (pointers.size === 1) {
        var remaining = Array.from(pointers.values())[0];
        lastPoint = { x: remaining.x, y: remaining.y };
      } else {
        lastPoint = null;
        updateStateUI();
      }
    }
    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);

    canvas.addEventListener('keydown', function (e) {
      if (!state.img) return;
      var step = e.shiftKey ? 0.05 : 0.01;
      var handled = true;
      if (e.key === 'ArrowLeft') state.offsetX -= step;
      else if (e.key === 'ArrowRight') state.offsetX += step;
      else if (e.key === 'ArrowUp') state.offsetY -= step;
      else if (e.key === 'ArrowDown') state.offsetY += step;
      else if (e.key === '+' || e.key === '=') state.zoom = Math.min(3, state.zoom + 0.1);
      else if (e.key === '-' || e.key === '_') state.zoom = Math.max(1, state.zoom - 0.1);
      else if (e.key === '0' || e.key === 'Home') {
        state.offsetX = 0; state.offsetY = 0; state.zoom = 1;
      } else handled = false;
      if (handled) {
        e.preventDefault();
        if (zoomInput) zoomInput.value = String(Math.round(state.zoom * 100));
        clampOffsets(true);
        updateOutputs();
        updateStateUI();
        scheduleDraw();
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state.offsetX = 0;
      state.offsetY = 0;
      state.zoom = 1;
      if (zoomInput) zoomInput.value = '100';
      updateOutputs();
      updateStateUI();
      drawPreview();
      if (canvas) canvas.focus({ preventScroll: true });
    });
  }

  function pressGroup(selector, active) {
    root.querySelectorAll(selector).forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn === active ? 'true' : 'false');
    });
  }

  root.querySelectorAll('[data-preset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.preset = btn.getAttribute('data-preset');
      state.width = parseInt(btn.getAttribute('data-width') || btn.getAttribute('data-w'), 10);
      state.height = parseInt(btn.getAttribute('data-height') || btn.getAttribute('data-h'), 10);
      pressGroup('[data-preset]', btn);
      clampOffsets(false);
      updateStateUI();
      drawPreview();
    });
  });

  root.querySelectorAll('[data-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.mode = btn.getAttribute('data-mode');
      pressGroup('[data-mode]', btn);
      clampOffsets(false);
      updateStateUI();
      drawPreview();
    });
  });

  root.querySelectorAll('[data-grade]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.grade = btn.getAttribute('data-grade');
      pressGroup('[data-grade]', btn);
      drawPreview();
    });
  });

  root.querySelectorAll('[data-caption-pos]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.captionPos = btn.getAttribute('data-caption-pos');
      pressGroup('[data-caption-pos]', btn);
      drawPreview();
    });
  });

  function setRangeProgress(input) {
    if (!input) return;
    var min = parseFloat(input.min || '0');
    var max = parseFloat(input.max || '100');
    var value = parseFloat(input.value || '0');
    var pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
    input.style.setProperty('--wm-range-progress', pct + '%');
  }

  function formatPercent(value, decimals) {
    try {
      return new Intl.NumberFormat(lang, {
        style: 'percent',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }).format(value);
    } catch (e) {
      return Math.round(value * 100) + '%';
    }
  }

  function updateOutputs() {
    [zoomInput, vignetteInput, grainInput, captionSizeInput].forEach(setRangeProgress);
    var zoomOut = $('wm-zoom-out');
    var vigOut = $('wm-vignette-out');
    var grainOut = $('wm-grain-out');
    var capOut = $('wm-caption-size-out');
    if (zoomOut) zoomOut.textContent = formatPercent(state.zoom, 0);
    if (vigOut) vigOut.textContent = formatPercent(state.vignette / 100, 0);
    if (grainOut) grainOut.textContent = formatPercent(state.grain / 100, 0);
    if (capOut) capOut.textContent = formatPercent(state.captionSize / 1000, 1);
    if (captionCount && captionInput) {
      captionCount.textContent = captionInput.value.length + '/80';
    }
  }

  if (zoomInput) {
    zoomInput.addEventListener('input', function () {
      state.zoom = parseInt(zoomInput.value, 10) / 100;
      clampOffsets(false);
      updateOutputs();
      updateStateUI();
      scheduleDraw();
    });
  }
  if (vignetteInput) {
    vignetteInput.addEventListener('input', function () {
      state.vignette = parseInt(vignetteInput.value, 10);
      updateOutputs();
      scheduleDraw();
    });
  }
  if (grainInput) {
    grainInput.addEventListener('input', function () {
      state.grain = parseInt(grainInput.value, 10);
      updateOutputs();
      scheduleDraw();
    });
  }
  if (letterboxInput) {
    letterboxInput.addEventListener('change', function () {
      state.letterbox = letterboxInput.checked;
      drawPreview();
    });
  }
  if (captionInput) {
    captionInput.addEventListener('input', function () {
      state.caption = captionInput.value;
      updateOutputs();
      scheduleDraw();
    });
  }
  if (captionSizeInput) {
    captionSizeInput.addEventListener('input', function () {
      state.captionSize = parseInt(captionSizeInput.value, 10);
      updateOutputs();
      scheduleDraw();
    });
  }

  function exportImage(format) {
    if (!state.img || state.exporting) return;
    state.exporting = true;
    updateStateUI();
    setStatus(msg.preparing);
    window.requestAnimationFrame(function () {
      window.setTimeout(function () {
        var out = document.createElement('canvas');
        out.width = state.width;
        out.height = state.height;
        try {
          render(out.getContext('2d'), state.width, state.height, state.img);
        } catch (e) {
          state.exporting = false;
          updateStateUI();
          setStatus(msg.exportError, true);
          return;
        }
        var done = function (blob) {
          state.exporting = false;
          updateStateUI();
          if (!blob) {
            setStatus(msg.exportError, true);
            return;
          }
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = filePrefix + '-' + state.preset + '-' + state.grade + '-' +
            state.width + 'x' + state.height + '.' + format;
          document.body.appendChild(a);
          a.click();
          a.remove();
          window.setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
          setStatus(msg.exported);
        };
        if (out.toBlob) {
          out.toBlob(done, 'image/' + format, format === 'jpeg' ? 0.92 : undefined);
        } else {
          try {
            var dataUrl = out.toDataURL('image/' + format, format === 'jpeg' ? 0.92 : undefined);
            fetch(dataUrl).then(function (r) { return r.blob(); }).then(done).catch(function () { done(null); });
          } catch (e) { done(null); }
        }
      }, 30);
    });
  }

  downloadBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      exportImage(btn.getAttribute('data-download'));
    });
  });

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(drawPreview, 120);
  });

  updateOutputs();
  updateStateUI();
  drawPreview();
})();
