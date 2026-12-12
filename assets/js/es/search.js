// search.js — header search over a static tool index.
// The source used a live autocomplete over the full content index; this
// static build ships the tool catalogue (titles + descriptions from
// src/lib/tools/registry.ts) and filters it in the browser. Arrow keys move,
// Enter opens, Escape closes. Links to /es/tools/<slug> (live tools), t.url when set
// (e.g. /es/generators, which lives outside /tools), or /tools
// for coming-soon entries, matching the source behaviour.
(function () {
  var TOOLS = [
    { slug: "system-requirements", title: "Comprobador de requisitos del sistema de GTA 6", desc: "Veredicto instantáneo frente a los niveles Mínimo, Recomendado y Ultra estimados por la comunidad. GPU, CPU, RAM y almacenamiento." },
    { slug: "download-time", title: "Calculadora de tiempo de descarga de GTA 6", desc: "Estima cuánto tardará la instalación base de ~212 GB en tu conexión, más el cálculo de la actualización previa al lanzamiento." },
    { slug: "storage-planner", title: "Planificador de almacenamiento de GTA 6", desc: "Presupuesta cada gigabyte: instalación base, actualización previa al lanzamiento, DLC de temporada y margen seguro para actualizaciones." },
    { slug: "add-to-calendar", title: "Recordatorio de fecha de lanzamiento de GTA 6", desc: "Añade el lanzamiento de GTA 6 a tu calendario en tu zona horaria." },
    { slug: "readiness-score", title: "Puntuación de preparación de GTA 6", desc: "Una puntuación para todo tu equipo: rendimiento, VRAM, almacenamiento y red." },
    { slug: "bottleneck-calculator", title: "Calculadora de cuellos de botella de GTA 6", desc: "Comprueba el equilibrio CPU vs GPU para GTA 6 a 1080p, 1440p y 4K. Porcentaje de cuello de botella en vivo, banda de FPS y la mejora más pequeña que reequilibra tu equipo." },
    { slug: "vram-calculator", title: "Comprobador de requisitos de VRAM de GTA 6", desc: "Comprueba la VRAM mínima que necesitas para GTA 6 a 1080p, 1440p y 4K. Veredicto para tarjetas de 6 GB, 8 GB, 12 GB y 16 GB." },
    { slug: "fps-calculator", title: "Calculadora de FPS de GTA 6", desc: "Estima la tasa de fotogramas para tu GPU a 1080p, 1440p y 4K en Bajo, Medio, Alto y Ultra." },
    { slug: "gpu-tier-list", title: "Lista de niveles de GPU de GTA 6", desc: "Las mejores tarjetas gráficas para GTA 6, ordenadas por nivel." },
    { slug: "interactive-map", title: "Mapa interactivo de GTA 6", desc: "Explorador de Leonida y comparación de tamaño para el mapa de GTA 6." },
    { slug: "pre-order-tracker", title: "Dónde comprar GTA 6: ediciones y canales comparados", desc: "Dónde comprar GTA 6, comparado por canal." },
    { slug: "edition-comparison", title: "Selector de ediciones de GTA 6", desc: "Todas las ediciones de GTA 6 comparadas: bonificaciones, precio y lo que desbloquea cada una." },
    { slug: "internet-speed-check", title: "Asesor de velocidad de internet de GTA 6", desc: "Comprueba si tu conexión es lo bastante rápida para las descargas de GTA 6 y Online." },
    { slug: "price-by-country", title: "Precio de GTA 6 por país", desc: "Precio de GTA 6 por país en moneda local." },
    { slug: "economy-calculator", title: "Calculadora de dinero y ROI de negocios de GTA 6", desc: "Descubre la forma más rápida de ganar GTA$ y qué negocios se amortizan antes." },
    { slug: "gta-6-tracker", title: "Hitos del lanzamiento de GTA 6", desc: "Hitos de lanzamiento y ventanas de precarga completadas para GTA 6." },
    { slug: "settings-optimizer", title: "Optimizador de ajustes", desc: "Ajusta la configuración de gráficos para tu FPS objetivo y tu equipo." },
    { slug: "hardware-comparison", title: "Comparación de hardware", desc: "Compara dos GPUs o CPUs cara a cara para GTA 6." },
    { slug: "server-status", title: "Estado del servidor de GTA 6 | ¿Los servidores están caídos?", desc: "GTA 6 no tiene servidores que puedan caerse — se lanzó el 19 nov 2026 como un juego para un jugador sin modo online. Comprueba los tres servicios de los que depende: Rockstar Authentication, PlayStation Network y Xbox network, revisados a mano el 6 dic 2026, con las páginas oficiales enlazadas." },
    { slug: "preload-tracker", title: "Historial de precarga y calendario de actualizaciones de GTA 6", desc: "Historial de precarga y calendario de actualizaciones de GTA 6: la precarga del lanzamiento (10–19 nov 2026), actualizaciones de título 1.002.000, 1.002.001 y el último parche 01.003.000 (30 nov, con notas oficiales). Sin DLC anunciado. Última revisión 6 dic 2026." },
    { slug: "vehicle-comparison", title: "Comparación de vehículos de GTA 6 | Valoraciones, coste de registro y valor de venta", desc: "Compara vehículos de GTA 6 cara a cara en las cinco valoraciones del juego sobre 10 — Velocidad, Aceleración, Manejo en asfalto, Manejo todoterreno, Fuerza — además del coste de registro y el valor de venta. Aún no existe ninguna velocidad máxima medida; esta herramienta muestra los números que muestra el juego. Última revisión: 10 dic 2026." },
    { slug: "weapon-comparison", title: "Comparación de armas de GTA 6 | Valoraciones, cargador y precio", desc: "Compara las 53 armas base de GTA 6 en Daño, Precisión, Manejo y Alcance — las cuatro valoraciones del juego sobre 10 — además del tamaño del cargador, el modo de disparo y el precio. En el juego no existe ninguna estadística de cadencia de fuego; esta herramienta muestra los números que muestra el juego. Última revisión: 10 dic 2026." },
    { slug: "generators", title: "Generador de nombres de GTA 6", desc: "Nombres de personaje, etiquetas de equipo, matrículas, indicativos de radio y gamertags — generados al instante.", url: "/es/generators", tags: "name generator generador de nombres gta 6" },
    { slug: "business-tracker", title: "Seguimiento de negocios de GTA 6", desc: "Calculadora y seguimiento de negocios de GTA 6: aún no se puede comprar ningún negocio; sigue los 12 negocios de Leonida, simula el retorno con tus propios números y compara los métodos de dinero del modo historia."},
    { slug: "cheats", title: "Trucos de GTA 6 para Xbox y PS5: los 19 códigos verificados", desc: "Los 19 trucos verificados de GTA 6 para Xbox y PS5, con secuencias de botones del D-pad, efectos y requisitos de desbloqueo. Códigos encontrados: 19 de 61, actualizado el 11 dic 2026." },
    { slug: "wallpaper-maker", title: "Creador de fondos de pantalla de GTA 6", desc: "Convierte tu captura de GTA 6 en un fondo para móvil, 4K, escritorio o ultrawide. Sin subir nada, sin marca de agua.", tags: "fondo wallpaper 4k móvil escritorio gta 6" },
    { slug: "250000-money", title: "$250,000: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Te da 250.000 $ al instante Completa la historia. Arriba, Derecha, Abajo, Izquierda, Arriba, Izquierda, Abajo, Derecha.", url: "/es/tools/cheats/250000-money" },
    { slug: "body-armor", title: "Body Armor: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Añade chaleco antibalas a tu equipamiento Completa 100 entrenamientos. Abajo, Arriba, Izquierda, Arriba, Arriba, Arriba, Arriba, Arriba, Abajo, Abajo.", url: "/es/tools/cheats/body-armor" },
    { slug: "raise-heat-level", title: "Raise Heat Level: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Aumenta tu nivel de calor en todo el mapa Pierde un nivel de búsqueda de 3 estrellas 25 veces. Izquierda, Abajo, Derecha, Abajo, Arriba, Abajo, Arriba.", url: "/es/tools/cheats/raise-heat-level" },
    { slug: "unlimited-focus", title: "Unlimited Focus: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "La concentración nunca se agota Completa la historia. Abajo, Arriba, Arriba, Abajo, Arriba, Abajo, Arriba, Abajo, Arriba, Derecha.", url: "/es/tools/cheats/unlimited-focus" },
    { slug: "attack-force", title: "Attack Force: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Las balas y los ataques cuerpo a cuerpo lanzan a los objetivos por el impacto Completa la historia. Abajo, Arriba, Izquierda, Izquierda, Derecha, Abajo, Abajo, Arriba, Abajo.", url: "/es/tools/cheats/attack-force" },
    { slug: "cycle-weather", title: "Cycle Weather: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Cambia el clima Completa la historia. Abajo, Derecha, Arriba, Abajo, Derecha, Arriba, Derecha.", url: "/es/tools/cheats/cycle-weather" },
    { slug: "spawn-hvy-bulldozer", title: "Spawn HVY Bulldozer: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Genera una HVY Bulldozer Descubre la HVY Bulldozer en el menú Progreso. Izquierda, Arriba, Derecha, Abajo, Izquierda, Derecha, Derecha, Abajo.", url: "/es/tools/cheats/spawn-hvy-bulldozer" },
    { slug: "spawn-mtl-pumper", title: "Spawn MTL Pumper: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Genera un MTL Pumper Descubre el MTL Pumper en el menú Progreso. Izquierda, Arriba, Derecha, Abajo, Izquierda, Derecha, Derecha, Arriba.", url: "/es/tools/cheats/spawn-mtl-pumper" },
    { slug: "spawn-maibatsu-boomazoom", title: "Spawn Maibatsu Boomazoom: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Genera una Maibatsu Boomazoom Completa 5 desafíos de compras. Izquierda, Arriba, Derecha, Abajo, Izquierda, Izquierda, Arriba, Izquierda.", url: "/es/tools/cheats/spawn-maibatsu-boomazoom" },
    { slug: "max-ammo", title: "Max Ammo: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Llena toda la munición al máximo Gana 25 medallas de bronce o superiores en los campos de tiro. Abajo, Arriba, Derecha, Abajo, Izquierda, Izquierda, Arriba, Arriba, Abajo, Izquierda.", url: "/es/tools/cheats/max-ammo" },
    { slug: "infinite-ammo", title: "Infinite Ammo: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "La munición nunca se agota Gana 25 medallas de plata o superiores en los campos de tiro. Abajo, Arriba, Derecha, Abajo, Izquierda, Izquierda, Arriba, Abajo, Abajo, Abajo.", url: "/es/tools/cheats/infinite-ammo" },
    { slug: "no-reload", title: "No Reload: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "La munición nunca se agota y no necesitas recargar Gana 25 medallas de oro en los campos de tiro. Abajo, Arriba, Derecha, Abajo, Izquierda, Izquierda, Arriba, Abajo, Abajo, Arriba.", url: "/es/tools/cheats/no-reload" },
    { slug: "exploding-balls", title: "Exploding Balls: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Las pelotas deportivas explotan al impactar Golpea a 20 enemigos con daño explosivo. Abajo, Arriba, Izquierda, Izquierda, Derecha, Abajo, Abajo, Arriba, Derecha.", url: "/es/tools/cheats/exploding-balls" },
    { slug: "vehicle-force", title: "Vehicle Force: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Las colisiones con vehículos lanzan a los objetivos Mata a 25 enemigos con un vehículo (atropellar civiles también cuenta). Abajo, Arriba, Izquierda, Izquierda, Derecha, Abajo, Izquierda, Arriba, Abajo.", url: "/es/tools/cheats/vehicle-force" },
    { slug: "cataclysm", title: "Cataclysm: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Llena el mundo de humo turbio Descubre el Vamos de Martha en el menú Progreso. Abajo, Abajo, Arriba, Derecha, Derecha, Arriba, Izquierda, Izquierda, Derecha, Derecha.", url: "/es/tools/cheats/cataclysm" },
    { slug: "dollhouse", title: "Dollhouse: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Aplica un filtro vívido con una relación de aspecto estrecha Pasa 8 horas con tu pareja. Abajo, Abajo, Arriba, Derecha, Derecha, Arriba, Izquierda, Izquierda, Abajo, Derecha.", url: "/es/tools/cheats/dollhouse" },
    { slug: "faded-glory", title: "Faded Glory: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Aplica un filtro de TV CRT en color Roba 50 tiendas con tu pareja. Abajo, Abajo, Arriba, Derecha, Derecha, Arriba, Izquierda, Izquierda, Izquierda, Derecha.", url: "/es/tools/cheats/faded-glory" },
    { slug: "raise-wanted-level", title: "Raise Wanted Level: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Aumenta tu nivel de búsqueda en todo el mapa Pierde un nivel de búsqueda de 3 estrellas 50 veces. Izquierda, Abajo, Derecha, Abajo, Arriba, Derecha, Arriba.", url: "/es/tools/cheats/raise-wanted-level" },
    { slug: "drunk", title: "Drunk: truco de GTA 6, código D-pad, efecto y desbloqueo", desc: "Te emborracha a ti y a tu pareja al instante Gasta 2.500 $ en alcohol. Arriba, Izquierda, Derecha, Arriba, Arriba, Izquierda, Derecha, Arriba, Izquierda, Derecha.", url: "/es/tools/cheats/drunk" },
  ];

  // Normalize for matching: fold Turkish dotted/dotless I before lowercasing.
  // Plain toLowerCase() turns "İ" into "i" + U+0307 combining dot, so "İsim"
  // never matches "isim"; folding first fixes every İ-word query in all locales.
  function norm(s) { return s.replace(/[İI]/g, "i").replace(/ı/g, "i").toLowerCase(); }

  var searchUid = 0;

  function setup(input) {
    if (!input) return;
    var box = input.closest(".header-search, .mobile-nav-search");
    if (!box) return;
    var list = box.querySelector("[data-search-results]");
    if (!list) return;
    var active = -1;
    var uid = "nav-sr-" + (++searchUid);

    function close() { list.hidden = true; list.innerHTML = ""; active = -1; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); }
    function render(q) {
      var query = norm(q.trim());
      list.innerHTML = "";
      if (query.length < 2) { close(); return; }
      // F-3 (7 Dec 2026): rank by relevance, not catalogue order. Title
      // matches outrank description matches; a match at the start of a
      // title word outranks a mid-title match. Stable sort keeps catalogue
      // order inside each tier; the result SET is unchanged, only the order.
      function wordStart(hay, q) {
        var i = hay.indexOf(q);
        while (i !== -1) {
          if (i === 0 || /[^a-z0-9]/.test(hay.charAt(i - 1))) return true;
          i = hay.indexOf(q, i + 1);
        }
        return false;
      }
      function rank(t) {
        var title = norm(t.title);
        if (title.indexOf(query) !== -1) return wordStart(title, query) ? 0 : 1;
        if (norm(t.tags || "").indexOf(query) !== -1) return 2;
        return 3;
      }
      var hits = TOOLS.filter(function (t) {
        return norm(t.title + " " + t.desc + " " + (t.tags || "")).indexOf(query) !== -1;
      }).map(function (t, i) { return { t: t, score: rank(t), i: i }; })
        .sort(function (a, b) { return (a.score - b.score) || (a.i - b.i); })
        .map(function (x) { return x.t; }).slice(0, 6);
      if (!hits.length) {
        var empty = document.createElement("div");
        empty.className = "search-results-empty";
        empty.textContent = 'No tools match "' + q.trim() + '". Try "FPS", "VRAM" or "bottleneck".';
        list.appendChild(empty);
      } else {
        hits.forEach(function (t, i) {
          var a = document.createElement("a");
          a.href = t.url || "/es/tools/" + t.slug;
          a.setAttribute("role", "option");
          a.id = uid + "-" + i;
          var strong = document.createElement("span");
          strong.textContent = t.title;
          var small = document.createElement("span");
          small.className = "search-result-desc";
          small.textContent = t.desc;
          a.appendChild(strong);
          a.appendChild(small);
          list.appendChild(a);
        });
      }
      list.hidden = false;
      input.setAttribute("aria-expanded", "true");
      active = -1;
      input.removeAttribute("aria-activedescendant");
    }
    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("focus", function () { if (input.value.trim().length >= 2) render(input.value); });
    input.addEventListener("keydown", function (e) {
      var links = list.querySelectorAll("a");
      if (e.key === "Escape") { close(); input.blur(); return; }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (!links.length) return;
        e.preventDefault();
        active = e.key === "ArrowDown" ? (active + 1) % links.length : (active - 1 + links.length) % links.length;
        links.forEach(function (l) { l.classList.remove("active"); });
        links[active].classList.add("active");
        input.setAttribute("aria-activedescendant", links[active].id);
        return;
      }
      if (e.key === "Enter" && active >= 0 && links[active]) {
        e.preventDefault();
        window.location.href = links[active].href;
      }
    });
    document.addEventListener("click", function (e) {
      if (!box.contains(e.target)) close();
    });
  }

  document.querySelectorAll("[data-header-search-input]").forEach(setup);
})();
