// search.js — header search over a static tool index.
// The source used a live autocomplete over the full content index; this
// static build ships the tool catalogue (titles + descriptions from
// src/lib/tools/registry.ts) and filters it in the browser. Arrow keys move,
// Enter opens, Escape closes. Links to /pt/tools/<slug> (live tools), t.url when set
// (e.g. /pt/generators, which lives outside /tools), or /tools
// for coming-soon entries, matching the source behaviour.
(function () {
  var TOOLS = [
    { slug: "system-requirements", title: "Verificador de requisitos do sistema do GTA 6", desc: "Veredito instantâneo em relação aos níveis Mínimo, Recomendado e Ultra estimados pela comunidade. GPU, CPU, RAM e armazenamento." },
    { slug: "download-time", title: "Calculadora de tempo de download do GTA 6", desc: "Estime quanto tempo a instalação base de ~212 GB vai levar na sua conexão, mais o cálculo da atualização pré-lançamento." },
    { slug: "storage-planner", title: "Planejador de armazenamento do GTA 6", desc: "Orce cada gigabyte: instalação base, atualização pré-lançamento, DLC sazonal e margem segura para atualizações." },
    { slug: "add-to-calendar", title: "Lembrete de Data de Lançamento do GTA 6", desc: "Adicione o lançamento de GTA 6 ao seu calendário no seu fuso horário." },
    { slug: "readiness-score", title: "Pontuação de prontidão do GTA 6", desc: "Uma pontuação para todo o seu PC: desempenho, VRAM, armazenamento e rede." },
    { slug: "bottleneck-calculator", title: "Calculadora de gargalos do GTA 6", desc: "Verifique o equilíbrio CPU vs GPU para GTA 6 em 1080p, 1440p e 4K. Porcentagem de gargalo ao vivo, faixa de FPS e o menor upgrade que reequilibra sua máquina." },
    { slug: "vram-calculator", title: "Verificador de requisitos de VRAM do GTA 6", desc: "Verifique a VRAM mínima que você precisa para GTA 6 em 1080p, 1440p e 4K. Veredicto para placas de 6 GB, 8 GB, 12 GB e 16 GB." },
    { slug: "fps-calculator", title: "Calculadora de FPS do GTA 6", desc: "Estime a taxa de quadros para sua GPU em 1080p, 1440p e 4K em Baixo, Médio, Alto e Ultra." },
    { slug: "gpu-tier-list", title: "Lista de níveis de GPU do GTA 6", desc: "As melhores placas de vídeo para GTA 6, classificadas por nível." },
    { slug: "interactive-map", title: "Mapa Interativo do GTA 6", desc: "Explorador de Leonida e comparação de tamanho para o mapa do GTA 6." },
    { slug: "pre-order-tracker", title: "Onde comprar GTA 6: edições e canais comparados", desc: "Onde comprar GTA 6, comparado por canal." },
    { slug: "edition-comparison", title: "Seletor de Edições do GTA 6", desc: "Todas as edições do GTA 6 comparadas: bônus, preço e o que cada uma desbloqueia." },
    { slug: "internet-speed-check", title: "Consultor de Velocidade de Internet do GTA 6", desc: "Verifique se sua conexão é rápida o suficiente para downloads do GTA 6 e Online." },
    { slug: "price-by-country", title: "Preço do GTA 6 por País", desc: "GTA 6 price by country in local currency." },
    { slug: "economy-calculator", title: "GTA 6 Money and ROI de negócio Calculadora", desc: "Descubra a forma mais rápida de ganhar GTA$ e quais negócios se pagam primeiro." },
    { slug: "gta-6-tracker", title: "Marcos do lançamento do GTA 6", desc: "Marcos de lançamento e janelas de pré-carregamento concluídas para GTA 6." },
    { slug: "settings-optimizer", title: "Otimizador de configurações", desc: "Ajuste as configurações gráficas para seu FPS alvo e seu setup." },
    { slug: "hardware-comparison", title: "Comparação de hardware", desc: "Compare duas GPUs ou CPUs frente a frente para o GTA 6." },
    { slug: "server-status", title: "Status do Servidor do GTA 6 | Os Servidores Estão Fora do Ar?", desc: "O GTA 6 não tem servidores que possam cair — foi lançado em 19 nov 2026 como um jogo para um jogador sem modo online. Confira os três serviços dos quais ele depende: Rockstar Authentication, PlayStation Network e Xbox network, verificados manualmente em 6 dez 2026, com as páginas oficiais linkadas." },
    { slug: "preload-tracker", title: "Histórico de pré-carregamento e calendário de atualizações do GTA 6", desc: "Histórico de pré-carregamento e calendário de atualizações do GTA 6: o pré-carregamento de lançamento (10–19 nov 2026), atualizações de título 1.002.000, 1.002.001 e o patch mais recente 01.003.000 (30 nov, com notas oficiais). Nenhum DLC anunciado. Última verificação 6 de dez de 2026." },
    { slug: "vehicle-comparison", title: "Comparação de veículos do GTA 6 | Avaliações, custo de registro e valor de venda", desc: "Compare veículos do GTA 6 frente a frente nas cinco avaliações do jogo de 10 — Velocidade, Aceleração, Manuseio no asfalto, Manuseio off-road, Força — além do custo de registro e do valor de venda. Ainda não existe nenhuma velocidade máxima medida; esta ferramenta mostra os números que o jogo mostra. Última verificação: 10 de dez de 2026." },
    { slug: "weapon-comparison", title: "Comparação de armas do GTA 6 | Avaliações, carregador e preço", desc: "Compare as 53 armas base do GTA 6 em Dano, Precisão, Manuseio e Alcance — as quatro avaliações do jogo de 10 — além do tamanho do carregador, do modo de disparo e do preço. Não existe nenhuma estatística de cadência de tiro no jogo; esta ferramenta mostra os números que o jogo mostra. Última revisão: 10 dez 2026." },
    { slug: "generators", title: "Gerador de nomes do GTA 6", desc: "Nomes de personagem, tags de equipe, placas, indicativos de rádio e gamertags — gerados instantaneamente.", url: "/pt/generators", tags: "name generator gerador de nomes gta 6" },
    { slug: "business-tracker", title: "Rastreador de negócios do GTA 6", desc: "Calculadora e rastreador de negócios do GTA 6: ainda não é possível comprar nenhum negócio; acompanhe os 12 negócios de Leonida, simule o retorno com seus próprios números e compare os métodos de dinheiro do modo história."},
    { slug: "cheats", title: "Cheats de GTA 6 para Xbox e PS5: os 19 códigos verificados", desc: "Os 19 cheats verificados de GTA 6 para Xbox e PS5, com sequências de botões do D-pad, efeitos e requisitos de desbloqueio. Códigos encontrados: 19 de 61, atualizado em 11 dez 2026." },
    { slug: "wallpaper-maker", title: "Criador de papéis de parede do GTA 6", desc: "Transforme sua captura do GTA 6 em papel de parede para celular, 4K, desktop ou ultrawide. Sem upload, sem marca d'água.", tags: "papel de parede wallpaper 4k celular desktop gta 6" },
    { slug: "250000-money", title: "$250,000: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Dá a você US$ 250.000 na hora Termine a história. Cima, Direita, Baixo, Esquerda, Cima, Esquerda, Baixo, Direita.", url: "/pt/tools/cheats/250000-money" },
    { slug: "body-armor", title: "Body Armor: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Adiciona colete à prova de balas ao seu equipamento Complete 100 treinos. Baixo, Cima, Esquerda, Cima, Cima, Cima, Cima, Cima, Baixo, Baixo.", url: "/pt/tools/cheats/body-armor" },
    { slug: "raise-heat-level", title: "Raise Heat Level: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Aumenta seu nível de calor em todo o mapa Perca um nível de procurado de 3 estrelas 25 vezes. Esquerda, Baixo, Direita, Baixo, Cima, Baixo, Cima.", url: "/pt/tools/cheats/raise-heat-level" },
    { slug: "unlimited-focus", title: "Unlimited Focus: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "O foco nunca acaba Termine a história. Baixo, Cima, Cima, Baixo, Cima, Baixo, Cima, Baixo, Cima, Direita.", url: "/pt/tools/cheats/unlimited-focus" },
    { slug: "attack-force", title: "Attack Force: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Balas e ataques corpo a corpo lançam os alvos com o impacto Termine a história. Baixo, Cima, Esquerda, Esquerda, Direita, Baixo, Baixo, Cima, Baixo.", url: "/pt/tools/cheats/attack-force" },
    { slug: "cycle-weather", title: "Cycle Weather: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Alterna o clima Termine a história. Baixo, Direita, Cima, Baixo, Direita, Cima, Direita.", url: "/pt/tools/cheats/cycle-weather" },
    { slug: "spawn-hvy-bulldozer", title: "Spawn HVY Bulldozer: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Gera uma HVY Bulldozer Descubra a HVY Bulldozer no menu Progresso. Esquerda, Cima, Direita, Baixo, Esquerda, Direita, Direita, Baixo.", url: "/pt/tools/cheats/spawn-hvy-bulldozer" },
    { slug: "spawn-mtl-pumper", title: "Spawn MTL Pumper: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Gera um MTL Pumper Descubra o MTL Pumper no menu Progresso. Esquerda, Cima, Direita, Baixo, Esquerda, Direita, Direita, Cima.", url: "/pt/tools/cheats/spawn-mtl-pumper" },
    { slug: "spawn-maibatsu-boomazoom", title: "Spawn Maibatsu Boomazoom: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Gera uma Maibatsu Boomazoom Complete 5 desafios de compras. Esquerda, Cima, Direita, Baixo, Esquerda, Esquerda, Cima, Esquerda.", url: "/pt/tools/cheats/spawn-maibatsu-boomazoom" },
    { slug: "max-ammo", title: "Max Ammo: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Enche toda a munição ao máximo Ganhe 25 medalhas de bronze ou superiores nos campos de tiro. Baixo, Cima, Direita, Baixo, Esquerda, Esquerda, Cima, Cima, Baixo, Esquerda.", url: "/pt/tools/cheats/max-ammo" },
    { slug: "infinite-ammo", title: "Infinite Ammo: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "A munição nunca acaba Ganhe 25 medalhas de prata ou superiores nos campos de tiro. Baixo, Cima, Direita, Baixo, Esquerda, Esquerda, Cima, Baixo, Baixo, Baixo.", url: "/pt/tools/cheats/infinite-ammo" },
    { slug: "no-reload", title: "No Reload: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "A munição nunca acaba e não é preciso recarregar Ganhe 25 medalhas de ouro nos campos de tiro. Baixo, Cima, Direita, Baixo, Esquerda, Esquerda, Cima, Baixo, Baixo, Cima.", url: "/pt/tools/cheats/no-reload" },
    { slug: "exploding-balls", title: "Exploding Balls: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "As bolas esportivas explodem com o impacto Atinja 20 inimigos com dano explosivo. Baixo, Cima, Esquerda, Esquerda, Direita, Baixo, Baixo, Cima, Direita.", url: "/pt/tools/cheats/exploding-balls" },
    { slug: "vehicle-force", title: "Vehicle Force: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Colisões com veículos lançam os alvos Mate 25 inimigos com um veículo (atropelar civis também conta). Baixo, Cima, Esquerda, Esquerda, Direita, Baixo, Esquerda, Cima, Baixo.", url: "/pt/tools/cheats/vehicle-force" },
    { slug: "cataclysm", title: "Cataclysm: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Enche o mundo de fumaça densa Descubra o Vamos de Martha no menu Progresso. Baixo, Baixo, Cima, Direita, Direita, Cima, Esquerda, Esquerda, Direita, Direita.", url: "/pt/tools/cheats/cataclysm" },
    { slug: "dollhouse", title: "Dollhouse: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Aplica um filtro vívido com proporção de tela estreita Passe 8 horas com sua parceira. Baixo, Baixo, Cima, Direita, Direita, Cima, Esquerda, Esquerda, Baixo, Direita.", url: "/pt/tools/cheats/dollhouse" },
    { slug: "faded-glory", title: "Faded Glory: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Aplica um filtro de TV CRT em cores Roube 50 lojas com sua parceira. Baixo, Baixo, Cima, Direita, Direita, Cima, Esquerda, Esquerda, Esquerda, Direita.", url: "/pt/tools/cheats/faded-glory" },
    { slug: "raise-wanted-level", title: "Raise Wanted Level: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Aumenta seu nível de procurado em todo o mapa Perca um nível de procurado de 3 estrelas 50 vezes. Esquerda, Baixo, Direita, Baixo, Cima, Direita, Cima.", url: "/pt/tools/cheats/raise-wanted-level" },
    { slug: "drunk", title: "Drunk: cheat de GTA 6, código D-pad, efeito e desbloqueio", desc: "Deixa você e sua parceira bêbados na hora Gaste US$ 2.500 em álcool. Cima, Esquerda, Direita, Cima, Cima, Esquerda, Direita, Cima, Esquerda, Direita.", url: "/pt/tools/cheats/drunk" },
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
          a.href = t.url || "/pt/tools/" + t.slug;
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
