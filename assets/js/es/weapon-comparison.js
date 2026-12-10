// weapon-comparison.js — GTA 6 Weapon Comparison page logic.
// The browse-all table, best strip and default comparison are static HTML
// (SEO/GEO content). This module owns the interactive bits: the A/B picker,
// class filter, table search, share URLs, and the "Last checked" stamps
// (single source of truth = data/weapons.json, embedded below as DATA).
// It never invents a stat, price or date: every row comes from DATA.

var DATA = {
  "coverage": {
    "note": "Phase 1: 53 base guns. Unique variants, melee and throwables excluded (no published stats).",
    "rosterBase": 53,
    "weapons": 53
  },
  "lastChecked": "2026-12-10",
  "version": "1.0.0",
  "weapons": [
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": ".380",
      "class": "Pistols",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Sidearm",
      "id": "scorpio-nipper-38",
      "mag": 8,
      "maker": "Scorpio",
      "name": "Scorpio Nipper .38",
      "notes": [
        "El arma más barata. Precio en disputa: IGN indica $495 (vía gta6everything, consultado el 20 nov 2026); GTA6Info, fpsgen y tracker.gg indican $550."
      ],
      "price": 550,
      "provenance": "on-screen",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 3.0,
        "damage": 2.8,
        "handling": 9.0,
        "range": 3.0
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "9mm",
      "class": "Pistols",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Sidearm",
      "id": "klose-k17",
      "mag": 17,
      "maker": "Klose",
      "name": "Klose K17",
      "notes": [
        "La pistola de Lucia (nombre de Rockstar). Precisión en disputa: la propia grabación de PS5 de howtovideogame marca 4,5, no 4,2."
      ],
      "price": 975,
      "provenance": "on-screen",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/pistols/klose-k17/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 4.2,
        "damage": 4.0,
        "handling": 8.5,
        "range": 3.8
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": ".45",
      "class": "Pistols",
      "extendedMag": 36,
      "fireMode": "Semi-auto",
      "group": "Sidearm",
      "id": "duke-1922",
      "mag": 8,
      "maker": "Duke",
      "name": "Duke 1922",
      "notes": [
        "Precio marcado en disputa (*) en la propia tabla de precios de GTA6Info; fpsgen y vAnother Level (en pantalla) también indican $1,050.",
        "Cargador ampliado de 8 a 36 balas: GTA6Direct (vía GTABase), una sola fuente."
      ],
      "price": 1050,
      "provenance": "on-screen",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "vAnother Level every-weapon (ON SCREEN)",
          "url": "https://vanotherlevel.com/gta-6-every-weapon/"
        },
        {
          "date": "2026-11-24",
          "field": "unlock",
          "name": "vAnother Level every-weapon (ON SCREEN)",
          "url": "https://vanotherlevel.com/gta-6-every-weapon/"
        },
        {
          "date": "2026-11-22",
          "field": "extendedMag",
          "name": "GTA6Direct",
          "url": "https://gta6direct.com/"
        }
      ],
      "stats": {
        "accuracy": 4.8,
        "damage": 5.5,
        "handling": 8.0,
        "range": 4.6
      },
      "unlock": "Requires BuckMe bank account",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [
          "Optics",
          "Muzzle",
          "Magazine",
          "Grip",
          "Light"
        ],
        "examples": []
      },
      "calibre": "9mm",
      "class": "Pistols",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Sidearm",
      "id": "girardi-es9",
      "mag": 15,
      "maker": "Girardi",
      "name": "Girardi ES9",
      "notes": [
        "La pistola de Jason (nombre de Rockstar)."
      ],
      "price": 700,
      "provenance": "on-screen",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "vAnother Level every-weapon (ON SCREEN)",
          "url": "https://vanotherlevel.com/gta-6-every-weapon/"
        },
        {
          "date": "2026-11-19",
          "field": "unlock",
          "name": "Pro Game Guides",
          "url": "https://progameguides.com/gta/best-weapons-in-gta-6/"
        }
      ],
      "stats": {
        "accuracy": 5.2,
        "damage": 4.2,
        "handling": 8.4,
        "range": 4.4
      },
      "unlock": "Free via 'Unwanted Attention' mission; also sold for $700",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "9mm",
      "class": "Pistols",
      "extendedMag": null,
      "fireMode": "3-round burst",
      "group": "Sidearm",
      "id": "girardi-es18",
      "mag": 30,
      "maker": "Girardi",
      "name": "Girardi ES18",
      "notes": [
        "Precisión/manejo en disputa: Dexerto, fpsgen y The Games Wiki indican 4,6 / 7,7; GTA6Info (DayOne), IGN, GTABase, guiasgta6 y Mobalytics indican 4,4 / 8,2. Se publica como 4,4 / 8,2 (mayoría). Nota: IGN indica la variante única Guardian ES18 con 4,6 / 7,7, lo que podría explicar la discrepancia.",
        "Precio: GTA6Direct indica «Price not published yet», mientras que Dexerto, GTA6Info, fpsgen y GTABase indican $1,550."
      ],
      "price": 1550,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "IGN GTA 6 guide",
          "url": "https://www.ign.com/wikis/gta-6/"
        }
      ],
      "stats": {
        "accuracy": 4.4,
        "damage": 4.2,
        "handling": 8.2,
        "range": 4.8
      },
      "unlock": "Expanded Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "9mm",
      "class": "Pistols",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Sidearm",
      "id": "klose-k17-mcd",
      "mag": 24,
      "maker": "Klose",
      "name": "Klose K17 MCD",
      "notes": [
        "Manejo en disputa: Dexerto, fpsgen y The Games Wiki indican 7,7; GTA6Info (DayOne), IGN, GTABase, guiasgta6 y Mobalytics indican 8,0. Se publica como 8,0 (mayoría)."
      ],
      "price": 1700,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/pistols/klose-k17-mcd/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 3.2,
        "damage": 4.0,
        "handling": 8.0,
        "range": 4.2
      },
      "unlock": "Expanded Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "9mm",
      "class": "Pistols",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Sidearm",
      "id": "schlamm-drx",
      "mag": 17,
      "maker": "Schlamm",
      "name": "Schlamm DRX",
      "notes": [
        "Nombrada sin estadísticas en Weapons_List de GTA6Info; estadísticas de Dexerto, fpsgen, The Games Wiki e IGN, todos de acuerdo en 4,0 / 4,2 / 8,2 / 4,2."
      ],
      "price": 2100,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/pistols/schlamm-drx/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "The Games Wiki",
          "url": "https://thegameswiki.com/gta6/wiki/schlamm-drx"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "IGN GTA 6 guide",
          "url": "https://www.ign.com/wikis/gta-6/"
        }
      ],
      "stats": {
        "accuracy": 4.2,
        "damage": 4.0,
        "handling": 8.2,
        "range": 4.2
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": ".50 Magnum",
      "class": "Pistols",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Sidearm",
      "id": "fairview-kalinga-50",
      "mag": 7,
      "maker": "Fairview",
      "name": "Fairview Kalinga .50",
      "notes": [
        "La pistola más potente, empatada (7,0 de daño, compartida con la Scorpio Akulus)."
      ],
      "price": 3100,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 4.0,
        "damage": 7.0,
        "handling": 7.8,
        "range": 5.0
      },
      "unlock": "Expanded Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": ".38 Special",
      "class": "Revolvers",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Sidearm",
      "id": "wortham-wcr1",
      "mag": 5,
      "maker": "Wortham",
      "name": "Wortham WCR1",
      "notes": [],
      "price": 600,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 3.8,
        "damage": 2.2,
        "handling": 9.0,
        "range": 4.5
      },
      "unlock": "Buy 4 more guns to unlock",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": ".38 Special",
      "class": "Revolvers",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Sidearm",
      "id": "hawk-little-38",
      "mag": 6,
      "maker": "Hawk & Little",
      "name": "Hawk & Little .38",
      "notes": [],
      "price": 1075,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 5.0,
        "damage": 2.5,
        "handling": 8.6,
        "range": 4.5
      },
      "unlock": "Buy 4 more guns to unlock",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": ".357 Magnum",
      "class": "Revolvers",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Sidearm",
      "id": "duke-mustang-357",
      "mag": 6,
      "maker": "Duke",
      "name": "Duke Mustang .357",
      "notes": [],
      "price": 1800,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 4.5,
        "damage": 5.7,
        "handling": 8.0,
        "range": 5.5
      },
      "unlock": "Buy 2 more guns to unlock",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": ".44 Magnum",
      "class": "Revolvers",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Sidearm",
      "id": "scorpio-akulus",
      "mag": 6,
      "maker": "Scorpio",
      "name": "Scorpio Akulus",
      "notes": [
        "La pistola más potente, empatada (7,0 de daño, compartida con la Fairview Kalinga .50)."
      ],
      "price": 3000,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 4.2,
        "damage": 7.0,
        "handling": 7.6,
        "range": 6.0
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": ".44 Magnum",
      "class": "Revolvers",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Sidearm",
      "id": "hawk-little-morgan",
      "mag": 6,
      "maker": "Hawk & Little",
      "name": "Hawk & Little Morgan",
      "notes": [
        "Revólver de la Ultimate Edition (nombre de Rockstar); no se vende en Ammu-Nation, así que no tiene precio estándar."
      ],
      "price": null,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "vAnother Level every-weapon (ON SCREEN)",
          "url": "https://vanotherlevel.com/gta-6-every-weapon/"
        },
        {
          "date": "2026-11-22",
          "field": "unlock",
          "name": "gta6.house",
          "url": "https://gta6.house/"
        }
      ],
      "stats": {
        "accuracy": 5.4,
        "damage": 5.7,
        "handling": 7.8,
        "range": 6.0
      },
      "unlock": "Ultimate Edition; unlocked at Ammu-Nation after the Chapter 2 mission 'Coffee Break' (reported)",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "9mm",
      "class": "SMGs",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "vom-feuer-vf5",
      "mag": 30,
      "maker": "Vom Feuer",
      "name": "Vom Feuer VF5",
      "notes": [
        "Los 8 subfusiles comparten Daño 4,2; solo difieren en Precisión / Manejo / Alcance."
      ],
      "price": 2325,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/submachine-guns/vom-feuer-vf5/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 5.0,
        "damage": 4.2,
        "handling": 6.7,
        "range": 4.5
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "9mm",
      "class": "SMGs",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Sidearm",
      "id": "wortham-w-10",
      "mag": 20,
      "maker": "Wortham",
      "name": "Wortham W-10",
      "notes": [
        "Cuenta como arma secundaria (subfusil pequeño) para el límite de 2 armas secundarias."
      ],
      "price": 825,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 3.2,
        "damage": 4.2,
        "handling": 7.5,
        "range": 3.5
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "9mm",
      "class": "SMGs",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Sidearm",
      "id": "zhang-wu-type-9",
      "mag": 10,
      "maker": "Zhang Wu",
      "name": "Zhang Wu Type 9",
      "notes": [
        "Cuenta como arma secundaria (pistola ametralladora) para el límite de 2 armas secundarias."
      ],
      "price": 1100,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 3.8,
        "damage": 4.2,
        "handling": 7.8,
        "range": 3.5
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "9mm",
      "class": "SMGs",
      "extendedMag": null,
      "fireMode": "3-round burst",
      "group": "Sidearm",
      "id": "deever-tech-dsg",
      "mag": 30,
      "maker": "Deever Tech",
      "name": "Deever Tech DSG",
      "notes": [
        "Cuenta como arma secundaria para el límite de 2 armas secundarias."
      ],
      "price": 1350,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 4.2,
        "damage": 4.2,
        "handling": 6.9,
        "range": 4.0
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "9mm",
      "class": "SMGs",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "vom-feuer-vf5c",
      "mag": 30,
      "maker": "Vom Feuer",
      "name": "Vom Feuer VF5C",
      "notes": [
        "Precisión/manejo en disputa: Dexerto, fpsgen y The Games Wiki indican 4,0 / 7,9; GTA6Info (DayOne), IGN, guiasgta6 y Mobalytics indican 5,0 / 6,9. Se publica como 5,0 / 6,9 (mayoría)."
      ],
      "price": 2600,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/submachine-guns/vom-feuer-vf5c/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 5.0,
        "damage": 4.2,
        "handling": 6.9,
        "range": 4.0
      },
      "unlock": "Expanded Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "9mm",
      "class": "SMGs",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "schlamm-dw-9",
      "mag": 30,
      "maker": "Schlamm",
      "name": "Schlamm DW-9",
      "notes": [],
      "price": 1750,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 4.5,
        "damage": 4.2,
        "handling": 6.8,
        "range": 4.0
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "9mm",
      "class": "SMGs",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "bzi-vatra",
      "mag": 20,
      "maker": "BZI",
      "name": "BZI Vatra",
      "notes": [],
      "price": 1200,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 3.8,
        "damage": 4.2,
        "handling": 6.5,
        "range": 4.0
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [
          "Muzzle",
          "Magazine",
          "Light",
          "Grip",
          "Optics"
        ],
        "examples": []
      },
      "calibre": "5.7x28mm",
      "class": "SMGs",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "adb-pd-90",
      "mag": 30,
      "maker": "AdB",
      "name": "AdB PD-90",
      "notes": [
        "La tabla de estadísticas de GTA6Info llama a esta arma «AdB PD-80»; su propia tabla de precios, Dexerto, fpsgen, The Games Wiki, tracker.gg y Beebom la llaman PD-90. La lista usa PD-90.",
        "Precio marcado en disputa (*) en la propia tabla de precios de GTA6Info; Dexerto, fpsgen, tracker.gg, The Games Wiki y Beebom indican $3,350."
      ],
      "price": 3350,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/submachine-guns/adb-pd-90/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-19",
          "field": "price",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/submachine-guns/adb-pd-90/"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "The Games Wiki",
          "url": "https://thegameswiki.com/gta6/wiki/adb-pd-90"
        },
        {
          "date": "2026-11-24",
          "field": "unlock",
          "name": "Beebom",
          "url": "https://beebom.com/gta-6-best-weapons/"
        }
      ],
      "stats": {
        "accuracy": 4.8,
        "damage": 4.2,
        "handling": 6.6,
        "range": 4.2
      },
      "unlock": "Buy 13 more weapons to unlock (Beebom, single source)",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "12-gauge",
      "class": "Shotguns",
      "extendedMag": null,
      "fireMode": "Break action",
      "group": "Longarm",
      "id": "mason-keen-longshot",
      "mag": 2,
      "maker": "Mason & Keen",
      "name": "Mason & Keen Longshot",
      "notes": [],
      "price": 1425,
      "provenance": "on-screen",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "vAnother Level every-weapon (ON SCREEN)",
          "url": "https://vanotherlevel.com/gta-6-every-weapon/"
        }
      ],
      "stats": {
        "accuracy": 4.1,
        "damage": 8.0,
        "handling": 5.0,
        "range": 2.5
      },
      "unlock": "Buy 2 more guns to unlock",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [
          "Barrel",
          "Foregrip",
          "Forend",
          "Optics",
          "Light",
          "Magazine",
          "Muzzle",
          "Grip",
          "Saddle",
          "Stock"
        ],
        "examples": []
      },
      "calibre": "12-gauge",
      "class": "Shotguns",
      "extendedMag": null,
      "fireMode": "Pump action",
      "group": "Longarm",
      "id": "fortune-moreland-850",
      "mag": 5,
      "maker": "Fortune & Son",
      "name": "Fortune & Son Moreland 850",
      "notes": [
        "El precio de oferta de $350 es el precio de la primera visita / misión Gear Up; el precio estándar es $700 (GamesRadar+; grabación de PS5 de howtovideogame). fpsgen lo indica como gratis en la historia (entregado al principio de la historia). fpsgen indica manejo 5,2; vAnother Level leyó 5,6 en pantalla (MELOO, Ben-Gun), así que se publica 5,6.",
        "Ranuras de accesorios leídas en pantalla por vAnother Level (menú Modify de la Moreland 850): Barrels, Foregrips, Forends, Iron Sights, Lights, Magazines, Muzzles & Suppressors, Optics, Pistol Grips, Saddles, Stocks."
      ],
      "price": 700,
      "provenance": "on-screen",
      "salePrice": 350,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "vAnother Level every-weapon (ON SCREEN)",
          "url": "https://vanotherlevel.com/gta-6-every-weapon/"
        },
        {
          "date": "2026-11-22",
          "field": "salePrice",
          "name": "howtovideogame",
          "url": "https://howtovideogame.com/"
        }
      ],
      "stats": {
        "accuracy": 4.2,
        "damage": 7.5,
        "handling": 5.6,
        "range": 2.5
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "12-gauge",
      "class": "Shotguns",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Longarm",
      "id": "girardi-verro",
      "mag": 5,
      "maker": "Girardi",
      "name": "Girardi Verro",
      "notes": [],
      "price": 2700,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 3.9,
        "damage": 7.4,
        "handling": 6.5,
        "range": 2.0
      },
      "unlock": "Buy 4 more guns to unlock",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "12-gauge",
      "class": "Shotguns",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Longarm",
      "id": "girardi-az1200",
      "mag": 5,
      "maker": "Girardi",
      "name": "Girardi AZ1200",
      "notes": [
        "vAnother Level leyó 7,4 / 4,8 / 5,8 / 2,5 en pantalla, pero señaló que el precio de menú de $3,460 «incluye el arma y las modificaciones» y que la precisión de 4,8 es una lectura modificada. La precisión de serie 4,5 se publica (GTA6Info, fpsgen)."
      ],
      "price": 2300,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 4.5,
        "damage": 7.4,
        "handling": 5.8,
        "range": 2.5
      },
      "unlock": "Buy 4 more guns to unlock",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "12-gauge",
      "class": "Shotguns",
      "extendedMag": null,
      "fireMode": "Pump action",
      "group": "Longarm",
      "id": "fortune-gorse-425",
      "mag": 5,
      "maker": "Fortune & Son",
      "name": "Fortune & Son Gorse 425",
      "notes": [],
      "price": 850,
      "provenance": "on-screen",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "vAnother Level every-weapon (ON SCREEN)",
          "url": "https://vanotherlevel.com/gta-6-every-weapon/"
        }
      ],
      "stats": {
        "accuracy": 3.8,
        "damage": 7.5,
        "handling": 6.2,
        "range": 2.0
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "12-gauge",
      "class": "Shotguns",
      "extendedMag": null,
      "fireMode": "Break action",
      "group": "Longarm",
      "id": "shrewsbury-drifter",
      "mag": 2,
      "maker": "Shrewsbury",
      "name": "Shrewsbury Drifter",
      "notes": [
        "De dos cañones (yuxtapuestos); la nota anterior del plan de que la Moreland 850 dispara «ambos cañones a la vez» es errónea; la de dos cañones es la Drifter."
      ],
      "price": 1150,
      "provenance": "on-screen",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "vAnother Level every-weapon (ON SCREEN)",
          "url": "https://vanotherlevel.com/gta-6-every-weapon/"
        }
      ],
      "stats": {
        "accuracy": 4.1,
        "damage": 8.0,
        "handling": 5.0,
        "range": 2.5
      },
      "unlock": "Requires BuckMe bank account",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "12-gauge",
      "class": "Shotguns",
      "extendedMag": null,
      "fireMode": "Break action",
      "group": "Longarm",
      "id": "shrewsbury-hobo",
      "mag": 2,
      "maker": "Shrewsbury",
      "name": "Shrewsbury Hobo",
      "notes": [],
      "price": 1325,
      "provenance": "on-screen",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "vAnother Level every-weapon (ON SCREEN)",
          "url": "https://vanotherlevel.com/gta-6-every-weapon/"
        }
      ],
      "stats": {
        "accuracy": 3.6,
        "damage": 8.0,
        "handling": 6.4,
        "range": 2.0
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "12-gauge",
      "class": "Shotguns",
      "extendedMag": null,
      "fireMode": "Break action",
      "group": "Longarm",
      "id": "mason-keen-shortstraw",
      "mag": 2,
      "maker": "Mason & Keen",
      "name": "Mason & Keen Shortstraw",
      "notes": [],
      "price": 1625,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 3.6,
        "damage": 8.0,
        "handling": 6.4,
        "range": 2.0
      },
      "unlock": "Buy 2 more guns to unlock",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "12-gauge",
      "class": "Shotguns",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Longarm",
      "id": "goodwin-comshot-12",
      "mag": 7,
      "maker": "Goodwin",
      "name": "Goodwin Comshot 12",
      "notes": [
        "El mayor daño (7,7) entre las escopetas alimentadas por cargador."
      ],
      "price": 3825,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 4.2,
        "damage": 7.7,
        "handling": 4.0,
        "range": 2.5
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "12-gauge",
      "class": "Shotguns",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Longarm",
      "id": "girardi-super400",
      "mag": 7,
      "maker": "Girardi",
      "name": "Girardi Super400",
      "notes": [],
      "price": 2825,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 4.2,
        "damage": 7.4,
        "handling": 5.3,
        "range": 2.5
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "12-gauge",
      "class": "Shotguns",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "kozlov-kvga-12",
      "mag": 8,
      "maker": "Kozlov",
      "name": "Kozlov KVGA-12",
      "notes": [
        "La única escopeta totalmente automática."
      ],
      "price": 3650,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/shotguns/kozlov-kvga-12/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 4.5,
        "damage": 7.2,
        "handling": 5.1,
        "range": 2.5
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "7.62x39mm",
      "class": "Assault Rifles",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "kozlov-kz-59",
      "mag": 30,
      "maker": "Kozlov",
      "name": "Kozlov KZ-59",
      "notes": [
        "Un KZ-59 único con arte zombi se vende solo en Rodgers Ranch por $2,630, tras conseguir el oro en todos sus campos de tiro (GTA6Info); es una variante, no esta arma base."
      ],
      "price": 1250,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/assault-rifles/kozlov-kz-59/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 5.2,
        "damage": 5.4,
        "handling": 5.2,
        "range": 6.5
      },
      "unlock": "Buy 2 more guns to unlock",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "5.56x45mm",
      "class": "Assault Rifles",
      "extendedMag": null,
      "fireMode": "3-round burst",
      "group": "Longarm",
      "id": "hillinger-heathen",
      "mag": null,
      "maker": "Hillinger",
      "name": "Hillinger Heathen",
      "notes": [
        "Tamaño de cargador no publicado: GTA6Info indica «-»; vAnother Level indica «?». Queda en null, nunca se inventa."
      ],
      "price": 2450,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 6.2,
        "damage": 5.0,
        "handling": 5.8,
        "range": 6.2
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [
          "Barrel",
          "Grip",
          "Light",
          "Magazine",
          "Muzzle",
          "Optics",
          "Stock"
        ],
        "examples": []
      },
      "calibre": "5.56x45mm",
      "class": "Assault Rifles",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "duke-556",
      "mag": 30,
      "maker": "Duke",
      "name": "Duke 556",
      "notes": [
        "Cifra en disputa resuelta: Dexerto, GTA6Info, vAnother Level (en pantalla), Exputer, guiasgta6, Pro Game Guides, gta6heists, The Games Wiki, libertycity, theleonida («comprobado en el juego en PS5, 19 nov») y MeowDB («visto en el juego») coinciden en 6,0 / 5,8 / 6,2. Solo Beebom indica 6,8 / 5,0 / 5,8, el valor atípico. RetroBroker señala que las primeras capturas muestran un alcance de 5,5–6,2."
      ],
      "price": 1450,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/assault-rifles/duke-556/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "The Leonida",
          "url": "https://theleonida.com/weapons/duke-556"
        }
      ],
      "stats": {
        "accuracy": 6.0,
        "damage": 5.0,
        "handling": 5.8,
        "range": 6.2
      },
      "unlock": "Requires BuckMe bank account",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "7.62x39mm",
      "class": "Assault Rifles",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "kozlov-hind",
      "mag": 30,
      "maker": "Kozlov",
      "name": "Kozlov Hind",
      "notes": [
        "Precisión/manejo en disputa: Dexerto, fpsgen y MeowDB («visto en el juego») indican 3,5 / 7,1; GTA6Info (DayOne), guiasgta6, Mobalytics, gta6codes y gta6heists indican 4,5 / 6,1. Se publica como 4,5 / 6,1 (mayoría)."
      ],
      "price": 1700,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/assault-rifles/kozlov-hind/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 4.5,
        "damage": 5.4,
        "handling": 6.1,
        "range": 4.5
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "5.56x45mm",
      "class": "Assault Rifles",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "vom-feuer-vf-g1",
      "mag": 30,
      "maker": "Vom Feuer",
      "name": "Vom Feuer VF-G1",
      "notes": [
        "La mejor precisión entre los fusiles de asalto, empatada (6,2, compartida con la Hillinger Heathen), y el mejor alcance entre los fusiles de asalto (6,5)."
      ],
      "price": 3700,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 6.2,
        "damage": 5.0,
        "handling": 5.8,
        "range": 6.5
      },
      "unlock": "Expanded Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "7.62x51mm",
      "class": "Assault Rifles",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "adb-fra",
      "mag": 20,
      "maker": "AdB",
      "name": "AdB FRA",
      "notes": [
        "El mayor daño (5,8) y alcance (6,9) entre los fusiles de asalto."
      ],
      "price": 2900,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 5.0,
        "damage": 5.8,
        "handling": 5.3,
        "range": 6.9
      },
      "unlock": "Buy 2 more guns to unlock",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": ".22 LR",
      "class": "Tactical Rifles",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Longarm",
      "id": "wortham-w-22",
      "mag": 15,
      "maker": "Wortham",
      "name": "Wortham W-22",
      "notes": [
        "El arma más débil del juego (1,5 de daño); fusil de caza menor, no fusil de combate. Algunas guías lo clasifican como fusil de francotirador; guiasgta6 lo clasifica como fusil táctico, se publica como Tactical Rifles.",
        "Precisión en disputa por una sola fuente: MeowDB indica una lectura «modificada» de 8,8 de precisión / 5,0 de manejo / 7,8 de alcance; GTA6Info, guiasgta6, HeistAtlas, Game8, GTABase y Exputer indican 8,0 / 5,8 / 7,0. Se publica como 8,0 / 5,8 / 7,0.",
        "Precio queda en null: Game8 indica $1,100 (una sola fuente); la tabla de precios de GTA6Info omite la W-22 y GTABase no indica ningún precio."
      ],
      "price": null,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-18",
          "field": "stats",
          "name": "guiasgta6",
          "url": "https://www.guiasgta6.com/en/weapons/wortham-w-22-gta-6/"
        },
        {
          "date": "2026-11-20",
          "field": "stats",
          "name": "HeistAtlas",
          "url": "https://heistatlas.com/en/database/weapons/wortham-w-22/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "Game8",
          "url": "https://game8.co/games/gta-6/archives/639071"
        }
      ],
      "stats": {
        "accuracy": 8.0,
        "damage": 1.5,
        "handling": 5.8,
        "range": 7.0
      },
      "unlock": "Hunting Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "7.62x51mm",
      "class": "Tactical Rifles",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Longarm",
      "id": "hillinger-m306",
      "mag": 20,
      "maker": "Hillinger",
      "name": "Hillinger M306",
      "notes": [],
      "price": 2375,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 7.5,
        "damage": 6.2,
        "handling": 4.8,
        "range": 7.5
      },
      "unlock": "Buy 4 more guns to unlock",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [
          "Optics",
          "Muzzle",
          "Magazine",
          "Barrel",
          "Grip",
          "Light"
        ],
        "examples": [
          {
            "effect": "+0.4 Handling, -0.4 Range",
            "name": "14\" Carbine barrel",
            "price": 320,
            "source": "Dexerto Mediator page, opened 22 Nov 2026"
          },
          {
            "effect": "Accuracy 7.8 to 8.0, Handling 5.6 to 5.4",
            "name": "Stiff Tip Micro sight",
            "price": 65,
            "source": "howtovideogame, own PS5 recording"
          }
        ]
      },
      "calibre": "9mm",
      "class": "Tactical Rifles",
      "extendedMag": 24,
      "fireMode": "Semi-auto",
      "group": "Longarm",
      "id": "hawk-little-mediator",
      "mag": 17,
      "maker": "Hawk & Little",
      "name": "Hawk & Little Mediator",
      "notes": [
        "El precio de oferta de $450 es el precio de la primera visita / misión Gear Up; el precio estándar es $900 (grabación de PS5 de howtovideogame; Dexerto).",
        "Cargador en disputa: GTA6Info, Dexerto y playday.one indican 17; la lectura del stream de vAnother Level mostró 24 en el menú. Se publica como 17, con 24 como cargador ampliado (24 balas $110, $55 en oferta; 33 balas $130, también publicado por RetroBroker)."
      ],
      "price": 900,
      "provenance": "on-screen",
      "salePrice": 450,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "vAnother Level every-weapon (ON SCREEN)",
          "url": "https://vanotherlevel.com/gta-6-every-weapon/"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/tactical-rifles/hawk-little-mediator/"
        },
        {
          "date": "2026-11-22",
          "field": "salePrice",
          "name": "howtovideogame",
          "url": "https://howtovideogame.com/"
        }
      ],
      "stats": {
        "accuracy": 7.8,
        "damage": 4.8,
        "handling": 5.6,
        "range": 7.0
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "5.56x45mm",
      "class": "Tactical Rifles",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Longarm",
      "id": "wortham-w-14",
      "mag": 20,
      "maker": "Wortham",
      "name": "Wortham W-14",
      "notes": [],
      "price": 1400,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 7.5,
        "damage": 5.8,
        "handling": 5.2,
        "range": 7.2
      },
      "unlock": null,
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "7.62x51mm",
      "class": "Tactical Rifles",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Longarm",
      "id": "hillinger-m306-tmr",
      "mag": 20,
      "maker": "Hillinger",
      "name": "Hillinger M306 TMR",
      "notes": [],
      "price": 2550,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 7.8,
        "damage": 6.2,
        "handling": 5.5,
        "range": 7.5
      },
      "unlock": "Gold on all shooting range challenges",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": ".338 Magnum",
      "class": "Sniper Rifles",
      "extendedMag": null,
      "fireMode": "Bolt action",
      "group": "Longarm",
      "id": "fairview-ff-sr",
      "mag": 10,
      "maker": "Fairview",
      "name": "Fairview FF-SR",
      "notes": [
        "Conflicto del conjunto de francotirador: GTA6Info (DayOne) indica 7,5 de precisión / 3,8 de manejo / 7,5 de alcance; fpsgen, The Games Wiki y gamex indican 8,3 / 2,9 / 8,4. Se publica como 8,3 / 2,9 / 8,4 (mayoría + afirmaciones basadas en la pantalla de la tienda)."
      ],
      "price": 2950,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "The Games Wiki (Laird 350 sniper comparison table)",
          "url": "https://thegameswiki.com/gta6/wiki/fortune-son-laird-350"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List (dissenting figure)",
          "url": "https://gta6info.com/wiki/Weapons_List"
        }
      ],
      "stats": {
        "accuracy": 8.3,
        "damage": 8.0,
        "handling": 2.9,
        "range": 8.4
      },
      "unlock": "Expanded Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "7.62x51mm",
      "class": "Sniper Rifles",
      "extendedMag": null,
      "fireMode": "Bolt action",
      "group": "Longarm",
      "id": "shrewsbury-sm-69",
      "mag": 5,
      "maker": "Shrewsbury",
      "name": "Shrewsbury SM-69",
      "notes": [
        "Conflicto del conjunto de francotirador: GTA6Info (DayOne) indica 7,6 de precisión / 4,0 de manejo / 7,5 de alcance; fpsgen y The Games Wiki indican 8,4 / 3,1 / 8,4. Se publica como 8,4 / 3,1 / 8,4 (mayoría + afirmaciones basadas en la pantalla de la tienda). Bret regala un SM-69 único gratis («Killtelligence SM-69») en su primera misión de caza; es una variante, no esta arma base."
      ],
      "price": 1850,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "The Games Wiki (Laird 350 sniper comparison table)",
          "url": "https://thegameswiki.com/gta6/wiki/fortune-son-laird-350"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List (dissenting figure)",
          "url": "https://gta6info.com/wiki/Weapons_List"
        }
      ],
      "stats": {
        "accuracy": 8.4,
        "damage": 6.8,
        "handling": 3.1,
        "range": 8.4
      },
      "unlock": "Buy 2 more guns to unlock; Expanded Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": null,
      "class": "Sniper Rifles",
      "extendedMag": null,
      "fireMode": "Bolt action",
      "group": "Longarm",
      "id": "shrewsbury-sms-01",
      "mag": null,
      "maker": "Shrewsbury",
      "name": "Shrewsbury SMS-01",
      "notes": [
        "Nombrada sin estadísticas en Weapons_List de GTA6Info; estadísticas de fpsgen y The Games Wiki, de acuerdo en 6,8 / 8,6 / 3,3 / 8,4. gta6codes.fr también la indica como el arma más precisa (8,6), con alcance 8,4.",
        "Tamaño de cargador y calibre no publicados en las fuentes consultadas; quedan en null, nunca se inventan."
      ],
      "price": 2150,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "The Games Wiki (Laird 350 sniper comparison table)",
          "url": "https://thegameswiki.com/gta6/wiki/fortune-son-laird-350"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        }
      ],
      "stats": {
        "accuracy": 8.6,
        "damage": 6.8,
        "handling": 3.3,
        "range": 8.4
      },
      "unlock": "After Bret's ninth hunting quest; Expanded Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "6.5mm",
      "class": "Sniper Rifles",
      "extendedMag": null,
      "fireMode": "Bolt action",
      "group": "Longarm",
      "id": "fortune-laird-350",
      "mag": 5,
      "maker": "Fortune & Son",
      "name": "Fortune & Son Laird 350",
      "notes": [
        "Conflicto de precisión, RESUELTO a favor de 8,8 (ver adenda (b)): Dexerto, MeowDB («visto en el juego»), GrindStat, fpsgen («cada estadística procede de las pantallas de Ammu-Nation»), The Games Wiki («como las muestra la tienda para las armas de serie»), libertycity y Power Up Gaming indican 8,8 de precisión / 3,6 de manejo / 8,4 de alcance. Solo la tabla DayOne de GTA6Info indica 8,0 / 4,5 / 7,5 (su propia sección «Quick picks» decía antes 8,8). Se publica como 8,8 / 3,6 / 8,4. El fusil de francotirador más barato; el arma más precisa de la tienda."
      ],
      "price": 950,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/sniper-rifles/fortune-son-laird-350/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "The Games Wiki (Laird 350 sniper comparison table)",
          "url": "https://thegameswiki.com/gta6/wiki/fortune-son-laird-350"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List (dissenting figure)",
          "url": "https://gta6info.com/wiki/Weapons_List"
        }
      ],
      "stats": {
        "accuracy": 8.8,
        "damage": 6.5,
        "handling": 3.6,
        "range": 8.4
      },
      "unlock": "Expanded Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": ".50 BMG",
      "class": "Sniper Rifles",
      "extendedMag": null,
      "fireMode": "Bolt action",
      "group": "Longarm",
      "id": "fairview-ff-50",
      "mag": 5,
      "maker": "Fairview",
      "name": "Fairview FF-50",
      "notes": [
        "El fusil de francotirador de mayor daño (8,5). Precisión en disputa: GTA6Info (DayOne) indica 7,0; fpsgen y The Games Wiki indican 7,8; RetroBroker señala que las primeras capturas muestran 7,8-8,5. Se publica como 7,8 (el extremo inferior del rango observado). Manejo/alcance: GTA6Info indica 3,5 / 7,5; fpsgen, The Games Wiki y RetroBroker indican 2,5 / 8,5.",
        "Calibre: la tabla de GTA6Info imprime «.50 BFG», que se lee como .50 BMG según RetroBroker."
      ],
      "price": 3975,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "The Games Wiki (Laird 350 sniper comparison table)",
          "url": "https://thegameswiki.com/gta6/wiki/fortune-son-laird-350"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List (dissenting figure)",
          "url": "https://gta6info.com/wiki/Weapons_List"
        }
      ],
      "stats": {
        "accuracy": 7.8,
        "damage": 8.5,
        "handling": 2.5,
        "range": 8.5
      },
      "unlock": "Expanded Ammu-Nation stores only; requires bank account",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "7.62x51mm",
      "class": "Machine Guns",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "goodwin-lmg-6",
      "mag": 100,
      "maker": "Goodwin",
      "name": "Goodwin LMG 6",
      "notes": [
        "Precio de una sola fuente: solo Dexerto indica $15,250 («precio y estadísticas confirmados en la pantalla de la tienda del juego»); la página Best Weapons de GTA6Info dice «No published price yet» y su tabla de precios omite el LMG 6. Las estadísticas (6,8 / 2,8 / 2,8 / 6,5) coinciden en GTA6Info, IGN, guiasgta6 y Dexerto."
      ],
      "price": 15250,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/machine-guns/goodwin-lmg-6/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-19",
          "field": "price",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/machine-guns/goodwin-lmg-6/"
        }
      ],
      "stats": {
        "accuracy": 2.8,
        "damage": 6.8,
        "handling": 2.8,
        "range": 6.5
      },
      "unlock": "Expanded Ammu-Nation stores only",
      "verified": "single-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "5.56x45mm",
      "class": "Machine Guns",
      "extendedMag": null,
      "fireMode": "Full auto",
      "group": "Longarm",
      "id": "adb-m350",
      "mag": 100,
      "maker": "AdB",
      "name": "AdB M350",
      "notes": [],
      "price": 10000,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 3.0,
        "damage": 6.5,
        "handling": 3.2,
        "range": 6.2
      },
      "unlock": "Expanded Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "40mm grenade",
      "class": "Launchers",
      "extendedMag": null,
      "fireMode": "Single shot",
      "group": "Longarm",
      "id": "hillinger-boomer",
      "mag": 1,
      "maker": "Hillinger",
      "name": "Hillinger Boomer",
      "notes": [
        "El mayor daño, empatado con el GLR40 (9,2)."
      ],
      "price": 12000,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 5.0,
        "damage": 9.2,
        "handling": 6.0,
        "range": 4.0
      },
      "unlock": "Expanded Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "40mm grenade",
      "class": "Launchers",
      "extendedMag": null,
      "fireMode": "Semi-auto",
      "group": "Longarm",
      "id": "deever-tech-glr40",
      "mag": 6,
      "maker": "Deever Tech",
      "name": "Deever Tech GLR40",
      "notes": [
        "Precio marcado en disputa (*) en la propia tabla de precios de GTA6Info; Dexerto, guiasgta6, The Games Wiki y Exputer indican $15,500. Una guía dice que el GLR40 gratis (cuarto de la tienda del Sunrise Motel, Tequesta) no es un arma única, es la misma arma base, gratis."
      ],
      "price": 15500,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/launchers/deever-tech-glr40/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 6.0,
        "damage": 9.2,
        "handling": 5.0,
        "range": 4.0
      },
      "unlock": "Expanded Ammu-Nation stores only",
      "verified": "two-source"
    },
    {
      "attachments": {
        "categories": [],
        "examples": []
      },
      "calibre": "66mm rocket",
      "class": "Launchers",
      "extendedMag": null,
      "fireMode": "Single shot",
      "group": "Longarm",
      "id": "hauners-h-at",
      "mag": 1,
      "maker": "Hauners",
      "name": "Hauners H-AT",
      "notes": [
        "La mayor puntuación de daño del juego (9,6). Posibilidad de compra en disputa: una guía dice que «los cohetes no se pueden comprar»; Dexerto indica que se vende en las tiendas Expanded Ammu-Nation por $16,000, y varias guías informan de un H-AT gratis en el búnker Balsero (bajo una autocaravana cerca de Griffin Shooting Range)."
      ],
      "price": 16000,
      "provenance": "reported",
      "salePrice": null,
      "sources": [
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-19",
          "field": "stats",
          "name": "Dexerto GTA 6 Wiki",
          "url": "https://www.dexerto.com/wikis/gta-6/weapons/launchers/hauners-h-at/"
        },
        {
          "date": "2026-11-24",
          "field": "stats",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "GTA6Info Weapons_List",
          "url": "https://gta6info.com/wiki/Weapons_List"
        },
        {
          "date": "2026-11-24",
          "field": "price",
          "name": "fpsgen weapons list",
          "url": "https://fpsgen.com/games/gta-6/weapons"
        }
      ],
      "stats": {
        "accuracy": 4.5,
        "damage": 9.6,
        "handling": 3.0,
        "range": 8.0
      },
      "unlock": "Expanded Ammu-Nation stores only",
      "verified": "two-source"
    }
  ]
};
var CLASS = {"Pistols": "Pistolas", "Revolvers": "Revólveres", "SMGs": "Subfusiles", "Shotguns": "Escopetas", "Assault Rifles": "Fusiles de asalto", "Tactical Rifles": "Fusiles tácticos", "Sniper Rifles": "Fusiles de francotirador", "Machine Guns": "Ametralladoras", "Launchers": "Lanzadores"};
var FIREMODE = {"Semi-auto": "Semiautomático", "Full auto": "Automático", "3-round burst": "Ráfaga de 3 disparos", "Bolt action": "Acción de cerrojo", "Pump action": "Acción de bombeo", "Break action": "Acción basculante", "Single shot": "Un solo disparo"};

function formatLong(iso) {
  var parts = String(iso).split("-");
  var months = ["enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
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
        console.warn("weapon-comparison: baked last-checked stamp differed from data; corrected to " + DATA.lastChecked);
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
  for (var i = 0; i < DATA.weapons.length; i++) {
    if (DATA.weapons[i].id === id) return DATA.weapons[i];
  }
  return null;
}

function classes() {
  var seen = {}, out = [];
  DATA.weapons.forEach(function (w) {
    if (!seen[w["class"]]) { seen[w["class"]] = true; out.push(w["class"]); }
  });
  return out;
}

function badge(w) {
  if (w.provenance === "on-screen") return "EN PANTALLA";
  if (w.verified === "single-source") return "PROVISIONAL";
  if (w.provenance === "provisional") return "PROVISIONAL";
  return "REPORTADO";
}

function ratingBar(label, a, b) {
  var aw = a == null ? 0 : Number(a) * 10;
  var bw = b == null ? 0 : Number(b) * 10;
  var pill = "";
  if (a != null && b != null) {
    if (Number(a) > Number(b)) pill = '<span class="winner-pill">Gana A</span>';
    else if (Number(b) > Number(a)) pill = '<span class="winner-pill">Gana B</span>';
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
  var selA = document.querySelector("[data-weapon-a]");
  var selB = document.querySelector("[data-weapon-b]");
  if (!host || !selA || !selB) return;
  var a = byId(selA.dataset.selectedId), b = byId(selB.dataset.selectedId);
  if (!a || !b) return;
  var aSale = a.salePrice != null ? ' <span class="field-hint">(en oferta ' + fmtPrice(a.salePrice) + ')</span>' : "";
  var bSale = b.salePrice != null ? ' <span class="field-hint">(en oferta ' + fmtPrice(b.salePrice) + ')</span>' : "";
  var html = '<div class="verdict-body"><div><p class="verdict-kicker">' + esc(CLASS[a["class"]] || a["class"]) + ' vs ' + esc(CLASS[b["class"]] || b["class"]) + '</p>' +
    '<h3 class="verdict-title">' + esc(a.name) + ' <span class="unit">vs</span> ' + esc(b.name) + '</h3>' +
    '<p class="verdict-desc">Daño, Precisión, Manejo y Alcance son las valoraciones propias del juego sobre 10, no puntos de vida. ' + esc(a.name) + ': ' + badge(a) + '. ' + esc(b.name) + ': ' + badge(b) + '.</p></div></div>' +
    ratingBar("Daño", a.stats.damage, b.stats.damage) +
    ratingBar("Precisión", a.stats.accuracy, b.stats.accuracy) +
    ratingBar("Manejo", a.stats.handling, b.stats.handling) +
    ratingBar("Alcance", a.stats.range, b.stats.range) +
    '<dl class="stat-grid">' +
    detailRow("Cargador", a.mag != null ? String(a.mag) + (a.extendedMag != null ? " (ampliado: " + a.extendedMag + ")" : "") : "n/a",
      b.mag != null ? String(b.mag) + (b.extendedMag != null ? " (ampliado: " + b.extendedMag + ")" : "") : "n/a") +
    detailRow("Modo de disparo", esc(FIREMODE[a.fireMode] || a.fireMode || "n/a"), esc(FIREMODE[b.fireMode] || b.fireMode || "n/a")) +
    detailRow("Calibre", esc(a.calibre || "n/a"), esc(b.calibre || "n/a")) +
    detailRow("Precio", fmtPrice(a.price) + aSale, fmtPrice(b.price) + bSale) +
    detailRow("Desbloqueo", esc(a.unlock || "n/a"), esc(b.unlock || "n/a")) +
    '</dl>';
  var notes = [];
  (a.notes || []).forEach(function (n) { notes.push(esc(a.name) + ": " + esc(n)); });
  (b.notes || []).forEach(function (n) { notes.push(esc(b.name) + ": " + esc(n)); });
  if (notes.length) {
    html += '<div class="upgrade-box"><p class="eyebrow-muted">Notas</p><ul>';
    notes.forEach(function (n) { html += "<li>" + n + "</li>"; });
    html += "</ul></div>";
  }
  html += '<div class="share-row"><button type="button" class="btn-chip" data-copy-link><span data-copy-link-label>Copiar enlace de comparación</span></button></div>';
  host.innerHTML = html;
  var btn = host.querySelector("[data-copy-link]");
  if (btn) btn.addEventListener("click", function () {
    var url = location.href;
    var label = btn.querySelector("[data-copy-link-label]");
    function done(msg) { if (label) label.textContent = msg; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done("Enlace copiado"); }, function () { done("No se pudo copiar — copia la barra de direcciones"); });
    } else { done("Copia la barra de direcciones"); }
  });
}

function classLabel(c) {
  if (typeof CLASS !== "undefined" && CLASS[c]) return CLASS[c];
  if (typeof CLASS_NAMES !== "undefined" && CLASS_NAMES[c]) return CLASS_NAMES[c];
  return c;
}

function populateSelects() {
  var selA = document.querySelector("[data-weapon-a]");
  var selB = document.querySelector("[data-weapon-b]");
  var filt = document.querySelector("[data-class-filter]");
  if (!selA || !selB) return;
  var cls = classes();
  if (filt) {
    cls.forEach(function (c) {
      var o = document.createElement("option");
      o.value = c; o.textContent = CLASS[c] || c;
      filt.appendChild(o);
    });
  }
  var emptyCell = document.querySelector("[data-table-empty] td");
  var noResultsText = emptyCell ? emptyCell.textContent.trim() : "No guns match your search.";
  var form = document.querySelector("#weapon-form");
  if (form) form.addEventListener("submit", function (e) { e.preventDefault(); });
  var combos = {};
  function firstInClass(v, notId) {
    var list = v === "all" ? DATA.weapons : DATA.weapons.filter(function (w) { return w["class"] === v; });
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
      var hay = (w.name + " " + w["class"] + " " + classLabel(w["class"])).toLowerCase();
      return hay.indexOf(q) !== -1;
    }
    function openList(q) {
      var query = q == null ? "" : String(q).trim().toLowerCase();
      var groups = {};
      cls.forEach(function (c) { groups[c] = []; });
      DATA.weapons.forEach(function (w) { if (matches(w, query)) groups[w["class"]].push(w); });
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
      for (var i = 0; i < DATA.weapons.length; i++) {
        var w = DATA.weapons[i];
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
  if (!byId(aId)) aId = "girardi-es9";
  var bId = params.get("b");
  if (!byId(bId)) bId = "klose-k17";
  combos.a = setupCombo(selA, document.querySelector("#weapon-a-listbox"), "a");
  combos.b = setupCombo(selB, document.querySelector("#weapon-b-listbox"), "b");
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
  var rows = document.querySelectorAll("[data-weapons-rows] tr:not([data-table-empty])");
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
  if (count) count.textContent = "Mostrando " + shown + " de " + DATA.weapons.length + " armas.";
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
      try { document.execCommand("copy"); done("¡Copiado!"); } catch (e) { done("No se pudo copiar"); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done("¡Copiado!"); }, fallback);
    } else {
      fallback();
    }
  });
})();
