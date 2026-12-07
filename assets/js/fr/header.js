// header.js — sticky header shadow, mobile nav, Ctrl/Cmd+K search focus.
// Mirrors src/components/site/site-header.tsx behaviour without React.
(function () {
  // Scroll elevation.
  var bar = document.querySelector("[data-header-bar]");
  // Audit #6 F6-P1-2 (7 Dec 2026): the header element the menu-open class
  // pins while the menu is open (bar itself is the inner div on tool pages).
  var headerEl = bar ? bar.closest(".site-header") : null;
  function onScroll() {
    if (bar) bar.classList.toggle("scrolled", window.scrollY > 4);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav: Escape closes and returns focus to the toggle.
  var toggle = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-mobile-nav]");
  // Nav fix N1/N2 (6 Dec 2026): one setMenu for every open/close path.
  // Audit #5 F-P1-3 (7 Dec 2026): every focus call here uses preventScroll —
  // focusing the first nav element scrolled the page to the top on open.
  // Locks body + documentElement scroll while the menu is open (mirrors the
  // homepage inline handler, which locks body only; locking the root too
  // keeps programmatic scrolls from moving the page behind the menu), and
  // swaps the toggle icon to an X while open (stores the original first).
  var menuIcon = toggle ? toggle.innerHTML : "";
  var closeIcon = '<svg class="icon icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  function setMenu(open) {
    if (!toggle || !nav) return;
    nav.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    toggle.innerHTML = open ? closeIcon : menuIcon;
    document.body.style.overflow = open ? "hidden" : "";
    document.documentElement.style.overflow = open ? "hidden" : "";
    // Audit #6 F6-P1-2: pin the header while the menu is open — the scroll
    // lock breaks sticky and hides the header + X toggle off-screen.
    if (headerEl) headerEl.classList.toggle("menu-open", open);
    if (open) {
      var first = nav.querySelector("a, input, button");
      if (first) first.focus({ preventScroll: true });
    }
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setMenu(nav.hidden); });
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
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus({ preventScroll: true }); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus({ preventScroll: true }); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !nav.hidden) {
        setMenu(false);
        toggle.focus({ preventScroll: true });
      }
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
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
        if (target === mobile && nav && nav.hidden) { setMenu(true); }
        target.focus({ preventScroll: true });
      }
    }
  });

  // Nav fix N4 (6 Dec 2026): desktop dropdowns. Hover and focus-within
  // open the panel in CSS; JS mirrors the state on aria-expanded and
  // closes on Escape / outside click. The parent link still navigates
  // on click; panel links navigate and close.
  document.querySelectorAll(".nav-has-dropdown").forEach(function (wrap) {
    var parent = wrap.querySelector("a");
    var panel = wrap.querySelector(".nav-dropdown");
    if (!parent || !panel) return;
    // Audit #6 F6-P2-1 (7 Dec 2026): Escape also suppresses the :hover
    // display — flipping aria-expanded alone left the panel visible while
    // the mouse still hovered. .esc-suppressed beats :hover in tokens.css
    // and is cleared on mouseleave / re-enter / focusout, so the panel
    // reopens normally afterwards.
    function setOpen(open) {
      wrap.classList.toggle("is-open", open);
      parent.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) wrap.classList.remove("esc-suppressed");
    }
    wrap.addEventListener("mouseenter", function () { setOpen(true); });
    wrap.addEventListener("mouseleave", function () { setOpen(false); wrap.classList.remove("esc-suppressed"); });
    wrap.addEventListener("focusin", function () { if (!wrap.classList.contains("esc-suppressed")) setOpen(true); });
    wrap.addEventListener("focusout", function (e) {
      if (!wrap.contains(e.relatedTarget)) { setOpen(false); wrap.classList.remove("esc-suppressed"); }
    });
    wrap.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { setOpen(false); wrap.classList.add("esc-suppressed"); parent.focus({ preventScroll: true }); }
    });
    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });
  });
  document.addEventListener("click", function (e) {
    document.querySelectorAll(".nav-has-dropdown.is-open").forEach(function (wrap) {
      if (!wrap.contains(e.target)) {
        wrap.classList.remove("is-open");
        var parent = wrap.querySelector("a");
        if (parent) parent.setAttribute("aria-expanded", "false");
      }
    });
  });

  // F-4 (7 Dec 2026): Escape closes a hover-opened dropdown too. The
  // wrap-level keydown above only fires when focus is inside the panel;
  // a mouse user hovering the menu open has focus on BODY, so Escape did
  // nothing. Mirrors the document-level outside-click handler above it.
  // Moves no focus; the mobile-nav and lang-menu Escape handlers are
  // separate and unaffected.
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".nav-has-dropdown.is-open").forEach(function (wrap) {
      wrap.classList.remove("is-open");
      wrap.classList.add("esc-suppressed");
      var parent = wrap.querySelector("a");
      if (parent) parent.setAttribute("aria-expanded", "false");
    });
  });

  // Nav fix N10 (6 Dec 2026): the search kbd reads Ctrl+K off macOS.
  (function () {
    var isMac = false;
    try {
      if (navigator.userAgentData && navigator.userAgentData.platform) {
        isMac = navigator.userAgentData.platform.toLowerCase().indexOf("mac") !== -1;
      } else if (navigator.platform) {
        isMac = navigator.platform.toLowerCase().indexOf("mac") !== -1;
      }
    } catch (e) {}
    if (!isMac) {
      document.querySelectorAll(".header-search-kbd").forEach(function (kbd) {
        kbd.textContent = "Ctrl+K";
      });
    }
  })();

  // Language menu: close on Escape or on an outside click.
  document.querySelectorAll(".lang-menu").forEach(function (menu) {
    var summary = menu.querySelector("summary");
    document.addEventListener("click", function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.open) { menu.open = false; if (summary) summary.focus({ preventScroll: true }); }
    });
  });
})();
