/* ToolWools GTA 6 Wallpaper Maker (13 Dec 2026).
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
  var dropzone = $('wm-dropzone');
  var fileInput = $('wm-file');
  var chooseBtn = $('wm-choose');
  var status = $('wm-status');
  var badge = $('wm-placeholder-badge');
  var downloadNote = $('wm-download-note');
  var btnPng = $('wm-download-png');
  var btnJpg = $('wm-download-jpg');
  var zoomInput = $('wm-zoom');
  var vignetteInput = $('wm-vignette');
  var grainInput = $('wm-grain');
  var letterboxInput = $('wm-letterbox');
  var captionInput = $('wm-caption');
  var captionSizeInput = $('wm-caption-size');

  var msg = {
    loaded: root.getAttribute('data-msg-loaded') || 'Image loaded.',
    error: root.getAttribute('data-msg-error') || 'That file could not be read as an image.',
    exported: root.getAttribute('data-msg-exported') || 'Your wallpaper is ready.',
    needImage: root.getAttribute('data-msg-need-image') || 'Add an image first.'
  };
  var filePrefix = root.getAttribute('data-file-prefix') || 'gta6-wallpaper';

  var state = {
    img: null,
    imgUrl: null,
    preset: 'desktop-4k',
    width: 3840,
    height: 2160,
    mode: 'fill',
    grade: 'original',
    zoom: 1,
    offsetX: 0, /* fraction of frame width, 0 = centred */
    offsetY: 0, /* fraction of frame height, 0 = centred */
    vignette: 35,
    grain: 15,
    letterbox: false,
    caption: '',
    captionSize: 45, /* per mille of frame height */
    captionPos: 'bottom'
  };

  /* ---------- Cinematic grades ----------
     filter: canvas ctx.filter string (ignored where unsupported).
     overlays: gradient washes drawn over the image, so every grade still
     changes the picture on browsers without ctx.filter. */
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

  /* Pre-generated film grain tile, tiled over the frame at export scale. */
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

  function clampOffsets() {
    if (!state.img) { state.offsetX = 0; state.offsetY = 0; return; }
    var rect = imageRect(state.width, state.height);
    var maxX = Math.max(0, (rect.w - state.width) / 2) / state.width;
    var maxY = Math.max(0, (rect.h - state.height) / 2) / state.height;
    if (state.mode === 'blur') {
      /* The sharp image may move inside the backdrop, but keep some of it
         on frame at all times. */
      maxX = Math.max(maxX, 0.35);
      maxY = Math.max(maxY, 0.35);
    }
    state.offsetX = Math.min(maxX, Math.max(-maxX, state.offsetX));
    state.offsetY = Math.min(maxY, Math.max(-maxY, state.offsetY));
  }

  function imageRect(W, H) {
    var iw = state.img.naturalWidth, ih = state.img.naturalHeight;
    var scale = state.mode === 'blur'
      ? Math.min(W / iw, H / ih) * state.zoom
      : Math.max(W / iw, H / ih) * state.zoom;
    var w = iw * scale, h = ih * scale;
    return {
      x: (W - w) / 2 + state.offsetX * W,
      y: (H - h) / 2 + state.offsetY * H,
      w: w, h: h
    };
  }

  /* Drawn sunset placeholder so format and grade controls preview something
     before an upload. Deterministic skyline, no external artwork. */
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

    /* Sea band with a light path under the sun. */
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

    /* Skyline silhouette along the shore. */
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
    /* Palm silhouettes at the edges. */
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

  function drawBackdrop(ctx, W, H) {
    /* Blurred, darkened, scaled-to-fill copy of the image. Downscale then
       upscale for a blur that also works without ctx.filter. */
    var small = document.createElement('canvas');
    var sw = Math.max(8, Math.round(W / 24));
    var sh = Math.max(8, Math.round(H / 24));
    small.width = sw; small.height = sh;
    var sg = small.getContext('2d');
    var iw = state.img.naturalWidth, ih = state.img.naturalHeight;
    var s = Math.max(sw / iw, sh / ih);
    sg.drawImage(state.img, (sw - iw * s) / 2, (sh - ih * s) / 2, iw * s, ih * s);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
    if (filterSupported) ctx.filter = 'brightness(0.55) saturate(1.15)';
    ctx.drawImage(small, 0, 0, W, H);
    ctx.restore();
    if (!filterSupported) {
      ctx.fillStyle = 'rgba(8,8,14,0.45)';
      ctx.fillRect(0, 0, W, H);
    }
  }

  function applyGradeOverlays(ctx, W, H) {
    var grade = GRADES[state.grade] || GRADES.original;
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

  function render(ctx, W, H) {
    ctx.save();
    ctx.fillStyle = '#101014';
    ctx.fillRect(0, 0, W, H);

    var grade = GRADES[state.grade] || GRADES.original;

    if (!state.img) {
      if (filterSupported && grade.filter !== 'none') ctx.filter = grade.filter;
      drawPlaceholder(ctx, W, H);
      ctx.filter = 'none';
    } else {
      if (state.mode === 'blur') drawBackdrop(ctx, W, H);
      var rect = imageRect(W, H);
      ctx.save();
      if (filterSupported && grade.filter !== 'none') ctx.filter = grade.filter;
      ctx.drawImage(state.img, rect.x, rect.y, rect.w, rect.h);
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
        /* Scale the tile with the frame so preview and export match. */
        var tileScale = Math.max(1, Math.round(W / 1280));
        if (typeof DOMMatrix !== 'undefined' && pattern.setTransform) {
          try { pattern.setTransform(new DOMMatrix().scale(tileScale)); } catch (e) { /* keep 1:1 tile */ }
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
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.font = '800 ' + fontPx + 'px ' + family;
      var maxW = W * 0.92;
      var measured = ctx.measureText(caption).width;
      if (measured > maxW) {
        fontPx = fontPx * maxW / measured;
        ctx.font = '800 ' + fontPx + 'px ' + family;
      }
      var y = state.captionPos === 'top'
        ? barH + fontPx * 1.35
        : H - barH - fontPx * 0.55;
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = fontPx * 0.18;
      ctx.shadowOffsetY = fontPx * 0.04;
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(1, fontPx / 7);
      ctx.strokeStyle = 'rgba(10,10,16,0.85)';
      ctx.strokeText(caption, W / 2, y);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(caption, W / 2, y);
      ctx.restore();
    }

    ctx.restore();
  }

  /* ---------- Preview sizing ---------- */
  var rafPending = false;
  function drawPreview() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () {
      rafPending = false;
      var availW = Math.max(240, wrap.clientWidth - 2);
      var maxH = Math.min(680, Math.max(320, window.innerHeight * 0.72));
      var aspect = state.width / state.height;
      var cssW = availW;
      var cssH = cssW / aspect;
      if (cssH > maxH) { cssH = maxH; cssW = cssH * aspect; }
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = Math.round(cssW) + 'px';
      canvas.style.height = Math.round(cssH) + 'px';
      render(canvas.getContext('2d'), canvas.width, canvas.height);
    });
  }

  /* ---------- Image loading ---------- */
  function setStatus(text) { status.textContent = text; }

  function loadFile(file) {
    if (!file) return;
    if (file.type && file.type.indexOf('image/') !== 0) {
      setStatus(msg.error);
      return;
    }
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      if (state.imgUrl) URL.revokeObjectURL(state.imgUrl);
      state.img = img;
      state.imgUrl = url;
      state.offsetX = 0;
      state.offsetY = 0;
      state.zoom = 1;
      zoomInput.value = '100';
      updateOutputs();
      btnPng.disabled = false;
      btnJpg.disabled = false;
      if (badge) badge.hidden = true;
      if (downloadNote) downloadNote.hidden = true;
      setStatus(msg.loaded
        .replace('{w}', String(img.naturalWidth))
        .replace('{h}', String(img.naturalHeight)));
      drawPreview();
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      setStatus(msg.error);
    };
    img.src = url;
  }

  chooseBtn.addEventListener('click', function () { fileInput.click(); });
  fileInput.addEventListener('change', function () {
    if (fileInput.files && fileInput.files[0]) loadFile(fileInput.files[0]);
    fileInput.value = '';
  });

  ['dragenter', 'dragover'].forEach(function (type) {
    dropzone.addEventListener(type, function (e) {
      e.preventDefault();
      dropzone.classList.add('is-drag');
    });
    wrap.addEventListener(type, function (e) {
      e.preventDefault();
      dropzone.classList.add('is-drag');
    });
  });
  ['dragleave', 'drop'].forEach(function (type) {
    dropzone.addEventListener(type, function (e) {
      e.preventDefault();
      dropzone.classList.remove('is-drag');
    });
    wrap.addEventListener(type, function (e) {
      e.preventDefault();
      dropzone.classList.remove('is-drag');
    });
  });
  function onDrop(e) {
    var files = e.dataTransfer && e.dataTransfer.files;
    if (files && files[0]) loadFile(files[0]);
  }
  dropzone.addEventListener('drop', onDrop);
  wrap.addEventListener('drop', onDrop);

  document.addEventListener('paste', function (e) {
    var items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (var i = 0; i < items.length; i++) {
      if (items[i].type && items[i].type.indexOf('image/') === 0) {
        var file = items[i].getAsFile();
        if (file) { loadFile(file); e.preventDefault(); }
        return;
      }
    }
  });

  /* ---------- Drag to reposition ---------- */
  var drag = null;
  canvas.addEventListener('pointerdown', function (e) {
    if (!state.img) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add('is-dragging');
    e.preventDefault();
  });
  canvas.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    state.offsetX += (e.clientX - drag.x) / rect.width;
    state.offsetY += (e.clientY - drag.y) / rect.height;
    drag.x = e.clientX;
    drag.y = e.clientY;
    clampOffsets();
    drawPreview();
  });
  function endDrag(e) {
    if (drag && e.pointerId === drag.id) {
      drag = null;
      canvas.classList.remove('is-dragging');
    }
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  canvas.addEventListener('keydown', function (e) {
    if (!state.img) return;
    var step = e.shiftKey ? 0.05 : 0.01;
    var handled = true;
    if (e.key === 'ArrowLeft') state.offsetX -= step;
    else if (e.key === 'ArrowRight') state.offsetX += step;
    else if (e.key === 'ArrowUp') state.offsetY -= step;
    else if (e.key === 'ArrowDown') state.offsetY += step;
    else handled = false;
    if (handled) {
      e.preventDefault();
      clampOffsets();
      drawPreview();
    }
  });

  /* ---------- Controls ---------- */
  function pressGroup(selector, activeBtn) {
    var buttons = root.querySelectorAll(selector);
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', buttons[i] === activeBtn ? 'true' : 'false');
    }
  }

  root.querySelectorAll('[data-preset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.preset = btn.getAttribute('data-preset');
      state.width = parseInt(btn.getAttribute('data-w'), 10);
      state.height = parseInt(btn.getAttribute('data-h'), 10);
      pressGroup('[data-preset]', btn);
      clampOffsets();
      drawPreview();
    });
  });

  root.querySelectorAll('[data-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.mode = btn.getAttribute('data-mode');
      pressGroup('[data-mode]', btn);
      clampOffsets();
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

  function updateOutputs() {
    $('wm-zoom-out').textContent = zoomInput.value + '%';
    $('wm-vignette-out').textContent = vignetteInput.value;
    $('wm-grain-out').textContent = grainInput.value;
    $('wm-caption-size-out').textContent = captionSizeInput.value;
  }

  zoomInput.addEventListener('input', function () {
    state.zoom = parseInt(zoomInput.value, 10) / 100;
    updateOutputs();
    clampOffsets();
    drawPreview();
  });
  vignetteInput.addEventListener('input', function () {
    state.vignette = parseInt(vignetteInput.value, 10);
    updateOutputs();
    drawPreview();
  });
  grainInput.addEventListener('input', function () {
    state.grain = parseInt(grainInput.value, 10);
    updateOutputs();
    drawPreview();
  });
  letterboxInput.addEventListener('change', function () {
    state.letterbox = letterboxInput.checked;
    drawPreview();
  });
  captionInput.addEventListener('input', function () {
    state.caption = captionInput.value;
    drawPreview();
  });
  captionSizeInput.addEventListener('input', function () {
    state.captionSize = parseInt(captionSizeInput.value, 10);
    updateOutputs();
    drawPreview();
  });

  /* ---------- Export ---------- */
  function exportImage(type) {
    if (!state.img) { setStatus(msg.needImage); return; }
    var out = document.createElement('canvas');
    out.width = state.width;
    out.height = state.height;
    render(out.getContext('2d'), out.width, out.height);
    var ext = type === 'image/png' ? 'png' : 'jpg';
    var filename = filePrefix + '-' + state.preset + '.' + ext;
    function done(blob) {
      if (!blob) { setStatus(msg.error); return; }
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      setStatus(msg.exported);
    }
    if (out.toBlob) {
      out.toBlob(done, type, type === 'image/jpeg' ? 0.92 : undefined);
    } else {
      /* Very old browsers: fall back to a data URL download. */
      var a = document.createElement('a');
      a.href = out.toDataURL(type, 0.92);
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setStatus(msg.exported);
    }
  }
  btnPng.addEventListener('click', function () { exportImage('image/png'); });
  btnJpg.addEventListener('click', function () { exportImage('image/jpeg'); });

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawPreview, 120);
  });

  updateOutputs();
  drawPreview();
})();
