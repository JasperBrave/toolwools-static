// table-scroll-hint.js — Tables mobile fix 2026-12-06 (Worker C)
// Shows the "Swipe to see more" hint next to a table only while that table
// actually overflows horizontally and is not yet scrolled to the end.
// No dependencies. Safe to load on any page: no-ops when no .table-scroll exists.
//
// Two sources of the hint element, by design:
//   1. patch_html.py inserts <p class="table-scroll-hint"> after every wrapper
//      (translated server-side) — this is the primary copy.
//   2. If a page rebuilds its tables client-side (price-by-country and
//      economy-calculator re-render rows from data.json after load, which
//      wipes the server-rendered hint), this script creates the hint itself
//      from HINT_TEXT below, keyed on <html lang>. Keep both copies in sync;
//      the strings are drafts flagged for native review (see FIX-PLAN.md).
(function () {
  'use strict';

  var HINT_TEXT = {
    en: 'Swipe to see more',
    ar: 'اسحب لعرض المزيد',
    de: 'Wischen, um mehr zu sehen',
    es: 'Desliza para ver más',
    fr: 'Glissez pour voir plus',
    pt: 'Deslize para ver mais',
    tr: 'Daha fazlasını görmek için kaydırın'
  };

  function hintText() {
    var lang = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2);
    return HINT_TEXT[lang] || HINT_TEXT.en;
  }

  function ensureHint(wrapper) {
    var next = wrapper.nextElementSibling;
    if (next && next.classList && next.classList.contains('table-scroll-hint')) return next;
    var hint = document.createElement('p');
    hint.className = 'table-scroll-hint';
    hint.setAttribute('aria-hidden', 'true');
    var label = document.createElement('span');
    label.textContent = hintText();
    var arrow = document.createElement('span');
    arrow.className = 'hint-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '\u2192';
    hint.appendChild(label);
    hint.appendChild(document.createTextNode(' '));
    hint.appendChild(arrow);
    wrapper.parentNode.insertBefore(hint, wrapper.nextSibling);
    return hint;
  }

  function update(wrapper) {
    var hint = ensureHint(wrapper);
    var overflowing = wrapper.scrollWidth > wrapper.clientWidth + 1;
    var scrolled = Math.abs(wrapper.scrollLeft);
    var atEnd = scrolled + wrapper.clientWidth >= wrapper.scrollWidth - 2;
    hint.classList.toggle('is-visible', overflowing && !atEnd);
    wrapper.classList.toggle('has-overflow', overflowing);
  }

  function bind(wrapper) {
    if (wrapper.__hintBound) return;
    wrapper.__hintBound = true;
    update(wrapper);
    wrapper.addEventListener('scroll', function () { update(wrapper); }, { passive: true });
  }

  function scan() {
    var wrappers = document.querySelectorAll('.table-scroll');
    Array.prototype.forEach.call(wrappers, bind);
    return wrappers;
  }

  function init() {
    var wrappers = scan();
    if (!wrappers.length) return;
    var pending = false;
    window.addEventListener('resize', function () {
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(function () {
        pending = false;
        scan();
        Array.prototype.forEach.call(document.querySelectorAll('.table-scroll'), update);
      });
    });
    if ('MutationObserver' in window) {
      var observer = new MutationObserver(function () {
        if (pending) return;
        pending = true;
        window.requestAnimationFrame(function () {
          pending = false;
          scan();
          Array.prototype.forEach.call(document.querySelectorAll('.table-scroll'), update);
        });
      });
      observer.observe(document.documentElement, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
