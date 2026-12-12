// search.js — header search over a static tool index.
// The source used a live autocomplete over the full content index; this
// static build ships the tool catalogue (titles + descriptions from
// src/lib/ar/tools/registry.ts) and filters it in the browser. Arrow keys move,
// Enter opens, Escape closes. Links to /ar/tools/<slug> (live tools), t.url when set
// (e.g. /ar/generators, which lives outside /ar/tools), or /tools
// for coming-soon entries, matching the source behaviour.
(function () {
  var TOOLS = [
    { slug: "system-requirements", title: "مدقق متطلبات نظام GTA 6", desc: "حكم فوري مقابل المستويات الدنيا والموصى بها والفائقة المقدرة من المجتمع. وحدة معالجة الرسومات ووحدة المعالجة المركزية والذاكرة والتخزين.", tags: "gpu cpu ram" },
    { slug: "download-time", title: "حاسبة وقت تنزيل GTA 6", desc: "قدّر كم سيستغرق التثبيت الأساسي البالغ نحو 212 غيغابايت على اتصالك، مع حساب تحديث ما قبل الإطلاق.", tags: "download gb" },
    { slug: "storage-planner", title: "مخطط تخزين GTA 6", desc: "خصص كل غيغابايت: التثبيت الأساسي وتحديث ما قبل الإطلاق والمحتوى الموسمي القابل للتنزيل وهامش آمن للتحديثات.", tags: "storage gb" },
    { slug: "add-to-calendar", title: "مذكّر تاريخ إصدار GTA 6", desc: "أضف إطلاق GTA 6 إلى تقويمك حسب منطقتك الزمنية.", tags: "calendar google apple outlook" },
    { slug: "readiness-score", title: "نتيجة جاهزية GTA 6", desc: "نتيجة واحدة لجهازك كله: الأداء وذاكرة الفيديو والتخزين والشبكة.", tags: "readiness score" },
    { slug: "bottleneck-calculator", title: "حاسبة عنق زجاجة GTA 6", desc: "تحقق من توازن وحدة المعالجة المركزية ووحدة معالجة الرسومات للعبة GTA 6 بدقة 1080p و1440p و4K. نسبة عنق زجاجة مباشرة ونطاق معدل الإطارات وأصغر ترقية تعيد توازن جهازك.", tags: "bottleneck cpu gpu fps" },
    { slug: "vram-calculator", title: "مدقق متطلبات ذاكرة فيديو GTA 6", desc: "تحقق من الحد الأدنى لذاكرة الفيديو التي تحتاجها للعبة GTA 6 بدقة 1080p و1440p و4K. حكم لبطاقات 6 غيغابايت و8 غيغابايت و12 غيغابايت و16 غيغابايت.", tags: "vram gpu" },
    { slug: "fps-calculator", title: "حاسبة معدل إطارات GTA 6", desc: "قدّر معدل الإطارات لوحدة معالجة الرسومات لديك بدقة 1080p و1440p و4K عبر إعدادات منخفضة ومتوسطة وعالية وفائقة.", tags: "fps" },
    { slug: "gpu-tier-list", title: "قائمة مستويات وحدة معالجة الرسومات في GTA 6", desc: "أفضل بطاقات الرسومات للعبة GTA 6، مرتبة حسب المستوى.", tags: "gpu tier list" },
    { slug: "interactive-map", title: "الخريطة التفاعلية للعبة GTA 6", desc: "مستكشف ليونيدا ومقارنة أحجام لخريطة GTA 6.", tags: "map leonida" },
    { slug: "pre-order-tracker", title: "أين تشتري GTA 6: مقارنة الإصدارات والقنوات", desc: "أين تشتري GTA 6، مقارنة حسب القناة.", tags: "pre-order preorder" },
    { slug: "edition-comparison", title: "منتقي إصدارات GTA 6", desc: "مقارنة بين كل إصدارات GTA 6: المكافآت والسعر وما يفتحه كل إصدار.", tags: "edition" },
    { slug: "internet-speed-check", title: "مستشار سرعة الإنترنت في GTA 6", desc: "تحقق مما إذا كان اتصالك سريعا بما يكفي لتنزيلات GTA 6 واللعب عبر الإنترنت.", tags: "internet speed" },
    { slug: "price-by-country", title: "سعر GTA 6 حسب البلد", desc: "سعر GTA 6 حسب البلد بالعملة المحلية.", tags: "price" },
    { slug: "economy-calculator", title: "حاسبة المال وعائد الأعمال للعبة GTA 6", desc: "اعرف أسرع طريقة لكسب GTA$ وأي الأعمال تسترد تكلفتها أولا.", tags: "economy money" },
    { slug: "gta-6-tracker", title: "معالم إطلاق GTA 6", desc: "معالم الإطلاق ونوافذ التحميل المسبق المكتملة للعبة GTA 6.", tags: "tracker launch milestones" },
    { slug: "settings-optimizer", title: "محسّن إعدادات الرسومات", desc: "اضبط إعدادات الرسومات لمعدل الإطارات المستهدف وجهازك.", tags: "settings graphics fps" },
    { slug: "hardware-comparison", title: "مقارنة الأجهزة", desc: "قارن وحدتي معالجة رسومات أو وحدتي معالجة مركزية وجهًا لوجه لـ GTA 6.", tags: "hardware gpu cpu" },
    { slug: "server-status", title: "حالة خوادم GTA 6: هل الخوادم متوقفة؟", desc: "لا خوادم لدى GTA 6 لتتعطل — فقد صدرت في 19 نوفمبر 2026 لعبة فردية بلا طور على الإنترنت. تحقق من الخدمات الثلاث التي تعتمد عليها: Rockstar Authentication وPlayStation Network وشبكة Xbox، وقد فُحصت يدويًا في 6 ديسمبر 2026، مع روابط للصفحات الرسمية.", tags: "server status" },
    { slug: "preload-tracker", title: "سجل التحميل المسبق للعبة GTA 6 وجدول التحديثات", desc: "سجل التحميل المسبق للعبة GTA 6 وجدول التحديثات: التحميل المسبق للإطلاق (10–19 نوفمبر 2026)، وتحديثات 1.002.000 و 1.002.001 وأحدث تصحيح 01.003.000 (30 نوفمبر، مع ملاحظات رسمية). لم يُعلن عن أي DLC. آخر تحقق 6 ديسمبر 2026.", tags: "preload patch" },
    { slug: "vehicle-comparison", title: "مقارنة مركبات GTA 6 | التقييمات وتكلفة التسجيل وقيمة البيع", desc: "قارن مركبات GTA 6 وجهًا لوجه وفق التقييمات الخمسة داخل اللعبة من 10 — السرعة والتسارع والتحكم على الأسفلت والتحكم على الطرق الوعرة والمتانة — إضافة إلى تكلفة التسجيل وقيمة البيع. لا توجد سرعة قصوى مقيسة بعد؛ وهذه الأداة تعرض الأرقام التي تعرضها اللعبة. آخر تحقق 10 ديسمبر 2026.", tags: "vehicle" },
    { slug: "weapon-comparison", title: "مقارنة أسلحة GTA 6 | التقييمات والمخزن والسعر", desc: "قارن الأسلحة الأساسية الـ53 في GTA 6 من حيث الضرر والدقة وسرعة التحكم والمدى — التقييمات الأربعة داخل اللعبة من 10 — إضافة إلى حجم المخزن ووضع الإطلاق والسعر. لا توجد إحصائية لمعدل إطلاق النار في اللعبة؛ وهذه الأداة تعرض الأرقام التي تعرضها اللعبة. آخر تحقق 10 ديسمبر 2026.", tags: "weapon" },
    { slug: "generators", title: "مولد أسماء GTA 6", desc: "أسماء الشخصيات، ووسوم الطواقم، ولوحات الترخيص، وإشارات النداء اللاسلكية، وأسماء اللاعبين — تُنشأ فورًا.", url: "/ar/generators", tags: "name generator مولد الأسماء gta 6" },
    { slug: "business-tracker", title: "متتبع أعمال GTA 6", desc: "حاسبة ومتتبع أعمال GTA 6: لا يمكن شراء أي عمل بعد، لذا تتبع أعمال Leonida الـ12، وحاكِ الاسترداد بأرقامك الخاصة، وقارن طرق كسب المال في القصة.", tags: "business" },
    { slug: "cheats", title: "رموز الغش في GTA 6 لأجهزة Xbox و PS5: 19 رمزًا موثقًا", desc: "رموز الغش الموثقة في GTA 6 لأجهزة Xbox و PS5 وعددها 19، مع تسلسلات أزرار لوحة الاتجاهات والتأثيرات وشروط الفتح. تم العثور على 19 رمزًا من 61، حُدث في 11 ديسمبر 2026." },
    { slug: "wallpaper-maker", title: "صانع خلفيات GTA 6", desc: "حوّل لقطة الشاشة من GTA 6 إلى خلفية للهاتف أو 4K أو سطح المكتب أو الشاشات فائقة الاتساع. دون رفع ودون علامة مائية.", tags: "خلفية wallpaper 4k هاتف سطح المكتب gta 6" },
    { slug: "250000-money", title: "غش $250,000 في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يمنحك 250,000 دولار فورًا أكمل القصة. أعلى, يمين, أسفل, يسار, أعلى, يسار, أسفل, يمين.", url: "/ar/tools/cheats/250000-money" },
    { slug: "body-armor", title: "غش Body Armor في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يضيف درعًا واقيًا إلى عتادك أكمل 100 تمرين رياضي. أسفل, أعلى, يسار, أعلى, أعلى, أعلى, أعلى, أعلى, أسفل, أسفل.", url: "/ar/tools/cheats/body-armor" },
    { slug: "raise-heat-level", title: "غش Raise Heat Level في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يرفع مستوى الحرارة لديك في جميع أنحاء الخريطة تخلص من مستوى مطلوبية 3 نجوم 25 مرة. يسار, أسفل, يمين, أسفل, أعلى, أسفل, أعلى.", url: "/ar/tools/cheats/raise-heat-level" },
    { slug: "unlimited-focus", title: "غش Unlimited Focus في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "التركيز لا ينفد أبدًا أكمل القصة. أسفل, أعلى, أعلى, أسفل, أعلى, أسفل, أعلى, أسفل, أعلى, يمين.", url: "/ar/tools/cheats/unlimited-focus" },
    { slug: "attack-force", title: "غش Attack Force في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "الرصاص وهجمات القتال اليدوي تُطيح بالأهداف عند الإصابة أكمل القصة. أسفل, أعلى, يسار, يسار, يمين, أسفل, أسفل, أعلى, أسفل.", url: "/ar/tools/cheats/attack-force" },
    { slug: "cycle-weather", title: "غش Cycle Weather في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يبدّل الطقس أكمل القصة. أسفل, يمين, أعلى, أسفل, يمين, أعلى, يمين.", url: "/ar/tools/cheats/cycle-weather" },
    { slug: "spawn-hvy-bulldozer", title: "غش Spawn HVY Bulldozer في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يستدعي جرافة HVY اكتشف جرافة HVY في قائمة التقدم. يسار, أعلى, يمين, أسفل, يسار, يمين, يمين, أسفل.", url: "/ar/tools/cheats/spawn-hvy-bulldozer" },
    { slug: "spawn-mtl-pumper", title: "غش Spawn MTL Pumper في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يستدعي شاحنة إطفاء MTL اكتشف شاحنة MTL في قائمة التقدم. يسار, أعلى, يمين, أسفل, يسار, يمين, يمين, أعلى.", url: "/ar/tools/cheats/spawn-mtl-pumper" },
    { slug: "spawn-maibatsu-boomazoom", title: "غش Spawn Maibatsu Boomazoom في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يستدعي دراجة Maibatsu Boomazoom أكمل 5 تحديات تسوق. يسار, أعلى, يمين, أسفل, يسار, يسار, أعلى, يسار.", url: "/ar/tools/cheats/spawn-maibatsu-boomazoom" },
    { slug: "max-ammo", title: "غش Max Ammo في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يملأ كل الذخيرة إلى الحد الأقصى اربح 25 ميدالية برونزية أو أفضل في ميادين الرماية. أسفل, أعلى, يمين, أسفل, يسار, يسار, أعلى, أعلى, أسفل, يسار.", url: "/ar/tools/cheats/max-ammo" },
    { slug: "infinite-ammo", title: "غش Infinite Ammo في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "الذخيرة لا تنفد أبدًا اربح 25 ميدالية فضية أو أفضل في ميادين الرماية. أسفل, أعلى, يمين, أسفل, يسار, يسار, أعلى, أسفل, أسفل, أسفل.", url: "/ar/tools/cheats/infinite-ammo" },
    { slug: "no-reload", title: "غش No Reload في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "الذخيرة لا تنفد أبدًا ولا حاجة لإعادة التلقيم اربح 25 ميدالية ذهبية في ميادين الرماية. أسفل, أعلى, يمين, أسفل, يسار, يسار, أعلى, أسفل, أسفل, أعلى.", url: "/ar/tools/cheats/no-reload" },
    { slug: "exploding-balls", title: "غش Exploding Balls في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "كرات الرياضة تنفجر عند الاصطدام أصب 20 عدوًا بضرر متفجر. أسفل, أعلى, يسار, يسار, يمين, أسفل, أسفل, أعلى, يمين.", url: "/ar/tools/cheats/exploding-balls" },
    { slug: "vehicle-force", title: "غش Vehicle Force في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "اصطدامات المركبات تُطيح بالأهداف اقتل 25 عدوًا بمركبة (دهس المدنيين يُحتسب أيضًا). أسفل, أعلى, يسار, يسار, يمين, أسفل, يسار, أعلى, أسفل.", url: "/ar/tools/cheats/vehicle-force" },
    { slug: "cataclysm", title: "غش Cataclysm في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يملأ العالم بدخان كثيف معتم اكتشف سيارة Martha's Vamos في قائمة التقدم. أسفل, أسفل, أعلى, يمين, يمين, أعلى, يسار, يسار, يمين, يمين.", url: "/ar/tools/cheats/cataclysm" },
    { slug: "dollhouse", title: "غش Dollhouse في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يطبق مرشحًا زاهيًا بنسبة عرض ضيقة اقضِ 8 ساعات مع شريكك. أسفل, أسفل, أعلى, يمين, يمين, أعلى, يسار, يسار, أسفل, يمين.", url: "/ar/tools/cheats/dollhouse" },
    { slug: "faded-glory", title: "غش Faded Glory في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يطبق مرشح تلفاز CRT ملون اسرق 50 متجرًا مع شريكك. أسفل, أسفل, أعلى, يمين, يمين, أعلى, يسار, يسار, يسار, يمين.", url: "/ar/tools/cheats/faded-glory" },
    { slug: "raise-wanted-level", title: "غش Raise Wanted Level في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يرفع مستوى المطلوبية لديك في جميع أنحاء الخريطة تخلص من مستوى مطلوبية 3 نجوم 50 مرة. يسار, أسفل, يمين, أسفل, أعلى, يمين, أعلى.", url: "/ar/tools/cheats/raise-wanted-level" },
    { slug: "drunk", title: "غش Drunk في GTA 6: رمز لوحة الاتجاهات والتأثير وشرط الفتح", desc: "يجعلك أنت وشريكك ثملين فورًا أنفق 2,500 دولار على الكحول. أعلى, يسار, يمين, أعلى, أعلى, يسار, يمين, أعلى, يسار, يمين.", url: "/ar/tools/cheats/drunk" },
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
        empty.textContent = 'لا توجد أدوات تطابق "' + q.trim() + '" بعد. جرّب "FPS" أو "VRAM" أو "bottleneck".';
        list.appendChild(empty);
      } else {
        hits.forEach(function (t, i) {
          var a = document.createElement("a");
          a.href = t.url || "/ar/tools/" + t.slug;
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
