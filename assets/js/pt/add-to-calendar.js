// add-to-calendar.js — Lembrete de Data de Lançamento do GTA 6 page logic.
// Uses the ported calendar engine (assets/js/engines/calendar-engine.js).
// Launch instant is per-timezone (midnight local 19 Nov 2026; US/Canada
// store region: midnight Eastern) via launchInstantIsoForTz(tz) from the
// engine. Calendar links are regenerated whenever the timezone changes.
// Static HTML ships precomputed countdown numbers so the first paint never
// shows "--" (AUDIT FIX H6); this script then ticks the timer live.
import { launchInstantIsoForTz, REGIONS, buildIcs, computeCountdown, formatInTz, googleCalendarUrl, localClock, offsetLabel, outlookUrl, yahooUrl } from "../engines/pt/calendar-engine.js";
import { L } from "./l10n.js";

var CITY = { "America/Los_Angeles": "Los Angeles", "America/New_York": "Nova Iorque", "America/Sao_Paulo": "São Paulo", "Europe/London": "Londres", "Europe/Berlin": "Berlim", "Europe/Istanbul": "Istambul", "Asia/Dubai": "Dubai", "Asia/Karachi": "Carachi", "Asia/Kolkata": "Nova Deli", "Asia/Jakarta": "Jacarta", "Asia/Singapore": "Singapura", "Asia/Tokyo": "Tóquio", "Australia/Sydney": "Sydney", "Pacific/Auckland": "Auckland" };

function $(sel, root) { return (root || document).querySelector(sel); }
function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function pad(n) { return String(n).padStart(2, "0"); }

var tzSel = $("[data-tz-select]");
var DEFAULT_TZ = "America/New_York";
function detectedTz() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || DEFAULT_TZ; } catch (e) { return DEFAULT_TZ; }
}
function readTz() {
  var q = new URLSearchParams(window.location.search);
  var tz = q.get("tz");
  if (tz) return tz;
  return detectedTz();
}
var tz = readTz();

if (tzSel) {
  tzSel.innerHTML = "";
  REGIONS.forEach(function (r) {
    var opt = document.createElement("option");
    opt.value = r.tz;
    opt.textContent = (CITY[r.tz] || r.city) + " \u00b7 " + r.tz + " (" + L(offsetLabel(r.offsetMin)) + ")";
    tzSel.appendChild(opt);
  });
  if (!REGIONS.some(function (r) { return r.tz === tz; })) {
    var opt = document.createElement("option");
    opt.value = tz;
    opt.textContent = "Detected \u00b7 " + tz;
    tzSel.appendChild(opt);
  }
  tzSel.value = tz;
}

function shareUrl() {
  var p = new URLSearchParams({ tz: tz });
  return window.location.origin + window.location.pathname + "?" + p.toString();
}
function syncUrl() {
  window.history.replaceState(null, "", window.location.pathname + "?tz=" + encodeURIComponent(tz));
}

function renderLocal() {
  var local = $("[data-local-launch]");
  if (local) {
    try { local.textContent = formatInTz(launchInstantIsoForTz(tz), tz); }
    catch (e) { local.textContent = formatInTz(launchInstantIsoForTz(DEFAULT_TZ), DEFAULT_TZ); }
  }
  $all("[data-tz-row]").forEach(function (row) {
    if (row.dataset.tzRow === tz) { row.classList.add("hl-row"); row.setAttribute("aria-current", "true"); }
    else { row.classList.remove("hl-row"); row.removeAttribute("aria-current"); }
  });
  var linkInput = $("[data-share-link-input]");
  if (linkInput) linkInput.value = shareUrl();
  var live = $("[data-live-region]");
  if (live) {
    var cd = computeCountdown(new Date(), launchInstantIsoForTz(tz));
    live.textContent = cd.passed
      ? "GTA 6 já está disponível. A janela de lançamento foi aberta."
      : "GTA 6 launches in " + cd.days + " dias, " + cd.hours + " horas, " + cd.minutes + " minutos. No seu fuso horário, isso é " + (local ? local.textContent : "") + ".";
  }
  syncCalendarLinks();
  syncUrl();
}

function tick() {
  var cd = computeCountdown(new Date(), launchInstantIsoForTz(tz));
  var block = $("[data-countdown]");
  if (!block) return;
  var days = $("[data-countdown-days]", block);
  var hours = $("[data-countdown-hours]", block);
  var minutes = $("[data-countdown-minutes]", block);
  var seconds = $("[data-countdown-seconds]", block);
  var label = $("[data-countdown-label]", block);
  var live = $("[data-countdown-live]", block);
  if (cd.passed) {
    if (days) days.textContent = "00";
    if (hours) hours.textContent = "00";
    if (minutes) minutes.textContent = "00";
    if (seconds) seconds.textContent = "00";
    if (label) label.textContent = "GTA 6 já está disponível";
    if (live) live.textContent = "GTA 6 já está disponível. A janela de lançamento foi aberta. Aproveite Vice City.";
    block.setAttribute("aria-label", "GTA 6 já foi lançado");
    return;
  }
  if (days) days.textContent = pad(cd.days);
  if (hours) hours.textContent = pad(cd.hours);
  if (minutes) minutes.textContent = pad(cd.minutes);
  if (seconds) seconds.textContent = pad(cd.seconds);
  if (label) label.textContent = "Contagem Regressiva para o Lançamento";
  if (live) live.textContent = "GTA 6 launches in " + cd.days + " dias, " + cd.hours + " horas, " + cd.minutes + " minutos e " + cd.seconds + " seconds.";
  block.setAttribute("aria-label", "Tempo até o lançamento do GTA 6: " + cd.days + " dias, " + cd.hours + " horas, " + cd.minutes + " minutos");
}

var gcal = $("[data-gcal-link]");
var outlook = $("[data-outlook-link]");
var yahoo = $("[data-yahoo-link]");
var apple = $("[data-apple-link]");
// Calendar links follow the selected timezone: the launch is local
// midnight 19 Nov 2026 in that timezone (US/Canada: midnight Eastern).
function syncCalendarLinks() {
  var iso = launchInstantIsoForTz(tz);
  if (gcal) gcal.href = googleCalendarUrl(iso);
  if (outlook) outlook.href = outlookUrl(iso);
  if (yahoo) yahoo.href = yahooUrl(iso);
  if (apple) apple.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(buildIcs(iso, undefined, tz));
}

if (tzSel) tzSel.addEventListener("change", function () { tz = tzSel.value; renderLocal(); });

function copyText(text, btn, labelSel) {
  function done(label) {
    if (!btn) return;
    var labelEl = labelSel ? btn.querySelector(labelSel) : null;
    if (labelEl) labelEl.textContent = label;
    window.setTimeout(function () {
      if (labelEl) labelEl.textContent = btn.dataset.defaultLabel || "Copiar";
    }, 1600);
  }
  if (!btn.dataset.defaultLabel && labelSel) {
    var l = btn.querySelector(labelSel);
    if (l) btn.dataset.defaultLabel = l.textContent;
  }
  function fallback() {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done("Copiado!"); } catch (e) { done("Não foi possível copiar"); }
    document.body.removeChild(ta);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () { done("Copiado!"); }, fallback);
  } else {
    fallback();
  }
}
var copyLinkBtn = $("[data-copy-link]");
if (copyLinkBtn) copyLinkBtn.addEventListener("click", function () { copyText(shareUrl(), copyLinkBtn, "[data-copy-link-label]"); });

renderLocal();
tick();
window.setInterval(tick, 1000);
