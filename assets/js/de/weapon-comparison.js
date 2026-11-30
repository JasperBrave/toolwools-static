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
  "lastChecked": "2026-11-24",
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
        "Die günstigste Waffe. Preis umstritten: IGN gibt $495 an (via gta6everything, geprüft 20. Nov. 2026); GTA6Info, fpsgen und tracker.gg geben $550 an."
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
        "Lucias Pistole (von Rockstar benannt). Genauigkeit umstritten: howtovideogames eigene PS5-Aufnahme zeigt 4,5, nicht 4,2."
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
        "Preis in GTA6Infos eigener Preistabelle mit (*) als umstritten markiert; fpsgen und vAnother Level (auf dem Bildschirm) geben ebenfalls $1,050 an.",
        "Erweitertes Magazin von 8 auf 36 Schuss: GTA6Direct (via GTABase), einzige Quelle."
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
        "Jasons Pistole (von Rockstar benannt)."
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
        "Genauigkeit/Handling umstritten: Dexerto, fpsgen und The Games Wiki geben 4,6 / 7,7 an; GTA6Info (DayOne), IGN, GTABase, guiasgta6 und Mobalytics geben 4,4 / 8,2 an. Als 4,4 / 8,2 geführt (Mehrheit). Hinweis: IGN gibt die einzigartige Guardian-ES18-Variante mit 4,6 / 7,7 an, was die Abweichung erklären könnte.",
        "Preis: GTA6Direct gibt „Price not published yet“ an, während Dexerto, GTA6Info, fpsgen und GTABase $1,550 angeben."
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
        "Handling umstritten: Dexerto, fpsgen und The Games Wiki geben 7,7 an; GTA6Info (DayOne), IGN, GTABase, guiasgta6 und Mobalytics geben 8,0 an. Als 8,0 geführt (Mehrheit)."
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
        "Ohne Werte in der Weapons_List von GTA6Info genannt; Werte von Dexerto, fpsgen, The Games Wiki und IGN, alle stimmen bei 4,0 / 4,2 / 8,2 / 4,2 überein."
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
        "Stärkste Pistole im Gleichstand (7,0 Schaden, geteilt mit der Scorpio Akulus)."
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
        "Stärkste Pistole im Gleichstand (7,0 Schaden, geteilt mit der Fairview Kalinga .50)."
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
        "Revolver der Ultimate Edition (von Rockstar benannt); wird nicht bei Ammu-Nation verkauft, also kein Standardpreis."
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
        "Alle 8 Maschinenpistolen haben Schaden 4,2 gemeinsam; sie unterscheiden sich nur bei Genauigkeit / Handling / Reichweite."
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
        "Zählt als Seitenwaffe (kleine Maschinenpistole) für das Limit von 2 Seitenwaffen."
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
        "Zählt als Seitenwaffe (Maschinenpistole) für das Limit von 2 Seitenwaffen."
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
        "Zählt als Seitenwaffe für das Limit von 2 Seitenwaffen."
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
        "Genauigkeit/Handling umstritten: Dexerto, fpsgen und The Games Wiki geben 4,0 / 7,9 an; GTA6Info (DayOne), IGN, guiasgta6 und Mobalytics geben 5,0 / 6,9 an. Als 5,0 / 6,9 geführt (Mehrheit)."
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
        "Die Wertetabelle von GTA6Info nennt diese Waffe „AdB PD-80“; ihre eigene Preistabelle, Dexerto, fpsgen, The Games Wiki, tracker.gg und Beebom nennen sie alle PD-90. Die Liste verwendet PD-90.",
        "Preis in GTA6Infos eigener Preistabelle mit (*) als umstritten markiert; Dexerto, fpsgen, tracker.gg, The Games Wiki und Beebom geben alle $3,350 an."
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
        "Der Angebotspreis von $350 ist der Preis beim ersten Besuch / der Gear-Up-Mission; der Standardpreis ist $700 (GamesRadar+; PS5-Aufnahme von howtovideogame). fpsgen führt sie als kostenlos in der Story (früh in der Story vergeben). fpsgen gibt Handling 5,2 an; vAnother Level las 5,6 auf dem Bildschirm (MELOO, Ben-Gun), also wird 5,6 geführt.",
        "Zubehör-Slots, auf dem Bildschirm abgelesen von vAnother Level (Moreland 850 Modify-Menü): Barrels, Foregrips, Forends, Iron Sights, Lights, Magazines, Muzzles & Suppressors, Optics, Pistol Grips, Saddles, Stocks."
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
        "vAnother Level las 7,4 / 4,8 / 5,8 / 2,5 auf dem Bildschirm, merkte aber an, dass der Menüpreis von $3,460 „Waffe und Mods enthält“ und dass die Genauigkeit von 4,8 ein modifizierter Messwert ist. Die Serien-Genauigkeit 4,5 wird geführt (GTA6Info, fpsgen)."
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
        "Doppellauf (Läufe nebeneinander); die frühere Notiz des Plans, dass die Moreland 850 „beide Läufe auf einmal“ abfeuert, ist falsch; die Drifter ist die Doppelläufige."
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
        "Höchster Schaden (7,7) unter den Schrotflinten mit Magazin."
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
        "Die einzige vollautomatische Schrotflinte."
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
        "Ein einzigartiger KZ-59 mit Zombie-Artwork wird nur auf der Rodgers Ranch für $2,630 verkauft, nach Gold auf allen Schießständen (GTA6Info); eine Variante, nicht diese Basiswaffe."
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
        "Magazingröße nicht veröffentlicht: GTA6Info gibt „-“ an, vAnother Level gibt „?“ an. Bleibt null, wird nie geraten."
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
        "Umstrittener Wert geklärt: Dexerto, GTA6Info, vAnother Level (auf dem Bildschirm), Exputer, guiasgta6, Pro Game Guides, gta6heists, The Games Wiki, libertycity, theleonida („auf PS5 im Spiel geprüft, 19. Nov.“) und MeowDB („im Spiel gesehen“) stimmen alle bei 6,0 / 5,8 / 6,2 überein. Nur Beebom gibt 6,8 / 5,0 / 5,8 an, der Ausreißer. RetroBroker merkt an, dass frühe Aufnahmen eine Reichweite von 5,5–6,2 zeigen."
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
        "Genauigkeit/Handling umstritten: Dexerto, fpsgen und MeowDB („im Spiel gesehen“) geben 3,5 / 7,1 an; GTA6Info (DayOne), guiasgta6, Mobalytics, gta6codes und gta6heists geben 4,5 / 6,1 an. Als 4,5 / 6,1 geführt (Mehrheit)."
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
        "Beste Genauigkeit unter den Sturmgewehren im Gleichstand (6,2, geteilt mit der Hillinger Heathen) und beste Reichweite unter den Sturmgewehren (6,5)."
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
        "Höchster Schaden (5,8) und höchste Reichweite (6,9) unter den Sturmgewehren."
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
        "Die schwächste Waffe im Spiel (1,5 Schaden); Kleinwildgewehr, kein Kampfgewehr. Manche Anleitungen ordnen es als Scharfschützengewehr ein; guiasgta6 ordnet es als taktisches Gewehr ein, als Tactical Rifles geführt.",
        "Genauigkeit von einer Quelle umstritten: MeowDB gibt einen „modifizierten“ Messwert von 8,8 Genauigkeit / 5,0 Handling / 7,8 Reichweite an; GTA6Info, guiasgta6, HeistAtlas, Game8, GTABase und Exputer geben alle 8,0 / 5,8 / 7,0 an. Als 8,0 / 5,8 / 7,0 geführt.",
        "Preis bleibt null: Game8 gibt $1,100 an (einzige Quelle); die Preistabelle von GTA6Info lässt die W-22 aus und GTABase gibt keinen Preis an."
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
        "Der Angebotspreis von $450 ist der Preis beim ersten Besuch / der Gear-Up-Mission; der Standardpreis ist $900 (PS5-Aufnahme von howtovideogame; Dexerto).",
        "Magazin umstritten: GTA6Info, Dexerto und playday.one geben 17 an; vAnother Levels Stream-Ablesung zeigte 24 im Menü. Als 17 geführt, mit 24 als erweitertem Magazin (24 Schuss $110, $55 im Angebot; 33 Schuss $130, ebenfalls von RetroBroker veröffentlicht)."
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
        "Konflikt bei den Scharfschützengewehr-Werten: GTA6Info (DayOne) gibt 7,5 Genauigkeit / 3,8 Handling / 7,5 Reichweite an; fpsgen, The Games Wiki und gamex geben 8,3 / 2,9 / 8,4 an. Als 8,3 / 2,9 / 8,4 geführt (Mehrheit + Angaben vom Ladenbildschirm)."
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
        "Konflikt bei den Scharfschützengewehr-Werten: GTA6Info (DayOne) gibt 7,6 Genauigkeit / 4,0 Handling / 7,5 Reichweite an; fpsgen und The Games Wiki geben 8,4 / 3,1 / 8,4 an. Als 8,4 / 3,1 / 8,4 geführt (Mehrheit + Angaben vom Ladenbildschirm). Ein kostenloser einzigartiger SM-69 („Killtelligence SM-69“) wird von Bret bei seiner ersten Jagdmission vergeben; eine Variante, nicht diese Basiswaffe."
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
        "Ohne Werte in der Weapons_List von GTA6Info genannt; Werte von fpsgen und The Games Wiki, stimmen bei 6,8 / 8,6 / 3,3 / 8,4 überein. gta6codes.fr führt sie ebenfalls als genaueste Waffe (8,6) mit Reichweite 8,4.",
        "Magazingröße und Kaliber in den geprüften Quellen nicht veröffentlicht; bleibt null, wird nie geraten."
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
        "Genauigkeitskonflikt, ZUGUNSTEN von 8,8 GEKLÄRT (siehe Anhang (b)): Dexerto, MeowDB („im Spiel gesehen“), GrindStat, fpsgen („jeder Wert stammt von den Bildschirmen von Ammu-Nation“), The Games Wiki („wie der Laden sie für die Serienwaffen zeigt“), libertycity und Power Up Gaming geben alle 8,8 Genauigkeit / 3,6 Handling / 8,4 Reichweite an. Allein die DayOne-Tabelle von GTA6Info gibt 8,0 / 4,5 / 7,5 an (ihr eigener Abschnitt „Quick picks“ nannte zuvor 8,8). Als 8,8 / 3,6 / 8,4 geführt. Günstigstes Scharfschützengewehr; die genaueste Waffe im Laden."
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
        "Scharfschützengewehr mit dem höchsten Schaden (8,5). Genauigkeit umstritten: GTA6Info (DayOne) gibt 7,0 an; fpsgen und The Games Wiki geben 7,8 an; RetroBroker merkt an, dass frühe Aufnahmen 7,8-8,5 zeigen. Als 7,8 geführt (unteres Ende des beobachteten Bereichs). Handling/Reichweite: GTA6Info gibt 3,5 / 7,5 an; fpsgen, The Games Wiki und RetroBroker geben 2,5 / 8,5 an.",
        "Kaliber: Die Tabelle von GTA6Info schreibt „.50 BFG“, gelesen als .50 BMG laut RetroBroker."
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
        "Preis aus einer einzigen Quelle: Nur Dexerto gibt $15,250 an („Preis und Werte anhand des Ladenbildschirms im Spiel bestätigt“); die Best-Weapons-Seite von GTA6Info sagt „No published price yet“ und ihre Preistabelle lässt das LMG 6 aus. Die Werte (6,8 / 2,8 / 2,8 / 6,5) stimmen bei GTA6Info, IGN, guiasgta6 und Dexerto überein."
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
        "Höchster Schaden im Gleichstand mit dem GLR40 (9,2)."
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
        "Preis in GTA6Infos eigener Preistabelle mit (*) als umstritten markiert; Dexerto, guiasgta6, The Games Wiki und Exputer geben alle $15,500 an. Eine Anleitung sagt, dass der kostenlose GLR40 (Lagerraum des Sunrise Motel, Tequesta) keine einzigartige Waffe ist, sondern dieselbe Basiswaffe, kostenlos."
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
        "Höchste Schadenswertung im Spiel (9,6). Kaufmöglichkeit umstritten: Eine Anleitung sagt, „Raketen können nicht gekauft werden“; Dexerto führt ihn als verkauft in Expanded-Ammu-Nation-Läden für $16,000, und mehrere Anleitungen berichten von einem kostenlosen H-AT im Balsero-Bunker (unter einem Wohnmobil in der Nähe der Griffin Shooting Range)."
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

function formatLong(iso) {
  var parts = String(iso).split("-");
  var months = ["Januar", "Februar", "März", "April", "Mai", "Juni",
    "Juli", "August", "September", "Oktober", "November", "Dezember"];
  var y = Number(parts[0]), m = Number(parts[1]), d = Number(parts[2]);
  if (!y || !m || !d) return String(iso);
  return d + ". " + months[m - 1] + " " + y;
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
  if (w.provenance === "on-screen") return "AM BILDSCHIRM";
  if (w.verified === "single-source") return "VORLÄUFIG";
  if (w.provenance === "provisional") return "VORLÄUFIG";
  return "GEMELDET";
}

function ratingBar(label, a, b) {
  var aw = a == null ? 0 : Number(a) * 10;
  var bw = b == null ? 0 : Number(b) * 10;
  var pill = "";
  if (a != null && b != null) {
    if (Number(a) > Number(b)) pill = '<span class="winner-pill">A gewinnt</span>';
    else if (Number(b) > Number(a)) pill = '<span class="winner-pill">B gewinnt</span>';
    else pill = '<span class="winner-pill">Unentschieden</span>';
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
  var aSale = a.salePrice != null ? ' <span class="field-hint">(Sale ' + fmtPrice(a.salePrice) + ')</span>' : "";
  var bSale = b.salePrice != null ? ' <span class="field-hint">(Sale ' + fmtPrice(b.salePrice) + ')</span>' : "";
  var html = '<div class="verdict-body"><div><p class="verdict-kicker">' + (CLASS_NAMES[a["class"]] || esc(a["class"])) + ' vs ' + (CLASS_NAMES[b["class"]] || esc(b["class"])) + '</p>' +
    '<h3 class="verdict-title">' + esc(a.name) + ' <span class="unit">vs</span> ' + esc(b.name) + '</h3>' +
    '<p class="verdict-desc">Schaden, Genauigkeit, Handling und Reichweite sind die eigenen Werte des Spiels von 10, keine Trefferpunkte. ' + esc(a.name) + ': ' + badge(a) + '. ' + esc(b.name) + ': ' + badge(b) + '.</p></div></div>' +
    ratingBar("Schaden", a.stats.damage, b.stats.damage) +
    ratingBar("Genauigkeit", a.stats.accuracy, b.stats.accuracy) +
    ratingBar("Handling", a.stats.handling, b.stats.handling) +
    ratingBar("Reichweite", a.stats.range, b.stats.range) +
    '<dl class="stat-grid">' +
    detailRow("Magazin", a.mag != null ? String(a.mag) + (a.extendedMag != null ? " (ext. " + a.extendedMag + ")" : "") : "n/a",
      b.mag != null ? String(b.mag) + (b.extendedMag != null ? " (ext. " + b.extendedMag + ")" : "") : "n/a") +
    detailRow("Feuermodus", esc(FIREMODE[a.fireMode] || a.fireMode || "n/a"), esc(FIREMODE[b.fireMode] || b.fireMode || "n/a")) +
    detailRow("Kaliber", esc(a.calibre || "n/a"), esc(b.calibre || "n/a")) +
    detailRow("Preis", fmtPrice(a.price) + aSale, fmtPrice(b.price) + bSale) +
    detailRow("Freischaltung", esc(a.unlock || "n/a"), esc(b.unlock || "n/a")) +
    '</dl>';
  var notes = [];
  (a.notes || []).forEach(function (n) { notes.push(esc(a.name) + ": " + esc(n)); });
  (b.notes || []).forEach(function (n) { notes.push(esc(b.name) + ": " + esc(n)); });
  if (notes.length) {
    html += '<div class="upgrade-box"><p class="eyebrow-muted">Hinweise</p><ul>';
    notes.forEach(function (n) { html += "<li>" + n + "</li>"; });
    html += "</ul></div>";
  }
  html += '<div class="share-row"><button type="button" class="btn-chip" data-copy-link><span data-copy-link-label>Vergleichslink kopieren</span></button></div>';
  host.innerHTML = html;
  var btn = host.querySelector("[data-copy-link]");
  if (btn) btn.addEventListener("click", function () {
    var url = location.href;
    var label = btn.querySelector("[data-copy-link-label]");
    function done(msg) { if (label) label.textContent = msg; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done("Link kopiert"); }, function () { done("Kopieren fehlgeschlagen, kopiere die Adressleiste"); });
    } else { done("Kopiere die Adressleiste"); }
  });
}

function classLabel(c) {
  if (typeof CLASS !== "undefined" && CLASS[c]) return CLASS[c];
  if (typeof CLASS_NAMES !== "undefined" && CLASS_NAMES[c]) return CLASS_NAMES[c];
  return c;
}

var CLASS_NAMES = {"Assault Rifles": "Sturmgewehre (Assault Rifles)", "Launchers": "Raketenwerfer (Launchers)", "Machine Guns": "Maschinengewehre (Machine Guns)", "Pistols": "Pistolen (Pistols)", "Revolvers": "Revolver (Revolvers)", "SMGs": "Maschinenpistolen (SMGs)", "Shotguns": "Schrotflinten (Shotguns)", "Sniper Rifles": "Scharfschützengewehre (Sniper Rifles)", "Tactical Rifles": "Taktische Gewehre (Tactical Rifles)"};

var FIREMODE = {"Semi-auto": "Halbautomatisch", "Full auto": "Vollautomatisch", "3-round burst": "3-Schuss-Salve", "Bolt action": "Repetierer", "Pump action": "Pump-Action", "Break action": "Break-Action", "Single shot": "Einzelschuss"};

function populateSelects() {
  var selA = document.querySelector("[data-weapon-a]");
  var selB = document.querySelector("[data-weapon-b]");
  var filt = document.querySelector("[data-class-filter]");
  if (!selA || !selB) return;
  var cls = classes();
  if (filt) {
    cls.forEach(function (c) {
      var o = document.createElement("option");
      o.value = c; o.textContent = CLASS_NAMES[c] || c;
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
  if (count) count.textContent = "Angezeigt: " + shown + " von " + DATA.weapons.length + " Waffen.";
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
      try { document.execCommand("copy"); done("Kopiert!"); } catch (e) { done("Kopieren fehlgeschlagen"); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done("Kopiert!"); }, fallback);
    } else {
      fallback();
    }
  });
})();
