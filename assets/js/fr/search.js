// search.js — header search over a static tool index.
// The source used a live autocomplete over the full content index; this
// static build ships the tool catalogue (titles + descriptions from
// src/lib/tools/registry.ts) and filters it in the browser. Arrow keys move,
// Enter opens, Escape closes. Links to /tools/<slug> (live tools), t.url when set
// (e.g. /generators, which lives outside /tools), or /tools
// for coming-soon entries, matching the source behaviour.
(function () {
  var TOOLS = [
    { slug: "system-requirements", title: "Vérificateur de configuration requise pour GTA 6", desc: "Verdict instantané par rapport aux niveaux Minimum, Recommandé et Ultra estimés par la communauté. GPU, CPU, RAM et stockage." },
    { slug: "download-time", title: "Calculateur de temps de téléchargement GTA 6", desc: "Estimez combien de temps prendra l'installation de base d'environ 212 Go sur votre connexion, avec le calcul du mise à jour de pré-lancement." },
    { slug: "storage-planner", title: "Planificateur de stockage GTA 6", desc: "Prévoyez chaque gigaoctet : installation de base, mise à jour de pré-lancement, DLC saisonniers et marge de sécurité pour les mises à jour." },
    { slug: "add-to-calendar", title: "Rappel de la date de sortie de GTA 6", desc: "Ajoutez des rappels de correctifs et de DLC pour GTA 6 à votre calendrier dans votre fuseau horaire." },
    { slug: "readiness-score", title: "Score de préparation GTA 6", desc: "Un score pour tout votre PC : performances, VRAM, stockage et réseau." },
    { slug: "bottleneck-calculator", title: "Calculateur de goulot d'étranglement GTA 6", desc: "Vérifiez l'équilibre CPU-GPU pour GTA 6 en 1080p, 1440p et 4K. Pourcentage de goulot en direct, plage de FPS et la plus petite mise à niveau qui rééquilibre votre PC." },
    { slug: "vram-calculator", title: "Vérificateur de VRAM requise pour GTA 6", desc: "Vérifiez le minimum de VRAM nécessaire pour GTA 6 en 1080p, 1440p et 4K. Verdict pour les cartes 6 Go, 8 Go, 12 Go et 16 Go." },
    { slug: "fps-calculator", title: "Calculateur de FPS GTA 6", desc: "Estimez la fréquence d'images de votre GPU en 1080p, 1440p et 4K pour les réglages Faible, Moyen, Élevé et Ultra." },
    { slug: "gpu-tier-list", title: "Classement des GPU GTA 6", desc: "Meilleures cartes graphiques pour GTA 6, classées par niveau." },
    { slug: "interactive-map", title: "Carte interactive GTA 6", desc: "Explorateur de Leonida et comparaison de taille pour la carte de GTA 6." },
    { slug: "pre-order-tracker", title: "Où acheter GTA 6 : éditions et canaux comparés", desc: "Où acheter GTA 6, comparé par canal." },
    { slug: "edition-comparison", title: "Sélecteur d'édition GTA 6", desc: "Chaque édition de GTA 6 comparée : bonus, prix et ce que chacune débloque." },
    { slug: "internet-speed-check", title: "Conseiller de vitesse Internet GTA 6", desc: "Vérifiez si votre connexion est assez rapide pour les téléchargements GTA 6 et Online." },
    { slug: "price-by-country", title: "Prix de GTA 6 par pays", desc: "Prix de GTA 6 par pays en devise locale." },
    { slug: "economy-calculator", title: "Calculateur de ROI argent et business GTA 6", desc: "Trouvez le moyen le plus rapide de gagner des GTA$ et quelles entreprises rapportent en premier." },
    { slug: "gta-6-tracker", title: "Jalons du lancement de GTA 6", desc: "Jalons de lancement et fenêtres de préchargement terminées pour GTA 6." },
    { slug: "settings-optimizer", title: "Optimiseur de réglages graphiques", desc: "Réglez les paramètres graphiques pour vos FPS cibles et votre configuration." },
    { slug: "hardware-comparison", title: "Comparateur de matériel", desc: "Comparez deux GPU ou CPU en face à face pour GTA 6." },
    { slug: "server-status", title: "Statut des serveurs GTA 6 : les serveurs sont-ils en panne ?", desc: "GTA 6 n'a pas de serveurs qui puissent tomber en panne — il est sorti le 19 nov. 2026 en jeu solo sans mode en ligne. Vérifiez les trois services dont il dépend : Rockstar Authentication, PlayStation Network et Xbox network, vérifiés à la main le 6 déc. 2026, avec des liens vers les pages officielles." },
    { slug: "preload-tracker", title: "Historique du préchargement et calendrier des mises à jour de GTA 6", desc: "Historique du préchargement et calendrier des mises à jour de GTA 6 : le préchargement de lancement (10–19 nov. 2026), les mises à jour du titre 1.002.000, 1.002.001 et le dernier correctif 01.003.000 (30 nov., avec notes officielles). Aucun DLC annoncé. Dernière vérification le 6 déc. 2026." },
    { slug: "vehicle-comparison", title: "Comparaison des véhicules GTA 6 | Notes, coût d'immatriculation et valeur de revente", desc: "Comparez les véhicules GTA 6 en face à face sur les cinq notes du jeu sur 10 — vitesse, accélération, tenue de route sur asphalte, tenue de route tout-terrain, résistance — plus le coût d'immatriculation et la valeur de revente. Aucune vitesse de pointe mesurée n'existe encore ; cet outil montre les chiffres affichés par le jeu. Dernière vérification : 10 déc. 2026." },
    { slug: "weapon-comparison", title: "Comparaison des armes GTA 6 | Notes, chargeur et prix", desc: "Comparez les 53 armes de base de GTA 6 sur les Dégâts, la Précision, la Maniabilité et la Portée — les quatre notes en jeu sur 10 — plus la taille du chargeur, le mode de tir et le prix. Il n'existe pas de statistique de cadence de tir dans le jeu ; cet outil montre les chiffres que le jeu montre. Dernière vérification 10 déc. 2026." },
    { slug: "generators", title: "Générateur de noms GTA 6", desc: "Noms de personnage, tags d'équipe, plaques d'immatriculation, indicatifs radio et gamertags — générés instantanément.", url: "/fr/generators", tags: "name generator générateur de noms gta 6" },
    { slug: "business-tracker", title: "Suivi des entreprises GTA 6", desc: "Calculateur et suivi business GTA 6 : aucune entreprise ne peut encore être achetée — suivez les 12 entreprises de Leonida, simulez le retour sur investissement avec vos propres chiffres et comparez les méthodes d'argent du mode histoire." },
    { slug: "cheats", title: "Codes de triche GTA 6 pour Xbox et PS5 : les 19 codes vérifiés", desc: "Les 19 codes de triche GTA 6 vérifiés pour Xbox et PS5, avec les séquences de touches du D-pad, les effets et les conditions de déblocage. Codes trouvés : 19 sur 61, mis à jour le 11 déc. 2026." },
    { slug: "wallpaper-maker", title: "Créateur de fonds d'écran GTA 6", desc: "Transformez votre propre capture GTA 6 en fond d'écran gratuit, à la taille du téléphone, du bureau et des écrans 4K.", tags: "fond d'écran wallpaper 4k téléphone bureau gta 6" },
    { slug: "250000-money", title: "$250,000 : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Te donne instantanément 250.000 $ Termine l'histoire. Haut, Droite, Bas, Gauche, Haut, Gauche, Bas, Droite.", url: "/fr/tools/cheats/250000-money" },
    { slug: "body-armor", title: "Body Armor : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Ajoute un gilet pare-balles à ton équipement Termine 100 entraînements. Bas, Haut, Gauche, Haut, Haut, Haut, Haut, Haut, Bas, Bas.", url: "/fr/tools/cheats/body-armor" },
    { slug: "raise-heat-level", title: "Raise Heat Level : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Augmente ton niveau de tension sur toute la carte Perds un niveau de recherche 3 étoiles 25 fois. Gauche, Bas, Droite, Bas, Haut, Bas, Haut.", url: "/fr/tools/cheats/raise-heat-level" },
    { slug: "unlimited-focus", title: "Unlimited Focus : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "La concentration ne s'épuise jamais Termine l'histoire. Bas, Haut, Haut, Bas, Haut, Bas, Haut, Bas, Haut, Droite.", url: "/fr/tools/cheats/unlimited-focus" },
    { slug: "attack-force", title: "Attack Force : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Les balles et les attaques au corps à corps projettent les cibles à l'impact Termine l'histoire. Bas, Haut, Gauche, Gauche, Droite, Bas, Bas, Haut, Bas.", url: "/fr/tools/cheats/attack-force" },
    { slug: "cycle-weather", title: "Cycle Weather : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Change la météo Termine l'histoire. Bas, Droite, Haut, Bas, Droite, Haut, Droite.", url: "/fr/tools/cheats/cycle-weather" },
    { slug: "spawn-hvy-bulldozer", title: "Spawn HVY Bulldozer : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Fait apparaître un HVY Bulldozer Découvre le HVY Bulldozer dans le menu Progression. Gauche, Haut, Droite, Bas, Gauche, Droite, Droite, Bas.", url: "/fr/tools/cheats/spawn-hvy-bulldozer" },
    { slug: "spawn-mtl-pumper", title: "Spawn MTL Pumper : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Fait apparaître un MTL Pumper Découvre le MTL Pumper dans le menu Progression. Gauche, Haut, Droite, Bas, Gauche, Droite, Droite, Haut.", url: "/fr/tools/cheats/spawn-mtl-pumper" },
    { slug: "spawn-maibatsu-boomazoom", title: "Spawn Maibatsu Boomazoom : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Fait apparaître un Maibatsu Boomazoom Termine 5 défis shopping. Gauche, Haut, Droite, Bas, Gauche, Gauche, Haut, Gauche.", url: "/fr/tools/cheats/spawn-maibatsu-boomazoom" },
    { slug: "max-ammo", title: "Max Ammo : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Remplit toutes les munitions au maximum Gagne 25 médailles de bronze ou plus aux stands de tir. Bas, Haut, Droite, Bas, Gauche, Gauche, Haut, Haut, Bas, Gauche.", url: "/fr/tools/cheats/max-ammo" },
    { slug: "infinite-ammo", title: "Infinite Ammo : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Les munitions ne s'épuisent jamais Gagne 25 médailles d'argent ou plus aux stands de tir. Bas, Haut, Droite, Bas, Gauche, Gauche, Haut, Bas, Bas, Bas.", url: "/fr/tools/cheats/infinite-ammo" },
    { slug: "no-reload", title: "No Reload : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Les munitions ne s'épuisent jamais, pas besoin de recharger Gagne 25 médailles d'or aux stands de tir. Bas, Haut, Droite, Bas, Gauche, Gauche, Haut, Bas, Bas, Haut.", url: "/fr/tools/cheats/no-reload" },
    { slug: "exploding-balls", title: "Exploding Balls : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Les ballons de sport explosent à l'impact Touche 20 ennemis avec des dégâts explosifs. Bas, Haut, Gauche, Gauche, Droite, Bas, Bas, Haut, Droite.", url: "/fr/tools/cheats/exploding-balls" },
    { slug: "vehicle-force", title: "Vehicle Force : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Les collisions avec des véhicules projettent les cibles Tue 25 ennemis avec un véhicule (écraser des civils compte aussi). Bas, Haut, Gauche, Gauche, Droite, Bas, Gauche, Haut, Bas.", url: "/fr/tools/cheats/vehicle-force" },
    { slug: "cataclysm", title: "Cataclysm : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Remplit le monde d'une fumée épaisse Découvre le Vamos de Martha dans le menu Progression. Bas, Bas, Haut, Droite, Droite, Haut, Gauche, Gauche, Droite, Droite.", url: "/fr/tools/cheats/cataclysm" },
    { slug: "dollhouse", title: "Dollhouse : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Applique un filtre vif avec un format d'image étroit Passe 8 heures avec ton partenaire. Bas, Bas, Haut, Droite, Droite, Haut, Gauche, Gauche, Bas, Droite.", url: "/fr/tools/cheats/dollhouse" },
    { slug: "faded-glory", title: "Faded Glory : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Applique un filtre TV CRT couleur Braque 50 magasins avec ton partenaire. Bas, Bas, Haut, Droite, Droite, Haut, Gauche, Gauche, Gauche, Droite.", url: "/fr/tools/cheats/faded-glory" },
    { slug: "raise-wanted-level", title: "Raise Wanted Level : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Augmente ton niveau de recherche sur toute la carte Perds un niveau de recherche 3 étoiles 50 fois. Gauche, Bas, Droite, Bas, Haut, Droite, Haut.", url: "/fr/tools/cheats/raise-wanted-level" },
    { slug: "drunk", title: "Drunk : code de triche GTA 6, séquence D-pad, effet et déblocage", desc: "Te rend ivre, toi et ton partenaire, instantanément Dépense 2.500 $ en alcool. Haut, Gauche, Droite, Haut, Haut, Gauche, Droite, Haut, Gauche, Droite.", url: "/fr/tools/cheats/drunk" },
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
        empty.textContent = 'Aucun outil ne correspond à "' + q.trim() + '". Essayez "FPS", "VRAM" ou "goulot d\'étranglement".';
        list.appendChild(empty);
      } else {
        hits.forEach(function (t, i) {
          var a = document.createElement("a");
          a.href = t.url || "/fr/tools/" + t.slug;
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
