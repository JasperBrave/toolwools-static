// header.js — sticky header shadow, mobile nav, Ctrl/Cmd+K search focus.
// Mirrors src/components/site/site-header.tsx behaviour without React.
(function () {
  // Scroll elevation.
  var bar = document.querySelector("[data-header-bar]");
  function onScroll() {
    if (bar) bar.classList.toggle("scrolled", window.scrollY > 4);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav: Escape closes and returns focus to the toggle.
  var toggle = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-mobile-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.hidden;
      nav.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      if (open) {
        var first = nav.querySelector("a, input, button");
        if (first) first.focus();
      }
    });
    // Phase 4 (G-25): focus trap — while the menu is open, Tab /
    // Shift+Tab cycle within the menu instead of walking into the
    // background content. (Escape + focus-return already worked.)
    nav.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || nav.hidden) return;
      var focusables = [];
      nav.querySelectorAll("a, input, button").forEach(function (el) {
        if (el.offsetParent !== null && !el.disabled) focusables.push(el);
      });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !nav.hidden) {
        nav.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Ouvrir le menu");
        toggle.focus();
      }
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Ouvrir le menu");
      });
    });
  }

  // Ctrl/Cmd+K focuses the header search from anywhere.
  // Phase 4 fix: the desktop search is hidden below 1280px (the mobile
  // nav holds the search there), so the first [data-header-search-input]
  // in DOM order is invisible at mobile widths and focus() on it is a
  // no-op. Focus the VISIBLE input instead; if it lives in the closed
  // mobile nav, open the nav first (mirrors the homepage inline handler).
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      var desktop = null, mobile = null;
      document.querySelectorAll("[data-header-search-input]").forEach(function (input) {
        if (input.closest("[data-mobile-nav]")) { mobile = input; }
        else if (input.offsetParent !== null) { desktop = input; }
      });
      var navOpen = nav && !nav.hidden;
      var target = (navOpen && mobile) ? mobile : (desktop || mobile);
      if (target) {
        e.preventDefault();
        if (target === mobile && nav && nav.hidden) {
          nav.hidden = false;
          if (toggle) { toggle.setAttribute("aria-expanded", "true"); toggle.setAttribute("aria-label", "Fermer le menu"); }
        }
        target.focus();
      }
    }
  });

  // Language menu: close on Escape or on an outside click.
  document.querySelectorAll(".lang-menu").forEach(function (menu) {
    var summary = menu.querySelector("summary");
    document.addEventListener("click", function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.open) { menu.open = false; if (summary) summary.focus(); }
    });
  });
})();
