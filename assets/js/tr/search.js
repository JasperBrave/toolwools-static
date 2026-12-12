// search.js — header search over a static tool index.
// The source used a live autocomplete over the full content index; this
// static build ships the tool catalogue (titles + descriptions from
// src/lib/tr/tools/registry.ts) and filters it in the browser. Arrow keys move,
// Enter opens, Escape closes. Links to /tr/tools/<slug> (live tools), t.url when set
// (e.g. /tr/generators, which lives outside /tr/tools), or /tools
// for coming-soon entries, matching the source behaviour.
(function () {
  var TOOLS = [
    { slug: "system-requirements", title: "GTA 6 Sistem Gereksinimleri Denetleyicisi", desc: "Topluluk tahminli Minimum, Önerilen ve Ultra katmanlarına karşı anında karar. GPU, CPU, RAM ve depolama." },
    { slug: "download-time", title: "GTA 6 İndirme Süresi Hesaplayıcı", desc: "Bağlantınızda yaklaşık 212 GB'lık temel kurulumun ne kadar süreceğini tahmin edin, ayrıca lansman öncesi güncelleme hesabı." },
    { slug: "storage-planner", title: "GTA 6 Depolama Planlayıcı", desc: "Her gigabaytı bütçeleyin: temel kurulum, lansman öncesi güncelleme, mevsimsel DLC ve güncellemeler için güvenli pay." },
    { slug: "add-to-calendar", title: "GTA 6 Çıkış Tarihi Hatırlatıcısı", desc: "GTA 6 çıkışını kendi saat diliminizde takviminize ekleyin." },
    { slug: "readiness-score", title: "GTA 6 Hazırlık Puanı", desc: "Tüm sisteminiz için tek puan: performans, VRAM, depolama ve ağ." },
    { slug: "bottleneck-calculator", title: "GTA 6 Darboğaz Hesaplayıcı", desc: "1080p, 1440p ve 4K'da GTA 6 için CPU ve GPU dengesini kontrol edin. Canlı darboğaz yüzdesi, FPS aralığı ve sisteminizi yeniden dengeleyen en küçük yükseltme." },
    { slug: "vram-calculator", title: "GTA 6 VRAM Gereksinimleri Denetleyicisi", desc: "1080p, 1440p ve 4K'da GTA 6 için ihtiyacınız olan minimum VRAM'i kontrol edin. 6 GB, 8 GB, 12 GB ve 16 GB kartlar için karar." },
    { slug: "fps-calculator", title: "GTA 6 FPS Hesaplayıcı", desc: "GPU'nuz için 1080p, 1440p ve 4K'da Düşük, Orta, Yüksek ve Ultra ayarlarında kare hızını tahmin edin." },
    { slug: "gpu-tier-list", title: "GTA 6 GPU Katman Listesi", desc: "GTA 6 için en iyi ekran kartları, katmana göre sıralandı." },
    { slug: "interactive-map", title: "GTA 6 İnteraktif Harita", desc: "GTA 6 haritası için Leonida gezgini ve boyut karşılaştırması." },
    { slug: "pre-order-tracker", title: "GTA 6 Nereden Alınır: Sürümler ve Kanallar Karşılaştırması", desc: "GTA 6'yı nereden alabilirsiniz, kanala göre karşılaştırıldı." },
    { slug: "edition-comparison", title: "GTA 6 Sürüm Seçici", desc: "Her GTA 6 sürümü karşılaştırıldı: bonuslar, fiyat ve her birinin açtıkları." },
    { slug: "internet-speed-check", title: "GTA 6 İnternet Hızı Danışmanı", desc: "Bağlantınızın GTA 6 indirmeleri ve Online için yeterince hızlı olup olmadığını kontrol edin." },
    { slug: "price-by-country", title: "GTA 6 Ülkelere Göre Fiyat", desc: "GTA 6 fiyatı ülkelere göre yerel para birimiyle." },
    { slug: "economy-calculator", title: "GTA 6 Para ve İşletme Getiri Hesaplayıcı", desc: "GTA$ kazanmanın en hızlı yolunu ve hangi işletmelerin önce kendini amorti ettiğini bulun." },
    { slug: "gta-6-tracker", title: "GTA 6 Lansman Kilometre Taşları", desc: "GTA 6 için lansman kilometre taşları ve tamamlanan ön yükleme pencereleri." },
    { slug: "settings-optimizer", title: "Grafik Ayarları Optimize Edici", desc: "Hedef FPS'iniz ve donanımınız için grafik ayarlarını ayarlayın." },
    { slug: "hardware-comparison", title: "Donanım Karşılaştırması", desc: "GTA 6 için iki GPU veya CPU'yu başa baş karşılaştırın." },
    { slug: "server-status", title: "GTA 6 Sunucu Durumu: Sunucular Çöktü mü?", desc: "GTA 6'nın çökecek sunucusu yok — 19 Kasım 2026'da çevrimiçi modu olmayan tek oyunculu bir oyun olarak çıktı. Bağlı olduğu üç hizmeti kontrol edin: Rockstar Authentication, PlayStation Network ve Xbox ağı; 6 Aralık 2026'da el ile kontrol edildi, resmi sayfalar bağlantılı." },
    { slug: "preload-tracker", title: "GTA 6 Ön Yükleme Geçmişi ve Güncelleme Programı", desc: "GTA 6 ön yükleme geçmişi ve güncelleme programı: lansman ön yüklemesi (10–19 Kas 2026), başlık güncellemeleri 1.002.000, 1.002.001 ve en son yama 01.003.000 (30 Kas, resmî notlarla). DLC duyurulmadı. Son kontrol 6 Ara 2026." },
    { slug: "vehicle-comparison", title: "GTA 6 Araç Karşılaştırması | Puanlar, Kayıt Ücreti ve Satış Değeri", desc: "GTA 6 araçlarını oyundaki 10 üzerinden beş puan — Hız, Hızlanma, Asfalt Yol Tutuşu, Arazi Yol Tutuşu, Dayanıklılık — artı kayıt ücreti ve satış değeri üzerinden başa baş karşılaştırın. Henüz ölçülmüş bir azami hız yok; bu araç, oyunun gösterdiği rakamları gösteriyor. Son kontrol 10 Ara 2026." },
    { slug: "weapon-comparison", title: "GTA 6 Silah Karşılaştırması | Puanlar, Şarjör ve Fiyat", desc: "GTA 6'nın 53 temel silahını Hasar, İsabet, Kullanım ve Menzil — oyundaki 10 üzerinden dört puan — artı şarjör boyutu, atış modu ve fiyat üzerinden karşılaştırın. Oyunda atış hızı istatistiği yok; bu araç, oyunun gösterdiği rakamları gösteriyor. Son kontrol 10 Ara 2026." },
    { slug: "generators", title: "GTA 6 İsim Oluşturucu", desc: "Karakter adları, ekip etiketleri, plakalar, radyo çağrı işaretleri ve oyuncu etiketleri — anında oluşturulur.", url: "/tr/generators", tags: "name generator isim oluşturucu gta 6" },
    { slug: "business-tracker", title: "GTA 6 İşletme Takipçisi", desc: "GTA 6 işletme hesaplayıcı ve takipçisi: henüz hiçbir işletme satın alınamıyor; 12 Leonida işletmesini takip edin, kendi rakamlarınızla geri ödemeyi simüle edin ve hikâye para yöntemlerini karşılaştırın." },
    { slug: "cheats", title: "GTA 6 Hileleri: Xbox ve PS5 için 19 Doğrulanmış Kod", desc: "Xbox ve PS5 için doğrulanmış 19 GTA 6 hilesi: D-pad tuş sıraları, etkiler ve kilit açma koşulları. Bulunan kod: 61'de 19, 11 Ara 2026'da güncellendi." },
    { slug: "wallpaper-maker", title: "GTA 6 Duvar Kağıdı Oluşturucu", desc: "GTA 6 ekran görüntünü telefon, 4K, masaüstü veya ultrawide duvar kağıdına dönüştür. Yükleme yok, filigran yok.", tags: "duvar kağıdı wallpaper 4k telefon masaüstü gta 6" },
    { slug: "250000-money", title: "$250,000: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Anında 250.000 $ verir Hikâyeyi bitir. Yukarı, Sağ, Aşağı, Sol, Yukarı, Sol, Aşağı, Sağ.", url: "/tr/tools/cheats/250000-money" },
    { slug: "body-armor", title: "Body Armor: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Ekipmanına zırh ekler 100 antrenman tamamla. Aşağı, Yukarı, Sol, Yukarı, Yukarı, Yukarı, Yukarı, Yukarı, Aşağı, Aşağı.", url: "/tr/tools/cheats/body-armor" },
    { slug: "raise-heat-level", title: "Raise Heat Level: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Harita genelinde ısı seviyeni yükseltir 3 yıldızlı aranma seviyesinden 25 kez kurtul. Sol, Aşağı, Sağ, Aşağı, Yukarı, Aşağı, Yukarı.", url: "/tr/tools/cheats/raise-heat-level" },
    { slug: "unlimited-focus", title: "Unlimited Focus: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Odaklanma hiç bitmez Hikâyeyi bitir. Aşağı, Yukarı, Yukarı, Aşağı, Yukarı, Aşağı, Yukarı, Aşağı, Yukarı, Sağ.", url: "/tr/tools/cheats/unlimited-focus" },
    { slug: "attack-force", title: "Attack Force: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Mermiler ve yakın dövüş saldırıları hedefleri çarpma anında fırlatır Hikâyeyi bitir. Aşağı, Yukarı, Sol, Sol, Sağ, Aşağı, Aşağı, Yukarı, Aşağı.", url: "/tr/tools/cheats/attack-force" },
    { slug: "cycle-weather", title: "Cycle Weather: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Hava durumunu değiştirir Hikâyeyi bitir. Aşağı, Sağ, Yukarı, Aşağı, Sağ, Yukarı, Sağ.", url: "/tr/tools/cheats/cycle-weather" },
    { slug: "spawn-hvy-bulldozer", title: "Spawn HVY Bulldozer: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Bir HVY Bulldozer çıkarır HVY Bulldozer'ı İlerleme menüsünde keşfet. Sol, Yukarı, Sağ, Aşağı, Sol, Sağ, Sağ, Aşağı.", url: "/tr/tools/cheats/spawn-hvy-bulldozer" },
    { slug: "spawn-mtl-pumper", title: "Spawn MTL Pumper: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Bir MTL Pumper çıkarır MTL Pumper'ı İlerleme menüsünde keşfet. Sol, Yukarı, Sağ, Aşağı, Sol, Sağ, Sağ, Yukarı.", url: "/tr/tools/cheats/spawn-mtl-pumper" },
    { slug: "spawn-maibatsu-boomazoom", title: "Spawn Maibatsu Boomazoom: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Bir Maibatsu Boomazoom çıkarır 5 alışveriş mücadelesi tamamla. Sol, Yukarı, Sağ, Aşağı, Sol, Sol, Yukarı, Sol.", url: "/tr/tools/cheats/spawn-maibatsu-boomazoom" },
    { slug: "max-ammo", title: "Max Ammo: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Tüm mermileri maksimuma doldurur Atış poligonlarında 25 bronz veya daha iyi madalya kazan. Aşağı, Yukarı, Sağ, Aşağı, Sol, Sol, Yukarı, Yukarı, Aşağı, Sol.", url: "/tr/tools/cheats/max-ammo" },
    { slug: "infinite-ammo", title: "Infinite Ammo: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Mermi hiç bitmez Atış poligonlarında 25 gümüş veya daha iyi madalya kazan. Aşağı, Yukarı, Sağ, Aşağı, Sol, Sol, Yukarı, Aşağı, Aşağı, Aşağı.", url: "/tr/tools/cheats/infinite-ammo" },
    { slug: "no-reload", title: "No Reload: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Mermi hiç bitmez, yeniden doldurmaya gerek yok Atış poligonlarında 25 altın madalya kazan. Aşağı, Yukarı, Sağ, Aşağı, Sol, Sol, Yukarı, Aşağı, Aşağı, Yukarı.", url: "/tr/tools/cheats/no-reload" },
    { slug: "exploding-balls", title: "Exploding Balls: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Spor topları çarpınca patlar 20 düşmana patlayıcı hasar ver. Aşağı, Yukarı, Sol, Sol, Sağ, Aşağı, Aşağı, Yukarı, Sağ.", url: "/tr/tools/cheats/exploding-balls" },
    { slug: "vehicle-force", title: "Vehicle Force: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Araç çarpışmaları hedefleri fırlatır Bir araçla 25 düşman öldür (sivilleri ezmek de sayılır). Aşağı, Yukarı, Sol, Sol, Sağ, Aşağı, Sol, Yukarı, Aşağı.", url: "/tr/tools/cheats/vehicle-force" },
    { slug: "cataclysm", title: "Cataclysm: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Dünyayı bulanık dumanla doldurur Martha'nın Vamos'unu İlerleme menüsünde keşfet. Aşağı, Aşağı, Yukarı, Sağ, Sağ, Yukarı, Sol, Sol, Sağ, Sağ.", url: "/tr/tools/cheats/cataclysm" },
    { slug: "dollhouse", title: "Dollhouse: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Dar en-boy oranlı canlı bir filtre uygular Partnerinle 8 saat geçir. Aşağı, Aşağı, Yukarı, Sağ, Sağ, Yukarı, Sol, Sol, Aşağı, Sağ.", url: "/tr/tools/cheats/dollhouse" },
    { slug: "faded-glory", title: "Faded Glory: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Renkli CRT TV filtresi uygular Partnerinle 50 mağaza soy. Aşağı, Aşağı, Yukarı, Sağ, Sağ, Yukarı, Sol, Sol, Sol, Sağ.", url: "/tr/tools/cheats/faded-glory" },
    { slug: "raise-wanted-level", title: "Raise Wanted Level: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Harita genelinde aranma seviyeni yükseltir 3 yıldızlı aranma seviyesinden 50 kez kurtul. Sol, Aşağı, Sağ, Aşağı, Yukarı, Sağ, Yukarı.", url: "/tr/tools/cheats/raise-wanted-level" },
    { slug: "drunk", title: "Drunk: GTA 6 hilesi, D-pad kodu, etki ve kilit açma", desc: "Seni ve partnerini anında sarhoş eder Alkole 2.500 $ harca. Yukarı, Sol, Sağ, Yukarı, Yukarı, Sol, Sağ, Yukarı, Sol, Sağ.", url: "/tr/tools/cheats/drunk" },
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
        empty.textContent = 'Hiçbir araç "' + q.trim() + '" ile eşleşmiyor. "FPS", "VRAM" veya "bottleneck" deneyin.';
        list.appendChild(empty);
      } else {
        hits.forEach(function (t, i) {
          var a = document.createElement("a");
          a.href = t.url || "/tr/tools/" + t.slug;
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
