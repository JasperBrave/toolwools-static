// Consent-gated analytics (B5 decision). GA4 (G-FXX0Z11D8D) loads ONLY after
// the visitor accepts in the consent banner. Choice is stored in
// localStorage ("tw-consent": "granted" | "denied"). No choice yet means no
// analytics and a visible banner on first visit. Re-openable from the footer
// "إعدادات ملفات تعريف الارتباط" button on every page.
(function () {
  var KEY = "tw-consent";
  var GA_ID = "G-FXX0Z11D8D";
  var loaded = false;
  function stored() { try { return window.localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { window.localStorage.setItem(KEY, v); } catch (e) { /* private mode */ } }
  function loadGa() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
  }
  function banner() { return document.querySelector("[data-consent-banner]"); }
  function show() { var b = banner(); if (b) b.hidden = false; }
  function hide() { var b = banner(); if (b) b.hidden = true; }
  var choice = stored();
  if (choice === "granted") loadGa();
  else if (!choice) {
    // Worker C iter2: the fixed banner (181px at 375px) covered the hero
    // proof strip on first paint. Delay the first show so the hero is
    // visible on load; first scroll shows it immediately instead.
    // Re-opening from the footer إعدادات ملفات تعريف الارتباط button stays instant.
    var shown = false;
    var showSoon = function () { if (!shown) { shown = true; show(); } };
    window.setTimeout(showSoon, 1800); // Phase 5 (F-17) REVERTED by coordinator 30 Nov 2026: 3000 ms timer measured worse no-interaction LCP (banner <p> 37002 > H1 22055, still wins LCP at 3364 ms vs ~2100 ms at 1800 ms); delay only postpones LCP, never changes the element
    window.addEventListener("scroll", showSoon, { once: true, passive: true });
  }
  document.querySelectorAll("[data-consent-accept]").forEach(function (btn) {
    btn.addEventListener("click", function () { save("granted"); loadGa(); hide(); });
  });
  document.querySelectorAll("[data-consent-decline]").forEach(function (btn) {
    btn.addEventListener("click", function () { save("denied"); hide(); });
  });
  document.querySelectorAll("[data-consent-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      show();
      var b = banner();
      if (b) { var f = b.querySelector("[data-consent-accept]"); if (f) f.focus(); }
    });
  });
})();

/* Back-to-top (C-20, 6 Dec 2026). String-free: the label lives in the HTML aria-label. */
(function () {
  var btn = document.getElementById("back-to-top");
  if (!btn) return;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function footerInView() {
    var ft = document.querySelector("footer.site-footer");
    return !!(ft && ft.getBoundingClientRect().top < window.innerHeight);
  }
  function consentVisible() {
    var cb = document.querySelector("[data-consent-banner]");
    return !!(cb && !cb.hidden);
  }
  function sync() {
    var show = window.scrollY > 600 && !footerInView() && !consentVisible();
    btn.classList.toggle("show", show);
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; sync(); });
  }
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
  var cb0 = document.querySelector("[data-consent-banner]");
  if (cb0 && window.MutationObserver) {
    new MutationObserver(sync).observe(cb0, { attributes: true, attributeFilter: ["hidden"] });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", sync);
  btn.hidden = false;
  sync();
})();
