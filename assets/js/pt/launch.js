// Shared launch rule (M10). GTA 6 launched November 19, 2026, at midnight
// local time in each region; the US and Canada unlocked as one store
// region at midnight Eastern. There is no single global launch instant,
// so this file exposes the rule as a descriptor + functions instead of
// the old TOOLWOOLS_LAUNCH_UTC constant (2026-11-19T05:00:00Z, right only
// for US Eastern users). The calendar engine
// (assets/js/engines/calendar-engine.js) is the canonical implementation;
// this copy is self-contained so pages that load launch.js without the
// engine still get the right instant.
(function () {
  var LAUNCH = {
    year: 2026,
    month: 11,
    day: 19,
    usStoreRegionTimezones: [
      "America/New_York", "America/Detroit", "America/Toronto",
      "America/Montreal", "America/Chicago", "America/Winnipeg",
      "America/Denver", "America/Edmonton", "America/Phoenix",
      "America/Los_Angeles", "America/Vancouver", "America/Anchorage",
      "America/Halifax", "America/St_Johns", "America/Regina",
      "Pacific/Honolulu"
    ]
  };
  LAUNCH.launchTzFor = function (tz) {
    var z = String(tz || "");
    if (LAUNCH.usStoreRegionTimezones.indexOf(z) !== -1) return "America/New_York";
    return z || "America/New_York";
  };
  function offsetMs(zone, date) {
    var parts = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: zone, hour12: false,
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit"
    }).formatToParts(date).forEach(function (part) { parts[part.type] = part.value; });
    var asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour % 24, +parts.minute, +parts.second);
    return asUtc - date.getTime();
  }
  function midnightIn(zone) {
    var base = Date.UTC(LAUNCH.year, LAUNCH.month - 1, LAUNCH.day, 0, 0, 0);
    var noon = new Date(Date.UTC(LAUNCH.year, LAUNCH.month - 1, LAUNCH.day, 12, 0, 0));
    var instant = new Date(base - offsetMs(zone, noon));
    instant = new Date(base - offsetMs(zone, instant));
    return instant;
  }
  LAUNCH.instantForTz = function (tz) {
    try {
      return midnightIn(LAUNCH.launchTzFor(tz));
    } catch (e) {
      return midnightIn("America/New_York");
    }
  };
  LAUNCH.instantIsoForTz = function (tz) {
    return LAUNCH.instantForTz(tz).toISOString();
  };
  window.TOOLWOOLS_LAUNCH = LAUNCH;
})();
window.TOOLWOOLS_LAUNCH_LABEL = "19 de nov de 2026";
