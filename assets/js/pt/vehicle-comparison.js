// vehicle-comparison.js — GTA 6 Vehicle Comparison page logic.
// The browse-all table, best strip and default comparison are static HTML
// (SEO/GEO content). This module owns the interactive bits: the A/B picker,
// class filter, table search, share URLs, and the "Last checked" stamps
// (single source of truth = data/vehicles.json, embedded below as DATA).
// It never invents a stat, price or date: every row comes from DATA.

var DATA = {
  "coverage": {
    "note": "Phase 1: 115 vehicles with published in-game ratings; Standout variants excluded. Watercraft and Aircraft have no published stats in any source checked, so no rows ship for those classes yet. Roster base 277 per IGN (updated 21 Nov 2026).",
    "rosterBase": 277,
    "vehicles": 115
  },
  "lastChecked": "2026-11-24",
  "vehicles": [
    {
      "aliases": [],
      "class": "Coupes",
      "era": "2000s",
      "id": "ubermacht-apoc",
      "location": null,
      "maker": "Ubermacht",
      "name": "Ubermacht Apoc",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 5.4,
        "asphaltHandling": 4.3,
        "offRoadHandling": 4.1,
        "speed": 4.8,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [
        "Blista Compact"
      ],
      "class": "Coupes",
      "era": "1980s",
      "id": "dinka-blista-85",
      "location": null,
      "maker": "Dinka",
      "name": "'85 Dinka Blista",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 4.7,
        "asphaltHandling": 3.8,
        "offRoadHandling": 4.2,
        "speed": 4.5,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Coupes",
      "era": "2020s",
      "id": "ubermacht-cypher",
      "location": null,
      "maker": "Ubermacht",
      "name": "Ubermacht Cypher",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 7.2,
        "asphaltHandling": 4.9,
        "offRoadHandling": 4.5,
        "speed": 6.5,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Coupes",
      "era": "1990s",
      "id": "annis-elegy-90",
      "location": null,
      "maker": "Annis",
      "name": "'90 Annis Elegy",
      "notes": [
        "Manuseio no asfalto contestado: o tracker.gg indica 4,8; a PlayDay.One indica 4,9, publicado como 4,9."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 6.4,
        "asphaltHandling": 4.9,
        "offRoadHandling": 3.9,
        "speed": 5.5,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Coupes",
      "era": "1980s",
      "id": "karin-futo-85",
      "location": null,
      "maker": "Karin",
      "name": "'85 Karin Futo",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 4.5,
        "asphaltHandling": 3.5,
        "offRoadHandling": 4.2,
        "speed": 4.3,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Coupes",
      "era": "1930s",
      "id": "vapid-hustler-32",
      "location": null,
      "maker": "Vapid",
      "name": "'32 Vapid Hustler",
      "notes": [],
      "registerCost": 21900,
      "sellValue": 6545,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-21",
          "field": "stats",
          "name": "IGN — Vehicles guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Vehicles"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "IGN — Vehicles guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Sportskeeda — 10 most expensive cars in GTA 6",
          "url": "https://www.sportskeeda.com/esports/expensive-cars-gta-6-prices"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "Gurugamer — Top 10 Highest Value Cars in GTA 6",
          "url": "https://gurugamer.com/pc-console/top-10-highest-value-cars-in-gta-6-and-what-they-actually-cost-27605"
        }
      ],
      "specialist": "Hot Rods",
      "stats": {
        "acceleration": 2.7,
        "asphaltHandling": 3.3,
        "offRoadHandling": 3.0,
        "speed": 3.2,
        "strength": 3.0
      },
      "tracker": "Standard",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Coupes",
      "era": "2010s",
      "id": "ascot-paragon",
      "location": null,
      "maker": "Ascot",
      "name": "Ascot Paragon",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 7.2,
        "asphaltHandling": 5.8,
        "offRoadHandling": 3.9,
        "speed": 6.2,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Coupes",
      "era": "2000s",
      "id": "maibatsu-penumbra",
      "location": null,
      "maker": "Maibatsu",
      "name": "Maibatsu Penumbra",
      "notes": [
        "Velocidade contestada: o tracker.gg indica 5,3; a PlayDay.One indica 5,2, publicado como 5,2."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 5.7,
        "asphaltHandling": 4.2,
        "offRoadHandling": 4.3,
        "speed": 5.2,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [
        "82 Imponte Runner"
      ],
      "class": "Coupes",
      "era": "1980s",
      "id": "imponte-ruiner-82",
      "location": null,
      "maker": "Imponte",
      "name": "'82 Imponte Ruiner",
      "notes": [
        "Nome contestado: a PlayDay.One imprime «82 Imponte Runner»; o tracker.gg imprime «82 Ruiner», publicado como Ruiner com a alternativa nos aliases."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Muscle",
      "stats": {
        "acceleration": 4.6,
        "asphaltHandling": 3.7,
        "offRoadHandling": 4.1,
        "speed": 4.5,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Muscle Cars",
      "era": "1970s",
      "id": "declasse-tulip-72",
      "location": null,
      "maker": "Declasse",
      "name": "'72 Declasse Tulip",
      "notes": [
        "Velocidade e manuseio no asfalto contestados: o tracker.gg indica 5,0 / 3,3; a PlayDay.One indica 5,1 / 3,4, publicado como os valores da PlayDay.One."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Muscle",
      "stats": {
        "acceleration": 4.8,
        "asphaltHandling": 3.4,
        "offRoadHandling": 3.9,
        "speed": 5.1,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Muscle Cars",
      "era": "1960s",
      "id": "dundreary-chino-65",
      "location": null,
      "maker": "Dundreary",
      "name": "'65 Dundreary Chino",
      "notes": [
        "Valor de venda de $5,335 apenas da OP.GG (fonte única, sinalizado). Nenhum custo de registro publicado."
      ],
      "registerCost": null,
      "sellValue": 5335,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "OP.GG — GTA 6 Cars & Vehicles List",
          "url": "https://op.gg/gta6/vehicles"
        }
      ],
      "specialist": "Lowrider",
      "stats": {
        "acceleration": 4.2,
        "asphaltHandling": 3.3,
        "offRoadHandling": 4.0,
        "speed": 3.9,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Muscle Cars",
      "era": "2020s",
      "id": "vapid-dominator-gt",
      "location": null,
      "maker": "Vapid",
      "name": "Vapid Dominator GT",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Muscle",
      "stats": {
        "acceleration": 6.8,
        "asphaltHandling": 5.7,
        "offRoadHandling": 3.9,
        "speed": 6.3,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [
        "Vapid '70 Ganado"
      ],
      "class": "Muscle Cars",
      "era": "1970s",
      "id": "vapid-ganado-70",
      "location": null,
      "maker": "Vapid",
      "name": "'70 Vapid Ganado",
      "notes": [
        "Também publicado como «Vapid Ganado» e «Vapid '70 Ganado»; o nome promocional inicial «Creado» não é usado."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Muscle",
      "stats": {
        "acceleration": 5.3,
        "asphaltHandling": 3.6,
        "offRoadHandling": 4.5,
        "speed": 4.7,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Muscle Cars",
      "era": "2010s",
      "id": "bravado-gauntlet-hellfire",
      "location": null,
      "maker": "Bravado",
      "name": "Bravado Gauntlet Hellfire",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-23",
          "field": "stats",
          "name": "Leonipedia — GTA 6 vehicle list by category",
          "url": "https://leonipedia.com/guides/vehicles-list/"
        },
        {
          "date": "2026-11-23",
          "field": "tracker",
          "name": "Game8 — All Randy's Wishlist Vehicle Locations",
          "url": "https://cloudfront-test.game8.co/games/GTA-6/archives/639137"
        }
      ],
      "specialist": "Muscle",
      "stats": {
        "acceleration": 7.8,
        "asphaltHandling": 5.7,
        "offRoadHandling": 3.6,
        "speed": 7.8,
        "strength": 3.0
      },
      "tracker": "Standard",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Muscle Cars",
      "era": "1970s",
      "id": "imponte-phoenix-77",
      "location": null,
      "maker": "Imponte",
      "name": "'77 Imponte Phoenix",
      "notes": [
        "Manuseio no asfalto contestado: o tracker.gg indica 3,3; a PlayDay.One indica 3,4, publicado como 3,4."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Muscle",
      "stats": {
        "acceleration": 4.7,
        "asphaltHandling": 3.4,
        "offRoadHandling": 4.3,
        "speed": 4.3,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Muscle Cars",
      "era": "1960s",
      "id": "classique-stallion-68",
      "location": null,
      "maker": "Classique",
      "name": "'68 Classique Stallion",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Muscle",
      "stats": {
        "acceleration": 5.7,
        "asphaltHandling": 3.7,
        "offRoadHandling": 4.5,
        "speed": 5.5,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Muscle Cars",
      "era": "1970s",
      "id": "declasse-tulip-m100-78",
      "location": null,
      "maker": "Declasse",
      "name": "'78 Declasse Tulip M-100",
      "notes": [
        "Valor de venda de $2,420 apenas da OP.GG (fonte única, sinalizado). Nenhum custo de registro publicado.",
        "A PlayDay.One imprime o nome como «Tuliop M-100» (erro de digitação); publicado como Tulip M-100."
      ],
      "registerCost": null,
      "sellValue": 2420,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "OP.GG — GTA 6 Cars & Vehicles List",
          "url": "https://op.gg/gta6/vehicles"
        }
      ],
      "specialist": "Muscle",
      "stats": {
        "acceleration": 3.7,
        "asphaltHandling": 3.2,
        "offRoadHandling": 3.8,
        "speed": 3.7,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Muscle Cars",
      "era": "1960s",
      "id": "invetero-coquette-64",
      "location": null,
      "maker": "Invetero",
      "name": "Invetero Coquette '64",
      "notes": [
        "Estatísticas apenas do tracker.gg; os preços coincidem em Sportskeeda, Gurugamer e Overgear."
      ],
      "registerCost": 29150,
      "sellValue": 12320,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Sportskeeda — 10 most expensive cars in GTA 6",
          "url": "https://www.sportskeeda.com/esports/expensive-cars-gta-6-prices"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "Gurugamer — Top 10 Highest Value Cars in GTA 6",
          "url": "https://gurugamer.com/pc-console/top-10-highest-value-cars-in-gta-6-and-what-they-actually-cost-27605"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Overgear — GTA 6 Most Expensive Vehicles",
          "url": "https://overgear.com/guides/gta-6/most-expensive-vehicles/"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 5.7,
        "asphaltHandling": 3.3,
        "offRoadHandling": 4.4,
        "speed": 5.9,
        "strength": 3.0
      },
      "tracker": "Standard",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Muscle Cars",
      "era": "1960s",
      "id": "bravado-gauntlet-custom-69",
      "location": null,
      "maker": "Bravado",
      "name": "Bravado Gauntlet Custom '69",
      "notes": [
        "Nenhuma estatística publicada encontrada nas fontes consultadas; os preços coincidem em Sportskeeda, Gurugamer e Overgear."
      ],
      "registerCost": 23750,
      "sellValue": 7095,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Sportskeeda — 10 most expensive cars in GTA 6",
          "url": "https://www.sportskeeda.com/esports/expensive-cars-gta-6-prices"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "Gurugamer — Top 10 Highest Value Cars in GTA 6",
          "url": "https://gurugamer.com/pc-console/top-10-highest-value-cars-in-gta-6-and-what-they-actually-cost-27605"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Overgear — GTA 6 Most Expensive Vehicles",
          "url": "https://overgear.com/guides/gta-6/most-expensive-vehicles/"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": null,
        "asphaltHandling": null,
        "offRoadHandling": null,
        "speed": null,
        "strength": null
      },
      "tracker": "Standard",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Muscle Cars",
      "era": "1950s",
      "id": "albany-devanity-59",
      "location": null,
      "maker": "Albany",
      "name": "Albany DeVanity '59",
      "notes": [
        "O tracker.gg lista este carro em Sedans; a IGN lista-o como Muscle, publicado como Muscle Cars segundo a IGN."
      ],
      "registerCost": 21750,
      "sellValue": 6490,
      "sources": [
        {
          "date": "2026-11-21",
          "field": "stats",
          "name": "IGN — Vehicles guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Vehicles"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "IGN — Vehicles guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Vehicles"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Sportskeeda — 10 most expensive cars in GTA 6",
          "url": "https://www.sportskeeda.com/esports/expensive-cars-gta-6-prices"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "Gurugamer — Top 10 Highest Value Cars in GTA 6",
          "url": "https://gurugamer.com/pc-console/top-10-highest-value-cars-in-gta-6-and-what-they-actually-cost-27605"
        }
      ],
      "specialist": "Lowriders",
      "stats": {
        "acceleration": 4.5,
        "asphaltHandling": 3.2,
        "offRoadHandling": 4.2,
        "speed": 4.4,
        "strength": 3.0
      },
      "tracker": "Standard",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Muscle Cars",
      "era": "1950s",
      "id": "albany-hermes-50",
      "location": null,
      "maker": "Albany",
      "name": "Albany Hermes '50",
      "notes": [],
      "registerCost": 21650,
      "sellValue": 6435,
      "sources": [
        {
          "date": "2026-11-21",
          "field": "stats",
          "name": "IGN — Vehicles guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Vehicles"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "IGN — Vehicles guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Sportskeeda — 10 most expensive cars in GTA 6",
          "url": "https://www.sportskeeda.com/esports/expensive-cars-gta-6-prices"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "Gurugamer — Top 10 Highest Value Cars in GTA 6",
          "url": "https://gurugamer.com/pc-console/top-10-highest-value-cars-in-gta-6-and-what-they-actually-cost-27605"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Overgear — GTA 6 Most Expensive Vehicles",
          "url": "https://overgear.com/guides/gta-6/most-expensive-vehicles/"
        }
      ],
      "specialist": "Hot Rods",
      "stats": {
        "acceleration": 6.1,
        "asphaltHandling": 3.8,
        "offRoadHandling": 4.5,
        "speed": 5.5,
        "strength": 3.0
      },
      "tracker": "Standard",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Muscle Cars",
      "era": "1960s",
      "id": "sirius-transgressor-67",
      "location": null,
      "maker": "Sirius",
      "name": "Sirius Transgressor '67",
      "notes": [
        "Nenhuma estatística publicada encontrada nas fontes consultadas; os preços coincidem em Sportskeeda, Gurugamer e Overgear."
      ],
      "registerCost": 21500,
      "sellValue": 6060,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Sportskeeda — 10 most expensive cars in GTA 6",
          "url": "https://www.sportskeeda.com/esports/expensive-cars-gta-6-prices"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "Gurugamer — Top 10 Highest Value Cars in GTA 6",
          "url": "https://gurugamer.com/pc-console/top-10-highest-value-cars-in-gta-6-and-what-they-actually-cost-27605"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Overgear — GTA 6 Most Expensive Vehicles",
          "url": "https://overgear.com/guides/gta-6/most-expensive-vehicles/"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": null,
        "asphaltHandling": null,
        "offRoadHandling": null,
        "speed": null,
        "strength": null
      },
      "tracker": "None",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Off-Road Vehicles",
      "era": "1970s",
      "id": "bf-bandito-77",
      "location": null,
      "maker": "BF",
      "name": "'77 BF Bandito",
      "notes": [
        "Correção da tabela do plano: o plano deixou a aceleração em branco; a PlayDay.One e o tracker.gg concordam em 6,0, asfalto 3,5, força 3,5."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 6.0,
        "asphaltHandling": 3.5,
        "offRoadHandling": 7.6,
        "speed": 3.6,
        "strength": 3.5
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Off-Road Vehicles",
      "era": "1960s",
      "id": "vapid-dominator-buggy-67",
      "location": null,
      "maker": "Vapid",
      "name": "'67 Vapid Dominator Buggy",
      "notes": [
        "Existe uma localização publicada (Paradise Garage, Ch. 2), mas não foi reverificada na data de compilação; a localização fica como null."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 6.1,
        "asphaltHandling": 3.5,
        "offRoadHandling": 6.7,
        "speed": 5.0,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Off-Road Vehicles",
      "era": "2020s",
      "id": "mer-can-blast",
      "location": null,
      "maker": "Mer-Can",
      "name": "Mer-Can Blast",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 3.4,
        "asphaltHandling": 2.5,
        "offRoadHandling": 6.5,
        "speed": 2.0,
        "strength": 3.5
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Off-Road Vehicles",
      "era": "1970s",
      "id": "bf-injection-73",
      "location": null,
      "maker": "BF",
      "name": "'73 BF Injection",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 6.0,
        "asphaltHandling": 3.9,
        "offRoadHandling": 7.3,
        "speed": 5.0,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Off-Road Vehicles",
      "era": "2010s",
      "id": "mer-can-outlaw",
      "location": null,
      "maker": "Mer-Can",
      "name": "Mer-Can Outlaw",
      "notes": [
        "A maior pontuação de Manuseio off-road neste conjunto de dados (8,4)."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 5.8,
        "asphaltHandling": 3.2,
        "offRoadHandling": 8.4,
        "speed": 3.3,
        "strength": 3.5
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Off-Road Vehicles",
      "era": "2010s",
      "id": "hvy-wastelander",
      "location": null,
      "maker": "HVY",
      "name": "HVY Wastelander",
      "notes": [
        "Os valores de velocidade máxima do GTA 5 por vezes atribuídos a este veículo não são dados do GTA 6 e não são publicados."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 3.8,
        "asphaltHandling": 2.6,
        "offRoadHandling": 7.0,
        "speed": 3.1,
        "strength": 3.5
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Pickups",
      "era": "2010s",
      "id": "bravado-bison",
      "location": null,
      "maker": "Bravado",
      "name": "Bravado Bison",
      "notes": [
        "Preços apenas das próprias leituras WAiNK de HowToVideoGame (fonte única)."
      ],
      "registerCost": 9000,
      "sellValue": 1450,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "HowToVideoGame — GTA 6: How to Buy Cars",
          "url": "https://howtovideogame.com/gta-6-buy-cars/"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 4.6,
        "asphaltHandling": 3.8,
        "offRoadHandling": 5.0,
        "speed": 4.2,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Pickups",
      "era": "1990s",
      "id": "bravado-bison-900-95",
      "location": null,
      "maker": "Bravado",
      "name": "'95 Bravado Bison 900",
      "notes": [
        "O tracker.gg lista este modelo como «Bison 9000». A OP.GG indica uma velocidade de 4,3 para o «Bison 900» (fonte única, não é publicado)."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 4.6,
        "asphaltHandling": 2.8,
        "offRoadHandling": 6.7,
        "speed": 4.1,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Pickups",
      "era": "2010s",
      "id": "vapid-caracara-4x4",
      "location": null,
      "maker": "Vapid",
      "name": "Vapid Caracara 4x4",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 5.1,
        "asphaltHandling": 3.3,
        "offRoadHandling": 6.7,
        "speed": 4.2,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Pickups",
      "era": "2010s",
      "id": "karin-contender",
      "location": null,
      "maker": "Karin",
      "name": "Karin Contender",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 5.5,
        "asphaltHandling": 3.4,
        "offRoadHandling": 6.7,
        "speed": 4.5,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Pickups",
      "era": "1980s",
      "id": "declasse-rancher-86",
      "location": null,
      "maker": "Declasse",
      "name": "'86 Declasse Rancher",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 3.1,
        "asphaltHandling": 3.1,
        "offRoadHandling": 6.6,
        "speed": 3.1,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Pickups",
      "era": "2010s",
      "id": "vapid-reclaimer",
      "location": null,
      "maker": "Vapid",
      "name": "Vapid Reclaimer",
      "notes": [
        "Estatísticas contestadas nos quatro valores: o tracker.gg indica 4,3 / 5,5 / 3,5 / 5,0; a PlayDay.One indica 4,0 / 5,3 / 3,2 / 6,7, sem acordo, publicado como os valores da PlayDay.One, sinalizado."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 5.3,
        "asphaltHandling": 3.2,
        "offRoadHandling": 6.7,
        "speed": 4.0,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "single-source"
    },
    {
      "aliases": [],
      "class": "Pickups",
      "era": "2010s",
      "id": "vapid-riata",
      "location": null,
      "maker": "Vapid",
      "name": "Vapid Riata",
      "notes": [
        "Estatísticas apenas da PlayDay.One; o tracker.gg lista um modelo diferente, o '70 Riata, não este."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 5.7,
        "asphaltHandling": 3.8,
        "offRoadHandling": 6.6,
        "speed": 4.4,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "single-source"
    },
    {
      "aliases": [],
      "class": "Pickups",
      "era": "2010s",
      "id": "vapid-sandking-xl",
      "location": null,
      "maker": "Vapid",
      "name": "Vapid Sandking XL",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 4.3,
        "asphaltHandling": 3.4,
        "offRoadHandling": 4.6,
        "speed": 3.6,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Pickups",
      "era": "1980s",
      "id": "declasse-walton-81",
      "location": null,
      "maker": "Declasse",
      "name": "'81 Declasse Walton",
      "notes": [
        "Preços apenas das próprias leituras WAiNK de HowToVideoGame (fonte única)."
      ],
      "registerCost": 3400,
      "sellValue": 550,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "HowToVideoGame — GTA 6: How to Buy Cars",
          "url": "https://howtovideogame.com/gta-6-buy-cars/"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 3.8,
        "asphaltHandling": 3.6,
        "offRoadHandling": 4.2,
        "speed": 3.8,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sedans",
      "era": "2020s",
      "id": "obey-animus",
      "location": null,
      "maker": "Obey",
      "name": "Obey Animus",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 5.6,
        "asphaltHandling": 4.4,
        "offRoadHandling": 4.4,
        "speed": 4.6,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sedans",
      "era": "2000s",
      "id": "bravado-buffalo-07",
      "location": null,
      "maker": "Bravado",
      "name": "'07 Bravado Buffalo",
      "notes": [
        "A tabela da IGN deixa o tracker em branco nesta linha; o tracker fica como null."
      ],
      "registerCost": 8000,
      "sellValue": 2365,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-21",
          "field": "stats",
          "name": "IGN — Vehicles guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Vehicles"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "IGN — Vehicles guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Vehicles"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 5.4,
        "asphaltHandling": 4.3,
        "offRoadHandling": 4.5,
        "speed": 5.2,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sedans",
      "era": "2010s",
      "id": "bravado-buffalo-19",
      "location": null,
      "maker": "Bravado",
      "name": "'19 Bravado Buffalo",
      "notes": [
        "Estatísticas e preços apenas da tabela da IGN."
      ],
      "registerCost": 11250,
      "sellValue": 3555,
      "sources": [
        {
          "date": "2026-11-21",
          "field": "stats",
          "name": "IGN — Vehicles guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Vehicles"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "IGN — Vehicles guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 6.4,
        "asphaltHandling": 4.7,
        "offRoadHandling": 4.4,
        "speed": 5.5,
        "strength": 3.0
      },
      "tracker": "Standard",
      "verified": "single-source"
    },
    {
      "aliases": [],
      "class": "Sedans",
      "era": "1980s",
      "id": "albany-emperor-85",
      "location": null,
      "maker": "Albany",
      "name": "'85 Albany Emperor",
      "notes": [
        "Preços apenas das próprias leituras WAiNK de HowToVideoGame (fonte única)."
      ],
      "registerCost": 5650,
      "sellValue": 450,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "HowToVideoGame — GTA 6: How to Buy Cars",
          "url": "https://howtovideogame.com/gta-6-buy-cars/"
        }
      ],
      "specialist": "Lowrider",
      "stats": {
        "acceleration": 3.0,
        "asphaltHandling": 2.7,
        "offRoadHandling": 3.3,
        "speed": 3.3,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sedans",
      "era": "1980s",
      "id": "karin-feroci-98",
      "location": null,
      "maker": "Karin",
      "name": "'98 Karin Feroci",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 5.4,
        "asphaltHandling": 4.0,
        "offRoadHandling": 4.5,
        "speed": 5.0,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sedans",
      "era": "2010s",
      "id": "bf-greta",
      "location": null,
      "maker": "BF",
      "name": "BF Greta",
      "notes": [
        "Preços apenas das próprias leituras WAiNK de HowToVideoGame (fonte única)."
      ],
      "registerCost": 2900,
      "sellValue": 450,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "HowToVideoGame — GTA 6: How to Buy Cars",
          "url": "https://howtovideogame.com/gta-6-buy-cars/"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 4.7,
        "asphaltHandling": 4.1,
        "offRoadHandling": 4.3,
        "speed": 4.3,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sedans",
      "era": "1990s",
      "id": "declasse-impaler-sz-95",
      "location": null,
      "maker": "Declasse",
      "name": "'95 Declasse Impaler SZ",
      "notes": [
        "Velocidade contestada: o tracker.gg indica 4,5; a PlayDay.One indica 3,5, publicado como 3,5."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Muscle",
      "stats": {
        "acceleration": 4.8,
        "asphaltHandling": 3.8,
        "offRoadHandling": 4.2,
        "speed": 3.5,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sedans",
      "era": "2010s",
      "id": "ocelot-jugular",
      "location": null,
      "maker": "Ocelot",
      "name": "Ocelot Jugular",
      "notes": [
        "Velocidade e manuseio off-road contestados: o tracker.gg indica 6,6 / 3,9; a PlayDay.One indica 6,5 / 4,5, publicado como os valores da PlayDay.One.",
        "O tracker.gg classifica este carro como Sports; publicado como Sedans segundo a PlayDay.One."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 7.3,
        "asphaltHandling": 5.8,
        "offRoadHandling": 4.5,
        "speed": 6.5,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sedans",
      "era": "2010s",
      "id": "schyster-pmp-700",
      "location": null,
      "maker": "Schyster",
      "name": "Schyster PMP 700",
      "notes": [
        "Valor de venda de $3,200 apenas da OP.GG (fonte única, sinalizado). Nenhum custo de registro publicado."
      ],
      "registerCost": null,
      "sellValue": 3200,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "OP.GG — GTA 6 Cars & Vehicles List",
          "url": "https://op.gg/gta6/vehicles"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 6.4,
        "asphaltHandling": 4.3,
        "offRoadHandling": 4.5,
        "speed": 5.8,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sedans",
      "era": "2010s",
      "id": "coil-raiden",
      "location": null,
      "maker": "Coil",
      "name": "Coil Raiden",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 7.7,
        "asphaltHandling": 4.7,
        "offRoadHandling": 4.5,
        "speed": 6.7,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sedans",
      "era": "2010s",
      "id": "albany-v-str",
      "location": null,
      "maker": "Albany",
      "name": "Albany V-STR",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-23",
          "field": "stats",
          "name": "Leonipedia — GTA 6 vehicle list by category",
          "url": "https://leonipedia.com/guides/vehicles-list/"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 7.2,
        "asphaltHandling": 4.5,
        "offRoadHandling": 4.5,
        "speed": 7.0,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sedans",
      "era": "2020s",
      "id": "declasse-impaler-20",
      "location": null,
      "maker": "Declasse",
      "name": "'20 Declasse Impaler",
      "notes": [],
      "registerCost": 5400,
      "sellValue": 1595,
      "sources": [
        {
          "date": "2026-11-21",
          "field": "stats",
          "name": "IGN — Vehicles guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Vehicles"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "IGN — Vehicles guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Vehicles"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Donks",
      "stats": {
        "acceleration": 5.3,
        "asphaltHandling": 3.9,
        "offRoadHandling": 4.3,
        "speed": 4.6,
        "strength": 3.0
      },
      "tracker": "None",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sports Cars",
      "era": "2000s",
      "id": "bravado-banshee",
      "location": null,
      "maker": "Bravado",
      "name": "Bravado Banshee",
      "notes": [],
      "registerCost": 24500,
      "sellValue": 7315,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 6.3,
        "asphaltHandling": 5.8,
        "offRoadHandling": 3.8,
        "speed": 6.0,
        "strength": 3.0
      },
      "tracker": "Standard",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sports Cars",
      "era": "2010s",
      "id": "grotti-carbonizzare",
      "location": null,
      "maker": "Grotti",
      "name": "Grotti Carbonizzare",
      "notes": [],
      "registerCost": 28300,
      "sellValue": 9845,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 7.1,
        "asphaltHandling": 6.0,
        "offRoadHandling": 3.6,
        "speed": 6.3,
        "strength": 3.0
      },
      "tracker": "Advanced",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sports Cars",
      "era": "2020s",
      "id": "pfister-comet-s2",
      "location": null,
      "maker": "Pfister",
      "name": "Pfister Comet S2",
      "notes": [],
      "registerCost": 31250,
      "sellValue": 16500,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "GameSpot — GTA 6 vehicle speed ranking",
          "url": "https://www.gamespot.com/articles/dont-blink-these-are-the-fastest-cars-in-gta-6/"
        },
        {
          "date": "2026-11-23",
          "field": "stats",
          "name": "Leonipedia — GTA 6 vehicle list by category",
          "url": "https://leonipedia.com/guides/vehicles-list/"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 8.0,
        "asphaltHandling": 7.6,
        "offRoadHandling": 3.6,
        "speed": 7.7,
        "strength": 3.0
      },
      "tracker": "Advanced",
      "verified": "two-source"
    },
    {
      "aliases": [
        "88 Comet",
        "Pfister Comet '88"
      ],
      "class": "Sports Cars",
      "era": "1980s",
      "id": "pfister-comet-88",
      "location": null,
      "maker": "Pfister",
      "name": "Pfister '88 Comet",
      "notes": [
        "Força contestada: a IGN indica 3,9; a PlayDay.One e o tracker.gg indicam 3,7, publicado como 3,7."
      ],
      "registerCost": 34250,
      "sellValue": 17050,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Sportskeeda — 10 most expensive cars in GTA 6",
          "url": "https://www.sportskeeda.com/esports/expensive-cars-gta-6-prices"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "Gurugamer — Top 10 Highest Value Cars in GTA 6",
          "url": "https://gurugamer.com/pc-console/top-10-highest-value-cars-in-gta-6-and-what-they-actually-cost-27605"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 6.4,
        "asphaltHandling": 6.5,
        "offRoadHandling": 4.0,
        "speed": 6.1,
        "strength": 3.7
      },
      "tracker": "Advanced",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sports Cars",
      "era": "2010s",
      "id": "invetero-coquette",
      "location": null,
      "maker": "Invetero",
      "name": "Invetero Coquette",
      "notes": [],
      "registerCost": 24000,
      "sellValue": 7205,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 6.8,
        "asphaltHandling": 5.5,
        "offRoadHandling": 3.9,
        "speed": 6.1,
        "strength": 3.0
      },
      "tracker": "Standard",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sports Cars",
      "era": "2020s",
      "id": "invetero-coquette-d10",
      "location": null,
      "maker": "Invetero",
      "name": "Invetero Coquette D10",
      "notes": [],
      "registerCost": 28150,
      "sellValue": 9350,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-23",
          "field": "stats",
          "name": "Leonipedia — GTA 6 vehicle list by category",
          "url": "https://leonipedia.com/guides/vehicles-list/"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 7.5,
        "asphaltHandling": 6.5,
        "offRoadHandling": 3.6,
        "speed": 7.0,
        "strength": 3.0
      },
      "tracker": "Advanced",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sports Cars",
      "era": "1960s",
      "id": "declasse-mamba-gt-64",
      "location": null,
      "maker": "Declasse",
      "name": "'64 Declasse Mamba GT",
      "notes": [
        "O tracker.gg lista este carro em Sports Classics; publicado como Sports Cars segundo a PlayDay.One."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 7.2,
        "asphaltHandling": 6.3,
        "offRoadHandling": 3.2,
        "speed": 6.9,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sports Cars",
      "era": "2020s",
      "id": "pfister-neon",
      "location": null,
      "maker": "Pfister",
      "name": "Pfister Neon",
      "notes": [
        "Aceleração contestada: o tracker.gg indica 7,5; a IGN e a PlayDay.One indicam 7,4, publicado como 7,4."
      ],
      "registerCost": 24250,
      "sellValue": 7260,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-23",
          "field": "stats",
          "name": "Leonipedia — GTA 6 vehicle list by category",
          "url": "https://leonipedia.com/guides/vehicles-list/"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 7.4,
        "asphaltHandling": 5.9,
        "offRoadHandling": 3.9,
        "speed": 7.1,
        "strength": 3.0
      },
      "tracker": "Advanced",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sports Cars",
      "era": "2000s",
      "id": "benefactor-schafter-v12",
      "location": null,
      "maker": "Benefactor",
      "name": "Benefactor Schafter V12",
      "notes": [
        "Valor de venda contestado: a IGN indica $3,190; a leitura de HowToVideoGame mostrou $1,700; os valores de venda variam conforme o estado; publicado como o valor da IGN."
      ],
      "registerCost": 10650,
      "sellValue": 3190,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 6.6,
        "asphaltHandling": 4.5,
        "offRoadHandling": 4.5,
        "speed": 6.0,
        "strength": 3.0
      },
      "tracker": "Standard",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sports Cars",
      "era": "1980s",
      "id": "ubermacht-sentinel-85",
      "location": null,
      "maker": "Ubermacht",
      "name": "'85 Ubermacht Sentinel",
      "notes": [
        "Força contestada: a PlayDay.One indica 3,7; a IGN e o tracker.gg indicam 3,0, publicado como 3,0."
      ],
      "registerCost": 6000,
      "sellValue": 1760,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 4.9,
        "asphaltHandling": 4.2,
        "offRoadHandling": 3.7,
        "speed": 4.7,
        "strength": 3.0
      },
      "tracker": "None",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sports Cars",
      "era": "2000s",
      "id": "emperor-sultan",
      "location": null,
      "maker": "Emperor",
      "name": "Emperor Sultan",
      "notes": [
        "O valor de $1,600 por vezes associado a este carro é a recompensa de Moses por trabalhos de entrega, não um preço de registro; aqui não é listado como tal."
      ],
      "registerCost": 5400,
      "sellValue": 1595,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 6.1,
        "asphaltHandling": 4.4,
        "offRoadHandling": 4.5,
        "speed": 4.9,
        "strength": 3.0
      },
      "tracker": "None",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Sports Cars",
      "era": "2020s",
      "id": "pfister-growler",
      "location": null,
      "maker": "Pfister",
      "name": "Pfister Growler",
      "notes": [],
      "registerCost": 29450,
      "sellValue": 13310,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 6.3,
        "asphaltHandling": 6.8,
        "offRoadHandling": 3.9,
        "speed": 5.5,
        "strength": 3.0
      },
      "tracker": "Standard",
      "verified": "two-source"
    },
    {
      "aliases": [
        "Cheetah '95"
      ],
      "class": "Supercars",
      "era": "1990s",
      "id": "grotti-cheetah-95",
      "location": null,
      "maker": "Grotti",
      "name": "Grotti '95 Cheetah",
      "notes": [
        "O tracker.gg lista este carro em Sports Classics; publicado como Supercars segundo as tabelas de preços.",
        "Alguns meios atribuem a este carro o ano 64; as tabelas concordantes indicam 95.",
        "Existe uma localização publicada (Pegassi Residences underground garage after Ch. 5), mas não foi reverificada na data de compilação; a localização fica como null.",
        "Correção da tabela do plano: o plano deixou a aceleração em branco; a PlayDay.One e o tracker.gg concordam em 5,9, off-road 4,4."
      ],
      "registerCost": 32750,
      "sellValue": 16775,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Sportskeeda — 10 most expensive cars in GTA 6",
          "url": "https://www.sportskeeda.com/esports/expensive-cars-gta-6-prices"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "Gurugamer — Top 10 Highest Value Cars in GTA 6",
          "url": "https://gurugamer.com/pc-console/top-10-highest-value-cars-in-gta-6-and-what-they-actually-cost-27605"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Overgear — GTA 6 Most Expensive Vehicles",
          "url": "https://overgear.com/guides/gta-6/most-expensive-vehicles/"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 5.9,
        "asphaltHandling": 6.5,
        "offRoadHandling": 4.4,
        "speed": 6.6,
        "strength": 3.0
      },
      "tracker": "Advanced",
      "verified": "two-source"
    },
    {
      "aliases": [
        "Cheerus"
      ],
      "class": "Supercars",
      "era": "2010s",
      "id": "progen-emerus",
      "location": null,
      "maker": "Progen",
      "name": "Progen Emerus",
      "notes": [
        "No jogo aparece como “Cheerus” segundo a FPSGen; publicado como Emerus, com a alternativa nos aliases.",
        "Carro de cheat pós-história: complete os 10 Vehicle Challenges e depois faça-o surgir no menu de cheats. Um cheat ativo desativa os salvamentos e as conquistas (GTA6Info). Não aparece na rua; nenhum local de surgimento listado."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "GameSpot — GTA 6 vehicle speed ranking",
          "url": "https://www.gamespot.com/articles/dont-blink-these-are-the-fastest-cars-in-gta-6/"
        },
        {
          "date": "2026-11-23",
          "field": "stats",
          "name": "Leonipedia — GTA 6 vehicle list by category",
          "url": "https://leonipedia.com/guides/vehicles-list/"
        },
        {
          "date": "2026-11-23",
          "field": "notes",
          "name": "GTA6Info — vehicle speed ranking",
          "url": "https://gta6info.com/wiki/Fastest_Cars"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 8.3,
        "asphaltHandling": 8.4,
        "offRoadHandling": 3.4,
        "speed": 8.3,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [
        "Grotti Furia"
      ],
      "class": "Supercars",
      "era": "2020s",
      "id": "piccia-furia",
      "location": null,
      "maker": "Piccia",
      "name": "Piccia Furia",
      "notes": [
        "Também publicado como «Grotti Furia»; publicado como Piccia Furia com a alternativa nos aliases."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "GameSpot — GTA 6 vehicle speed ranking",
          "url": "https://www.gamespot.com/articles/dont-blink-these-are-the-fastest-cars-in-gta-6/"
        },
        {
          "date": "2026-11-23",
          "field": "stats",
          "name": "Leonipedia — GTA 6 vehicle list by category",
          "url": "https://leonipedia.com/guides/vehicles-list/"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 8.2,
        "asphaltHandling": 7.3,
        "offRoadHandling": 3.6,
        "speed": 7.8,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [
        "Infernus '96"
      ],
      "class": "Supercars",
      "era": "1990s",
      "id": "pegassi-infernus-96",
      "location": "7th floor, Crosstown Police Station car park",
      "maker": "Pegassi",
      "name": "Pegassi '96 Infernus",
      "notes": [
        "Manuseio no asfalto e off-road contestado: o tracker.gg indica 6,6 / 3,6; a PlayDay.One e a Leonipedia indicam 6,5 / 4,3, publicado como os valores da PlayDay.One.",
        "Circula um valor modificado de velocidade 8,6 (MeowDB via GuideDistrict FR); é uma leitura melhorada, não de série, e não é publicado.",
        "Correção da tabela do plano: a tabela de estatísticas do plano rotula este carro como «Sports Classics», enquanto a tabela de preços o chama de Supercar; publicado como Supercars segundo a lista de 20 classes (nela não existe nenhuma classe Sports Classics)."
      ],
      "registerCost": 34750,
      "sellValue": 17160,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-23",
          "field": "stats",
          "name": "Leonipedia — GTA 6 vehicle list by category",
          "url": "https://leonipedia.com/guides/vehicles-list/"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Sportskeeda — 10 most expensive cars in GTA 6",
          "url": "https://www.sportskeeda.com/esports/expensive-cars-gta-6-prices"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "Gurugamer — Top 10 Highest Value Cars in GTA 6",
          "url": "https://gurugamer.com/pc-console/top-10-highest-value-cars-in-gta-6-and-what-they-actually-cost-27605"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Overgear — GTA 6 Most Expensive Vehicles",
          "url": "https://overgear.com/guides/gta-6/most-expensive-vehicles/"
        },
        {
          "date": "2026-11-20",
          "field": "location",
          "name": "Sportskeeda — 10 most expensive cars in GTA 6",
          "url": "https://www.sportskeeda.com/esports/expensive-cars-gta-6-prices"
        },
        {
          "date": "2026-11-21",
          "field": "notes",
          "name": "GuideDistrict FR — vehicle comparison page",
          "url": "https://guidedistrict.com/fr/gta-6/vehicules/comparer-les-vehicules/"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 7.3,
        "asphaltHandling": 6.5,
        "offRoadHandling": 4.3,
        "speed": 7.1,
        "strength": 3.0
      },
      "tracker": "Advanced",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Supercars",
      "era": "2020s",
      "id": "grotti-itali-rsx",
      "location": null,
      "maker": "Grotti",
      "name": "Grotti Itali RSX",
      "notes": [
        "Classe contestada: a ProGameGuides lista-o como Sports; a Leonipedia lista-o em Supercars, publicado como Supercars segundo a Leonipedia e a PlayDay.One."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-23",
          "field": "stats",
          "name": "Leonipedia — GTA 6 vehicle list by category",
          "url": "https://leonipedia.com/guides/vehicles-list/"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 8.1,
        "asphaltHandling": 7.0,
        "offRoadHandling": 3.8,
        "speed": 7.5,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Supercars",
      "era": "2010s",
      "id": "pegassi-tempesta",
      "location": null,
      "maker": "Pegassi",
      "name": "Pegassi Tempesta",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "GameSpot — GTA 6 vehicle speed ranking",
          "url": "https://www.gamespot.com/articles/dont-blink-these-are-the-fastest-cars-in-gta-6/"
        },
        {
          "date": "2026-11-23",
          "field": "stats",
          "name": "Leonipedia — GTA 6 vehicle list by category",
          "url": "https://leonipedia.com/guides/vehicles-list/"
        },
        {
          "date": "2026-11-23",
          "field": "tracker",
          "name": "Game8 — All Randy's Wishlist Vehicle Locations",
          "url": "https://cloudfront-test.game8.co/games/GTA-6/archives/639137"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 7.8,
        "asphaltHandling": 6.9,
        "offRoadHandling": 3.8,
        "speed": 7.6,
        "strength": 3.0
      },
      "tracker": "Advanced",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Supercars",
      "era": "2010s",
      "id": "pegassi-vitello",
      "location": null,
      "maker": "Pegassi",
      "name": "Pegassi Vitello",
      "notes": [
        "Existe uma localização publicada (villa garage on Flamingo Parkway, Waning Sands), mas não foi reverificada na data de compilação; a localização fica como null."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "GameSpot — GTA 6 vehicle speed ranking",
          "url": "https://www.gamespot.com/articles/dont-blink-these-are-the-fastest-cars-in-gta-6/"
        },
        {
          "date": "2026-11-23",
          "field": "stats",
          "name": "Leonipedia — GTA 6 vehicle list by category",
          "url": "https://leonipedia.com/guides/vehicles-list/"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 8.4,
        "asphaltHandling": 8.2,
        "offRoadHandling": 3.8,
        "speed": 8.2,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Supercars",
      "era": "2010s",
      "id": "granforma-zorrusso",
      "location": null,
      "maker": "Granforma",
      "name": "Granforma Zorrusso",
      "notes": [
        "A PlayDay.One imprime o fabricante como «Grandforma» (erro de digitação); publicado como Granforma."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "GameSpot — GTA 6 vehicle speed ranking",
          "url": "https://www.gamespot.com/articles/dont-blink-these-are-the-fastest-cars-in-gta-6/"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 7.8,
        "asphaltHandling": 7.1,
        "offRoadHandling": 3.8,
        "speed": 7.5,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Supercars",
      "era": null,
      "id": "truffade-thrax",
      "location": "Dalton Island clubhouse (Randy's Wishlist; reached by the Wax Island ferry)",
      "maker": "Truffade",
      "name": "Truffade Thrax",
      "notes": [
        "A pontuação de Velocidade de 8,7 foi relatada por cinco fontes concordantes (GameSpot, Beebom, ShowGamer, Gameta, KhelNow), mas continua ausente das tabelas de Dexerto, IGN e GTABase; a GTA6Info marca-a como não confirmada, publicada com marcação e sem verificação por duas fontes.",
        "A maior pontuação de Velocidade deste conjunto de dados; o texto da faixa continua provisório.",
        "Ainda não foi publicado nenhum preço. Os valores de Aceleração, Manuseio no asfalto e Manuseio off-road vêm apenas do tracker.gg."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "GameSpot — GTA 6 vehicle speed ranking",
          "url": "https://www.gamespot.com/articles/dont-blink-these-are-the-fastest-cars-in-gta-6/"
        },
        {
          "date": "2026-11-21",
          "field": "stats",
          "name": "Beebom — GTA 6 vehicle speed ranking",
          "url": "https://beebom.com/gta-6-fastest-cars/"
        },
        {
          "date": "2026-11-21",
          "field": "stats",
          "name": "ShowGamer — GTA 6 vehicle speed ranking",
          "url": "https://showgamer.com/en/guides/8116-samye-bystrye-mashiny-v-gta-6-top-5-luchshih-superkarov-leonidy"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-23",
          "field": "notes",
          "name": "GTA6Info — vehicle speed ranking",
          "url": "https://gta6info.com/wiki/Fastest_Cars"
        },
        {
          "date": "2026-11-23",
          "field": "location",
          "name": "Game8 — All Randy's Wishlist Vehicle Locations",
          "url": "https://cloudfront-test.game8.co/games/GTA-6/archives/639137"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 8.6,
        "asphaltHandling": 7.5,
        "offRoadHandling": 3.8,
        "speed": 8.7,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "single-source"
    },
    {
      "aliases": [],
      "class": "SUVs",
      "era": "2010s",
      "id": "vapid-aleutian",
      "location": null,
      "maker": "Vapid",
      "name": "Vapid Aleutian",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 5.1,
        "asphaltHandling": 4.3,
        "offRoadHandling": 4.8,
        "speed": 4.3,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "SUVs",
      "era": "2010s",
      "id": "gallivanter-baller",
      "location": null,
      "maker": "Gallivanter",
      "name": "Gallivanter Baller",
      "notes": [
        "Estatísticas apenas da PlayDay.One; o tracker.gg lista o Baller ST-D, não este modelo base."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 6.2,
        "asphaltHandling": 4.4,
        "offRoadHandling": 5.0,
        "speed": 5.1,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "single-source"
    },
    {
      "aliases": [],
      "class": "SUVs",
      "era": "1980s",
      "id": "canis-crawler-82",
      "location": null,
      "maker": "Canis",
      "name": "'82 Canis Crawler",
      "notes": [
        "O tracker.gg lista este veículo em Off-Road; publicado como SUVs segundo a PlayDay.One."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 3.0,
        "asphaltHandling": 3.3,
        "offRoadHandling": 6.6,
        "speed": 2.7,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "SUVs",
      "era": "2000s",
      "id": "declasse-granger",
      "location": null,
      "maker": "Declasse",
      "name": "Declasse Granger",
      "notes": [
        "Preços apenas das próprias leituras WAiNK de HowToVideoGame (fonte única)."
      ],
      "registerCost": 6400,
      "sellValue": 1050,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "HowToVideoGame — GTA 6: How to Buy Cars",
          "url": "https://howtovideogame.com/gta-6-buy-cars/"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 4.0,
        "asphaltHandling": 3.7,
        "offRoadHandling": 4.2,
        "speed": 3.6,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "SUVs",
      "era": "1990s",
      "id": "annis-hellion-95",
      "location": null,
      "maker": "Annis",
      "name": "'95 Annis Hellion",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 3.4,
        "asphaltHandling": 3.0,
        "offRoadHandling": 6.7,
        "speed": 3.1,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "SUVs",
      "era": "2020s",
      "id": "buckingham-jubilee",
      "location": null,
      "maker": "Buckingham",
      "name": "Buckingham Jubilee",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 6.1,
        "asphaltHandling": 4.4,
        "offRoadHandling": 5.1,
        "speed": 5.4,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "SUVs",
      "era": "2010s",
      "id": "canis-kamacho",
      "location": null,
      "maker": "Canis",
      "name": "Canis Kamacho",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 4.7,
        "asphaltHandling": 3.4,
        "offRoadHandling": 6.7,
        "speed": 3.7,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "SUVs",
      "era": "2020s",
      "id": "dundreary-landstalker-xl",
      "location": null,
      "maker": "Dundreary",
      "name": "Dundreary Landstalker XL",
      "notes": [
        "O manuseio off-road está em branco na tabela da PlayDay.One; o tracker.gg indica 5,0, publicado como 5,0, de fonte única para esse valor."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 5.2,
        "asphaltHandling": 3.9,
        "offRoadHandling": 5.0,
        "speed": 4.4,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "SUVs",
      "era": "2020s",
      "id": "canis-mesa",
      "location": null,
      "maker": "Canis",
      "name": "Canis Mesa",
      "notes": [
        "Preços apenas das próprias leituras WAiNK de HowToVideoGame (fonte única)."
      ],
      "registerCost": 8000,
      "sellValue": 1300,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "HowToVideoGame — GTA 6: How to Buy Cars",
          "url": "https://howtovideogame.com/gta-6-buy-cars/"
        }
      ],
      "specialist": "Off-Road",
      "stats": {
        "acceleration": 5.4,
        "asphaltHandling": 3.2,
        "offRoadHandling": 6.7,
        "speed": 4.4,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "SUVs",
      "era": "2010s",
      "id": "vapid-montagne",
      "location": null,
      "maker": "Vapid",
      "name": "Vapid Montagne",
      "notes": [
        "Aceleração contestada: o tracker.gg indica 4,5; a PlayDay.One indica 4,6, publicado como 4,6.",
        "Preços apenas das próprias leituras WAiNK de HowToVideoGame (fonte única)."
      ],
      "registerCost": 2650,
      "sellValue": 450,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "HowToVideoGame — GTA 6: How to Buy Cars",
          "url": "https://howtovideogame.com/gta-6-buy-cars/"
        }
      ],
      "specialist": "Tuner",
      "stats": {
        "acceleration": 4.6,
        "asphaltHandling": 4.0,
        "offRoadHandling": 4.8,
        "speed": 4.0,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "SUVs",
      "era": "2010s",
      "id": "pegassi-toros",
      "location": null,
      "maker": "Pegassi",
      "name": "Pegassi Toros",
      "notes": [
        "Manuseio no asfalto e off-road contestado: o tracker.gg indica 4,7 / 4,5; a PlayDay.One indica 4,6 / 5,1, publicado como os valores da PlayDay.One."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Luxury",
      "stats": {
        "acceleration": 7.0,
        "asphaltHandling": 4.6,
        "offRoadHandling": 5.1,
        "speed": 6.0,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Vans",
      "era": "2000s",
      "id": "brute-boxville",
      "location": null,
      "maker": "Brute",
      "name": "Brute Boxville",
      "notes": [
        "Manuseio off-road contestado: o tracker.gg indica 3,5; a PlayDay.One indica 3,4, publicado como 3,4."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 2.7,
        "asphaltHandling": 2.7,
        "offRoadHandling": 3.4,
        "speed": 2.6,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Vans",
      "era": "1990s",
      "id": "declasse-burrito-98",
      "location": null,
      "maker": "Declasse",
      "name": "'98 Declasse Burrito",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 3.8,
        "asphaltHandling": 3.4,
        "offRoadHandling": 3.3,
        "speed": 3.4,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Vans",
      "era": "2000s",
      "id": "vapid-rumpo",
      "location": null,
      "maker": "Vapid",
      "name": "Vapid Rumpo",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 3.7,
        "asphaltHandling": 3.1,
        "offRoadHandling": 3.3,
        "speed": 3.2,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Vans",
      "era": "2020s",
      "id": "vapid-shifter",
      "location": null,
      "maker": "Vapid",
      "name": "Vapid Shifter",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 4.2,
        "asphaltHandling": 3.6,
        "offRoadHandling": 3.3,
        "speed": 3.6,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Vans",
      "era": "2010s",
      "id": "bravado-sojourn",
      "location": null,
      "maker": "Bravado",
      "name": "Bravado Sojourn",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 4.8,
        "asphaltHandling": 3.9,
        "offRoadHandling": 4.1,
        "speed": 4.5,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Vans",
      "era": "2010s",
      "id": "vapid-speedo",
      "location": null,
      "maker": "Vapid",
      "name": "Vapid Speedo",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Car in GTA 6",
          "url": "https://playday.one/2026/11/18/every-car-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 3.6,
        "asphaltHandling": 3.1,
        "offRoadHandling": 3.6,
        "speed": 3.4,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Bikes",
      "era": "2020s",
      "id": "principe-alvino-v1",
      "location": null,
      "maker": "Principe",
      "name": "Principe Alvino V1",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Bike in GTA 6",
          "url": "https://playday.one/2026/11/18/every-bike-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Sports Bike",
      "stats": {
        "acceleration": 7.9,
        "asphaltHandling": 7.9,
        "offRoadHandling": 2.3,
        "speed": 6.9,
        "strength": 4.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Bikes",
      "era": "2000s",
      "id": "lcc-avarus",
      "location": null,
      "maker": "LCC",
      "name": "LCC Avarus",
      "notes": [
        "Aceleração contestada: o tracker.gg indica 4,6; a PlayDay.One indica 4,7, publicado como 4,7."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Bike in GTA 6",
          "url": "https://playday.one/2026/11/18/every-bike-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 4.7,
        "asphaltHandling": 4.8,
        "offRoadHandling": 2.7,
        "speed": 3.6,
        "strength": 4.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Bikes",
      "era": "2010s",
      "id": "nagasaki-carbon-rs",
      "location": null,
      "maker": "Nagasaki",
      "name": "Nagasaki Carbon RS",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Bike in GTA 6",
          "url": "https://playday.one/2026/11/18/every-bike-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-21",
          "field": "stats",
          "name": "GuideDistrict — GTA 6 Motorcycles",
          "url": "https://guidedistrict.com/en/gta-6/vehicles/motorcycles/"
        }
      ],
      "specialist": "Sports Bike",
      "stats": {
        "acceleration": 7.7,
        "asphaltHandling": 7.6,
        "offRoadHandling": 2.3,
        "speed": 6.7,
        "strength": 4.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Bikes",
      "era": "1970s",
      "id": "dinka-enduro-72",
      "location": null,
      "maker": "Dinka",
      "name": "'72 Dinka Enduro",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Bike in GTA 6",
          "url": "https://playday.one/2026/11/18/every-bike-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Dirt Bike",
      "stats": {
        "acceleration": 5.7,
        "asphaltHandling": 5.2,
        "offRoadHandling": 7.6,
        "speed": 3.9,
        "strength": 4.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Bikes",
      "era": "2010s",
      "id": "maibatsu-manchez",
      "location": null,
      "maker": "Maibatsu",
      "name": "Maibatsu Manchez",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Bike in GTA 6",
          "url": "https://playday.one/2026/11/18/every-bike-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Dirt Bike",
      "stats": {
        "acceleration": 5.8,
        "asphaltHandling": 5.2,
        "offRoadHandling": 7.7,
        "speed": 3.9,
        "strength": 4.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Bikes",
      "era": "2000s",
      "id": "maibatsu-sanchez",
      "location": null,
      "maker": "Maibatsu",
      "name": "Maibatsu Sanchez",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Bike in GTA 6",
          "url": "https://playday.one/2026/11/18/every-bike-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Dirt Bike",
      "stats": {
        "acceleration": 5.9,
        "asphaltHandling": 5.2,
        "offRoadHandling": 7.7,
        "speed": 3.9,
        "strength": 4.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Bikes",
      "era": "2020s",
      "id": "nagasaki-sfb-1000",
      "location": null,
      "maker": "Nagasaki",
      "name": "Nagasaki SFB 1000",
      "notes": [
        "A maior pontuação de Velocidade de qualquer moto neste conjunto de dados (7,1)."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Bike in GTA 6",
          "url": "https://playday.one/2026/11/18/every-bike-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-21",
          "field": "stats",
          "name": "GuideDistrict — GTA 6 Motorcycles",
          "url": "https://guidedistrict.com/en/gta-6/vehicles/motorcycles/"
        },
        {
          "date": "2026-11-23",
          "field": "stats",
          "name": "Leonipedia — GTA 6 vehicle list by category",
          "url": "https://leonipedia.com/guides/vehicles-list/"
        }
      ],
      "specialist": "Sports Bike",
      "stats": {
        "acceleration": 8.1,
        "asphaltHandling": 8.1,
        "offRoadHandling": 2.3,
        "speed": 7.1,
        "strength": 4.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Bikes",
      "era": "1970s",
      "id": "western-cliffhanger-72",
      "location": null,
      "maker": "Western",
      "name": "'72 Western Cliffhanger",
      "notes": [
        "Estatísticas apenas do tracker.gg; a página de motos da PlayDay.One não lista este modelo."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 5.8,
        "asphaltHandling": 5.4,
        "offRoadHandling": 7.7,
        "speed": 4.9,
        "strength": 4.0
      },
      "tracker": null,
      "verified": "single-source"
    },
    {
      "aliases": [],
      "class": "Bikes",
      "era": "2010s",
      "id": "nagasaki-street-blazer",
      "location": null,
      "maker": "Nagasaki",
      "name": "Nagasaki Street Blazer",
      "notes": [
        "Quadriciclo (ATV), classificado em Bikes."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Bike in GTA 6",
          "url": "https://playday.one/2026/11/18/every-bike-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": "Dirt Bike",
      "stats": {
        "acceleration": 5.4,
        "asphaltHandling": 3.4,
        "offRoadHandling": 7.5,
        "speed": 2.8,
        "strength": 4.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Trucks",
      "era": "2000s",
      "id": "cartright-biff",
      "location": null,
      "maker": "Cartright",
      "name": "Cartright Biff",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Service and Utility Vehicle in GTA 6",
          "url": "https://playday.one/2026/11/18/every-service-and-utility-vehicle-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 1.7,
        "asphaltHandling": 2.7,
        "offRoadHandling": 2.7,
        "speed": 2.2,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Trucks",
      "era": "2000s",
      "id": "declasse-d7700",
      "location": null,
      "maker": "Declasse",
      "name": "Declasse D7700",
      "notes": [
        "A PlayDay.One imprime o fabricante como «Decalsse» (erro de digitação); publicado como Declasse."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Service and Utility Vehicle in GTA 6",
          "url": "https://playday.one/2026/11/18/every-service-and-utility-vehicle-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 2.6,
        "asphaltHandling": 2.7,
        "offRoadHandling": 2.9,
        "speed": 2.9,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Trucks",
      "era": "2000s",
      "id": "cartright-hauler",
      "location": null,
      "maker": "Cartright",
      "name": "Cartright Hauler",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Service and Utility Vehicle in GTA 6",
          "url": "https://playday.one/2026/11/18/every-service-and-utility-vehicle-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 1.4,
        "asphaltHandling": 2.3,
        "offRoadHandling": 2.5,
        "speed": 2.1,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Trucks",
      "era": "2000s",
      "id": "maibatsu-iota",
      "location": null,
      "maker": "Maibatsu",
      "name": "Maibatsu Iota",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Service and Utility Vehicle in GTA 6",
          "url": "https://playday.one/2026/11/18/every-service-and-utility-vehicle-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 2.2,
        "asphaltHandling": 2.6,
        "offRoadHandling": 3.0,
        "speed": 2.6,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Trucks",
      "era": "2000s",
      "id": "maibatsu-mule",
      "location": null,
      "maker": "Maibatsu",
      "name": "Maibatsu Mule",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Service and Utility Vehicle in GTA 6",
          "url": "https://playday.one/2026/11/18/every-service-and-utility-vehicle-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 1.9,
        "asphaltHandling": 2.5,
        "offRoadHandling": 2.8,
        "speed": 2.6,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Trucks",
      "era": "2000s",
      "id": "mtl-packer",
      "location": null,
      "maker": "MTL",
      "name": "MTL Packer",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Service and Utility Vehicle in GTA 6",
          "url": "https://playday.one/2026/11/18/every-service-and-utility-vehicle-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 1.7,
        "asphaltHandling": 2.2,
        "offRoadHandling": 2.5,
        "speed": 2.6,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Utility",
      "era": "1980s",
      "id": "interstate-yankee-80",
      "location": null,
      "maker": "Interstate",
      "name": "'80 Interstate Yankee",
      "notes": [
        "Estatísticas apenas do tracker.gg; a PlayDay.One lista este veículo sem estatísticas."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 1.9,
        "asphaltHandling": 3.1,
        "offRoadHandling": 3.0,
        "speed": 2.6,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "single-source"
    },
    {
      "aliases": [
        "'82 Caddy"
      ],
      "class": "Utility",
      "era": "2000s",
      "id": "maibatsu-caddy-82",
      "location": null,
      "maker": "Maibatsu",
      "name": "Maibatsu Caddy",
      "notes": [
        "Estatísticas apenas do tracker.gg; a PlayDay.One lista este veículo sem estatísticas."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 0.9,
        "asphaltHandling": 1.2,
        "offRoadHandling": 2.6,
        "speed": 1.0,
        "strength": 3.5
      },
      "tracker": null,
      "verified": "single-source"
    },
    {
      "aliases": [],
      "class": "Utility",
      "era": "1990s",
      "id": "hvy-airtug",
      "location": null,
      "maker": "HVY",
      "name": "HVY Airtug",
      "notes": [
        "Estatísticas apenas do tracker.gg; a PlayDay.One lista este veículo sem estatísticas. Força 7,5, rebocador de aeroporto, não é um carro de estrada."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 0.1,
        "asphaltHandling": 0.6,
        "offRoadHandling": 1.8,
        "speed": 0.5,
        "strength": 7.5
      },
      "tracker": null,
      "verified": "single-source"
    },
    {
      "aliases": [],
      "class": "Emergency",
      "era": "1990s",
      "id": "declasse-ambulance",
      "location": null,
      "maker": "Declasse",
      "name": "Declasse Ambulance",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Service and Utility Vehicle in GTA 6",
          "url": "https://playday.one/2026/11/18/every-service-and-utility-vehicle-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 2.6,
        "asphaltHandling": 2.9,
        "offRoadHandling": 2.9,
        "speed": 3.0,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Emergency",
      "era": "2000s",
      "id": "hauners-brigade",
      "location": null,
      "maker": "Hauners",
      "name": "Hauners Brigade",
      "notes": [
        "Força contestada: o tracker.gg indica 3,0; a PlayDay.One indica 3,4, publicado como 3,4."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Service and Utility Vehicle in GTA 6",
          "url": "https://playday.one/2026/11/18/every-service-and-utility-vehicle-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 1.1,
        "asphaltHandling": 1.9,
        "offRoadHandling": 5.4,
        "speed": 1.6,
        "strength": 3.4
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Emergency",
      "era": "2000s",
      "id": "brute-police-riot",
      "location": null,
      "maker": "Brute",
      "name": "Brute Police Riot",
      "notes": [
        "Estatísticas apenas da PlayDay.One. Força 4,4, transporte policial blindado."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Service and Utility Vehicle in GTA 6",
          "url": "https://playday.one/2026/11/18/every-service-and-utility-vehicle-in-gta-6/"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 2.0,
        "asphaltHandling": 2.8,
        "offRoadHandling": 2.6,
        "speed": 2.4,
        "strength": 4.4
      },
      "tracker": null,
      "verified": "single-source"
    },
    {
      "aliases": [],
      "class": "Military",
      "era": "1990s",
      "id": "mammoth-patriot-92",
      "location": null,
      "maker": "Mammoth",
      "name": "Mammoth Patriot '92",
      "notes": [
        "Nenhum custo de registro publicado; Sportskeeda e Gurugamer listam-no como «Not listed». Estatísticas apenas do tracker.gg."
      ],
      "registerCost": null,
      "sellValue": 10835,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Sportskeeda — 10 most expensive cars in GTA 6",
          "url": "https://www.sportskeeda.com/esports/expensive-cars-gta-6-prices"
        },
        {
          "date": "2026-11-21",
          "field": "price",
          "name": "Gurugamer — Top 10 Highest Value Cars in GTA 6",
          "url": "https://gurugamer.com/pc-console/top-10-highest-value-cars-in-gta-6-and-what-they-actually-cost-27605"
        },
        {
          "date": "2026-11-20",
          "field": "price",
          "name": "Overgear — GTA 6 Most Expensive Vehicles",
          "url": "https://overgear.com/guides/gta-6/most-expensive-vehicles/"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 1.8,
        "asphaltHandling": 2.7,
        "offRoadHandling": 6.7,
        "speed": 2.5,
        "strength": 3.0
      },
      "tracker": "Military",
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Military",
      "era": null,
      "id": "hauners-rhino-tank",
      "location": null,
      "maker": "Hauners",
      "name": "Hauners Rhino Tank",
      "notes": [
        "Estatísticas apenas do tracker.gg; a PlayDay.One lista este veículo sem estatísticas. Força 8,0, tanque de batalha."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 0.2,
        "asphaltHandling": 1.0,
        "offRoadHandling": 2.8,
        "speed": 0.8,
        "strength": 8.0
      },
      "tracker": null,
      "verified": "single-source"
    },
    {
      "aliases": [],
      "class": "Industrial",
      "era": "2010s",
      "id": "stanely-furrow-tc-2350",
      "location": null,
      "maker": "Stanely",
      "name": "Stanely Furrow TC 2350",
      "notes": [
        "Estatísticas apenas do tracker.gg; a PlayDay.One lista este veículo sem estatísticas. Ortografia do fabricante conforme publicado pela PlayDay.One."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 0.3,
        "asphaltHandling": 1.0,
        "offRoadHandling": 3.0,
        "speed": 1.0,
        "strength": 3.5
      },
      "tracker": null,
      "verified": "single-source"
    },
    {
      "aliases": [],
      "class": "Transport",
      "era": "2000s",
      "id": "whiffler-airport-bus",
      "location": null,
      "maker": "Whiffler",
      "name": "Whiffler Airport Bus",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 1.4,
        "asphaltHandling": 2.1,
        "offRoadHandling": 2.5,
        "speed": 2.1,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Transport",
      "era": "2020s",
      "id": "whiffler-bus",
      "location": null,
      "maker": "Whiffler",
      "name": "Whiffler Bus",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 1.4,
        "asphaltHandling": 2.1,
        "offRoadHandling": 2.4,
        "speed": 2.1,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Transport",
      "era": "2000s",
      "id": "whiffler-dashound",
      "location": null,
      "maker": "Whiffler",
      "name": "Whiffler Dashound",
      "notes": [],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "IGN — Sports Cars guide",
          "url": "https://openweb-ign.cdn.zephr.com/wikis/gta-6/Sports_Cars"
        },
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Service and Utility Vehicle in GTA 6",
          "url": "https://playday.one/2026/11/18/every-service-and-utility-vehicle-in-gta-6/"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 1.3,
        "asphaltHandling": 2.1,
        "offRoadHandling": 2.5,
        "speed": 2.0,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    },
    {
      "aliases": [],
      "class": "Transport",
      "era": "2000s",
      "id": "brute-rental-bus",
      "location": null,
      "maker": "Brute",
      "name": "Brute Rental Bus",
      "notes": [
        "Fabricante contestado: a PlayDay.One indica Brute; a IGN indica Declasse, publicado como Brute segundo a PlayDay.One."
      ],
      "registerCost": null,
      "sellValue": null,
      "sources": [
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "PlayDay.One — Every Service and Utility Vehicle in GTA 6",
          "url": "https://playday.one/2026/11/18/every-service-and-utility-vehicle-in-gta-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "tracker.gg — GTA 6 Cars & Vehicles List",
          "url": "https://tracker.gg/gta6/vehicles"
        }
      ],
      "specialist": null,
      "stats": {
        "acceleration": 2.4,
        "asphaltHandling": 2.8,
        "offRoadHandling": 3.0,
        "speed": 2.7,
        "strength": 3.0
      },
      "tracker": null,
      "verified": "two-source"
    }
  ],
  "version": "1.0.0"
};
var CLASS = {"Bikes": "Motos (Bikes)", "Coupes": "Cupês (Coupes)", "Emergency": "Emergência (Emergency)", "Industrial": "Industriais (Industrial)", "Military": "Militares (Military)", "Muscle Cars": "Carros muscle (Muscle Cars)", "Off-Road Vehicles": "Veículos todo-terreno (Off-Road)", "Pickups": "Picapes (Pickups)", "SUVs": "Utilitários esportivos (SUVs)", "Sedans": "Sedãs (Sedans)", "Sports Cars": "Esportivos (Sports Cars)", "Supercars": "Superesportivos (Supercars)", "Transport": "Transporte (Transport)", "Trucks": "Caminhões (Trucks)", "Utility": "Utilitários (Utility)", "Vans": "Furgões (Vans)"};
function formatLong(iso) {
  var parts = String(iso).split("-");
  var months = ["janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var y = Number(parts[0]), m = Number(parts[1]), d = Number(parts[2]);
  if (!y || !m || !d) return String(iso);
  return d + " de " + months[m - 1] + " de " + y;
}

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function syncStamps() {
  var text = formatLong(DATA.lastChecked);
  var stamps = document.querySelectorAll("[data-last-checked]");
  for (var i = 0; i < stamps.length; i++) {
    if (stamps[i].textContent !== text) {
      if (window.console && console.warn) {
        console.warn("vehicle-comparison: baked last-checked stamp differed from data; corrected to " + DATA.lastChecked);
      }
      stamps[i].textContent = text;
    }
    stamps[i].setAttribute("datetime", DATA.lastChecked);
  }
}

function fmtPrice(n) {
  if (n == null) return "n/a";
  return "$" + Number(n).toLocaleString("en-US");
}

function fmtStat(v) {
  if (v == null) return "n/a";
  return Number(v).toFixed(1);
}

function byId(id) {
  for (var i = 0; i < DATA.vehicles.length; i++) {
    if (DATA.vehicles[i].id === id) return DATA.vehicles[i];
  }
  return null;
}

function classes() {
  var seen = {}, out = [];
  DATA.vehicles.forEach(function (w) {
    if (!seen[w["class"]]) { seen[w["class"]] = true; out.push(w["class"]); }
  });
  return out;
}

function badge(w) {
  if (w.provenance === "on-screen") return "NA TELA";
  if (w.verified === "single-source") return "PROVISÓRIO";
  if (w.provenance === "provisional") return "PROVISÓRIO";
  return "REPORTADO";
}

function ratingBar(label, a, b) {
  var aw = a == null ? 0 : Number(a) * 10;
  var bw = b == null ? 0 : Number(b) * 10;
  var pill = "";
  if (a != null && b != null) {
    if (Number(a) > Number(b)) pill = '<span class="winner-pill">A vence</span>';
    else if (Number(b) > Number(a)) pill = '<span class="winner-pill">B vence</span>';
    else pill = '<span class="winner-pill">Empate</span>';
  }
  return '<div class="balance-bars"><div><div class="balance-bar-head"><span class="lbl">' + esc(label) + ': A</span><span class="val">' + fmtStat(a) + ' / 10</span></div>' +
    '<div class="balance-bar-track"><div class="balance-bar-fill purple" style="width:' + aw + '%"></div></div></div>' +
    '<div><div class="balance-bar-head"><span class="lbl">' + esc(label) + ': B</span><span class="val">' + fmtStat(b) + ' / 10</span></div>' +
    '<div class="balance-bar-track"><div class="balance-bar-fill blue" style="width:' + bw + '%"></div></div></div>' +
    '<p class="field-hint">' + pill + '</p></div>';
}

function detailRow(label, a, b) {
  return '<div><dt>' + esc(label) + ': A</dt><dd>' + a + '</dd></div>' +
    '<div><dt>' + esc(label) + ': B</dt><dd>' + b + '</dd></div>';
}

function renderCompare() {
  var host = document.querySelector("[data-output-panel]");
  var selA = document.querySelector("[data-vehicle-a]");
  var selB = document.querySelector("[data-vehicle-b]");
  if (!host || !selA || !selB) return;
  var a = byId(selA.dataset.selectedId), b = byId(selB.dataset.selectedId);
  if (!a || !b) return;
  function fmtMoney(n, single) {
    if (n == null) return "n/a";
    return fmtPrice(n) + (single ? " *" : "");
  }
  var html = '<div class="verdict-body"><div><p class="verdict-kicker">' + esc(classLabel(a["class"])) + ' vs ' + esc(classLabel(b["class"])) + '</p>' +
    '<h3 class="verdict-title">' + esc(a.name) + ' <span class="unit">vs</span> ' + esc(b.name) + '</h3>' +
    '<p class="verdict-desc">Velocidade, Aceleração, Manuseio no asfalto, Manuseio off-road e Força são as avaliações próprias do jogo de 10, não velocidades máximas medidas. ' + esc(a.name) + ': ' + badge(a) + '. ' + esc(b.name) + ': ' + badge(b) + '.</p></div></div>' +
    ratingBar("Velocidade", a.stats.speed, b.stats.speed) +
    ratingBar("Aceleração", a.stats.acceleration, b.stats.acceleration) +
    ratingBar("Manuseio no asfalto", a.stats.asphaltHandling, b.stats.asphaltHandling) +
    ratingBar("Manuseio off-road", a.stats.offRoadHandling, b.stats.offRoadHandling) +
    ratingBar("Força", a.stats.strength, b.stats.strength) +
    '<dl class="stat-grid">' +
    detailRow("Custo de registro", fmtMoney(a.registerCost, a.verified === "single-source" && a.registerCost != null), fmtMoney(b.registerCost, b.verified === "single-source" && b.registerCost != null)) +
    detailRow("Valor de venda", fmtMoney(a.sellValue, a.verified === "single-source" && a.sellValue != null), fmtMoney(b.sellValue, b.verified === "single-source" && b.sellValue != null)) +
    detailRow("Classe", esc(classLabel(a["class"]) || "n/a"), esc(classLabel(b["class"]) || "n/a")) +
    detailRow("Era", esc(a.era || "n/a"), esc(b.era || "n/a")) +
    detailRow("Rastreador", esc(a.tracker || "n/a"), esc(b.tracker || "n/a")) +
    detailRow("Localização", esc(a.location || "n/a"), esc(b.location || "n/a")) +
    '</dl>';
  var notes = [];
  (a.notes || []).forEach(function (n) { notes.push(esc(a.name) + ": " + esc(n)); });
  (b.notes || []).forEach(function (n) { notes.push(esc(b.name) + ": " + esc(n)); });
  if (notes.length) {
    html += '<div class="upgrade-box"><p class="eyebrow-muted">Notas</p><ul>';
    notes.forEach(function (n) { html += "<li>" + n + "</li>"; });
    html += "</ul></div>";
  }
  html += '<div class="share-row"><button type="button" class="btn-chip" data-copy-link><span data-copy-link-label>Copiar link de comparação</span></button></div>';
  host.innerHTML = html;
  var btn = host.querySelector("[data-copy-link]");
  if (btn) btn.addEventListener("click", function () {
    var url = location.href;
    var label = btn.querySelector("[data-copy-link-label]");
    function done(msg) { if (label) label.textContent = msg; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done("Link copiado"); }, function () { done("Falha ao copiar — copie a barra de endereços"); });
    } else { done("Copie a barra de endereços"); }
  });
}

function classLabel(c) {
  if (typeof CLASS !== "undefined" && CLASS[c]) return CLASS[c];
  if (typeof CLASS_NAMES !== "undefined" && CLASS_NAMES[c]) return CLASS_NAMES[c];
  return c;
}

function populateSelects() {
  var selA = document.querySelector("[data-vehicle-a]");
  var selB = document.querySelector("[data-vehicle-b]");
  var filt = document.querySelector("[data-class-filter]");
  if (!selA || !selB) return;
  var cls = classes();
  if (filt) {
    cls.forEach(function (c) {
      var o = document.createElement("option");
      o.value = c; o.textContent = classLabel(c);
      filt.appendChild(o);
    });
  }
  var emptyCell = document.querySelector("[data-table-empty] td");
  var noResultsText = emptyCell ? emptyCell.textContent.trim() : "Nenhum veículo corresponde à sua pesquisa.";
  var form = document.querySelector("#vehicle-form");
  if (form) form.addEventListener("submit", function (e) { e.preventDefault(); });
  var combos = {};
  function firstInClass(v, notId) {
    var list = v === "all" ? DATA.vehicles : DATA.vehicles.filter(function (w) { return w["class"] === v; });
    for (var i = 0; i < list.length; i++) { if (list[i].id !== notId) return list[i]; }
    return list[0] || null;
  }
  function syncUrl() {
    var q = new URLSearchParams({ a: combos.a.id, b: combos.b.id });
    history.replaceState(null, "", location.pathname + "?" + q.toString());
  }
  function setupCombo(input, listbox, side) {
    if (!listbox) listbox = document.createElement("div");
    var state = { input: input, listbox: listbox, side: side, id: null, active: -1, opts: [], open: false };
    function inClass(w) {
      return !filt || filt.value === "all" || w["class"] === filt.value;
    }
    function matches(w, q) {
      if (!inClass(w)) return false;
      if (!q) return true;
      var hay = (w.name + " " + (w.aliases || []).join(" ") + " " + w["class"] + " " + classLabel(w["class"])).toLowerCase();
      return hay.indexOf(q) !== -1;
    }
    function openList(q) {
      var query = q == null ? "" : String(q).trim().toLowerCase();
      var groups = {};
      cls.forEach(function (c) { groups[c] = []; });
      DATA.vehicles.forEach(function (w) { if (matches(w, query)) groups[w["class"]].push(w); });
      listbox.textContent = "";
      var opts = [];
      cls.forEach(function (c) {
        if (!groups[c].length) return;
        var g = document.createElement("div");
        g.setAttribute("role", "group");
        g.setAttribute("aria-label", classLabel(c));
        var h = document.createElement("div");
        h.className = "combo-group";
        h.setAttribute("aria-hidden", "true");
        h.textContent = classLabel(c);
        g.appendChild(h);
        groups[c].forEach(function (w) {
          var o = document.createElement("div");
          o.className = "combo-option";
          o.setAttribute("role", "option");
          o.id = side + "-opt-" + w.id;
          o.setAttribute("data-id", w.id);
          o.setAttribute("aria-selected", w.id === state.id ? "true" : "false");
          o.textContent = w.name;
          o.addEventListener("mousedown", function (e) { e.preventDefault(); });
          o.addEventListener("click", function () { choose(w.id); });
          g.appendChild(o);
          opts.push(o);
        });
        listbox.appendChild(g);
      });
      if (!opts.length) {
        var em = document.createElement("div");
        em.className = "combo-empty";
        em.setAttribute("role", "option");
        em.setAttribute("aria-disabled", "true");
        em.textContent = noResultsText;
        listbox.appendChild(em);
      }
      state.opts = opts;
      state.active = -1;
      input.removeAttribute("aria-activedescendant");
      listbox.hidden = false;
      input.setAttribute("aria-expanded", "true");
      state.open = true;
    }
    function closeList(restore) {
      if (restore) {
        var w = state.id ? byId(state.id) : null;
        if (w) input.value = w.name;
      }
      listbox.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      state.open = false;
      state.active = -1;
    }
    function setActive(i) {
      if (!state.opts.length) return;
      if (i < 0) i = 0;
      if (i >= state.opts.length) i = state.opts.length - 1;
      state.opts.forEach(function (o) { o.classList.remove("active"); });
      state.active = i;
      var o = state.opts[i];
      o.classList.add("active");
      input.setAttribute("aria-activedescendant", o.id);
      if (o.scrollIntoView) o.scrollIntoView({ block: "nearest" });
    }
    function choose(id) {
      var w = byId(id);
      if (!w) return;
      state.id = id;
      input.dataset.selectedId = id;
      input.value = w.name;
      closeList(false);
      syncUrl();
      renderCompare();
    }
    function commitExact() {
      var v = input.value.trim().toLowerCase();
      if (!v) return false;
      for (var i = 0; i < DATA.vehicles.length; i++) {
        var w = DATA.vehicles[i];
        if (w.name.toLowerCase() === v && inClass(w)) { choose(w.id); return true; }
      }
      return false;
    }
    function setSelected(id) {
      var w = byId(id);
      if (!w) return;
      state.id = id;
      input.dataset.selectedId = id;
      input.value = w.name;
    }
    function refresh() { if (state.open) openList(""); }
    input.addEventListener("focus", function () { openList(""); });
    input.addEventListener("input", function () {
      var v = input.value;
      var selName = state.id && byId(state.id) ? byId(state.id).name : "";
      if (selName && v.length > selName.length && v.indexOf(selName) === 0) {
        v = v.slice(selName.length);
        input.value = v;
      }
      openList(v);
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!state.open) openList("");
        else setActive(state.active + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (state.open) setActive(state.active - 1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (state.open && state.active >= 0 && state.opts[state.active]) {
          choose(state.opts[state.active].getAttribute("data-id"));
        } else if (state.open && !commitExact()) {
          closeList(true);
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        if (state.open) closeList(true);
      }
    });
    input.addEventListener("blur", function () {
      setTimeout(function () {
        if (document.activeElement !== input && state.open) {
          if (!commitExact()) closeList(true);
        }
      }, 0);
    });
    document.addEventListener("mousedown", function (e) {
      if (state.open && !input.parentElement.contains(e.target)) {
        if (!commitExact()) closeList(true);
      }
    });
    state.choose = choose;
    state.setSelected = setSelected;
    state.refresh = refresh;
    return state;
  }
  var params = new URLSearchParams(location.search);
  var aId = params.get("a");
  if (!byId(aId)) aId = "truffade-thrax";
  var bId = params.get("b");
  if (!byId(bId)) bId = "progen-emerus";
  combos.a = setupCombo(selA, document.querySelector("#vehicle-a-listbox"), "a");
  combos.b = setupCombo(selB, document.querySelector("#vehicle-b-listbox"), "b");
  combos.a.setSelected(aId);
  combos.b.setSelected(bId);
  if (filt) filt.addEventListener("change", function () {
    var v = filt.value;
    function inClassId(id) {
      var w = byId(id);
      return !!w && (v === "all" || w["class"] === v);
    }
    var nextA = combos.a.id, nextB = combos.b.id;
    if (!inClassId(nextA)) {
      var fa = firstInClass(v, null);
      if (fa) nextA = fa.id;
    }
    if (!inClassId(nextB) || nextB === nextA) {
      var fb = firstInClass(v, nextA);
      if (fb) nextB = fb.id;
    }
    combos.a.setSelected(nextA);
    combos.b.setSelected(nextB);
    combos.a.refresh();
    combos.b.refresh();
    filterTable();
    syncUrl();
    renderCompare();
  });
  syncUrl();
  renderCompare();
}

function filterTable() {
  var input = document.querySelector("[data-table-search]");
  var filt = document.querySelector("[data-class-filter]");
  var rows = document.querySelectorAll("[data-vehicles-rows] tr:not([data-table-empty])");
  var count = document.querySelector("[data-table-count]");
  if (!input) return;
  var q = input.value.trim().toLowerCase();
  var cls = filt ? filt.value : "all";
  var shown = 0;
  rows.forEach(function (tr) {
    var hay = (tr.getAttribute("data-search") || "").toLowerCase();
    var ok = (!q || hay.indexOf(q) !== -1) && (cls === "all" || hay.indexOf("class:" + cls.toLowerCase()) !== -1);
    tr.hidden = !ok;
    if (ok) shown++;
  });
  var empty = document.querySelector("[data-table-empty]");
  if (empty) empty.hidden = shown !== 0;
  if (count) count.textContent = "Mostrando " + shown + " de " + DATA.vehicles.length + " veículos.";
}

syncStamps();
populateSelects();
var searchInput = document.querySelector("[data-table-search]");
if (searchInput) searchInput.addEventListener("input", filterTable);
filterTable();

// Phase 5 (F-06): wire the canonical share panel's Copy button. The panel
// was added to this page in Phase 5; the page JS previously had no
// [data-copy-link] wiring. Mirrors fps-calculator.js copyText.
(function () {
  var panel = document.querySelector(".share-panel");
  if (!panel) return;
  var btn = panel.querySelector("[data-copy-link]");
  var input = panel.querySelector("[data-share-link-input]");
  if (!btn || !input) return;
  var labelEl = btn.querySelector("[data-copy-link-label]");
  var orig = labelEl ? labelEl.textContent : "";
  btn.addEventListener("click", function () {
    var url = input.value;
    function done(msg) {
      if (labelEl) labelEl.textContent = msg;
      window.setTimeout(function () { if (labelEl) labelEl.textContent = orig; }, 1600);
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = url;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done("Copiado!"); } catch (e) { done("Não foi possível copiar"); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done("Copiado!"); }, fallback);
    } else {
      fallback();
    }
  });
})();
