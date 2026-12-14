/*
 * MENYERNA — skrivs automatiskt av GitHub Actions varje vardagsmorgon.
 * Redigera inte för hand; dina ändringar skrivs över nästa morgon.
 *
 * status per restaurang:
 *   "ok"     hämtningen lyckades
 *   "stale"  hämtningen misslyckades, men vi visar förra hämtningens meny
 *   "error"  vi har ingen meny alls, bara länken visas
 *
 * Allt efter likhetstecknet nedan MÅSTE vara giltig JSON — inga kommentarer,
 * inga citattecken-lösa nycklar, inget kommatecken efter sista posten.
 * Det är så tools/validate.py kan kontrollera filen innan sidan publiceras.
 *
 * Saknar en dag datum betyder att restaurangen bara skriver ut veckodagar.
 * Sidan matchar då på veckodagsnamn istället — vi hittar inte på datum.
 */
window.MENUS = {
  "fetched": "2026-12-14T02:38:47Z",
  "week": 51,
  "restaurants": {
    "man-in-the-moon": {
      "status": "ok",
      "fetched": "2026-12-14T02:38:47Z",
      "week": 51,
      "priceInfo": "Dagens Lunch 165 kr Inkl. salladsbuffé och kaffe · Serveras vardagar kl 11.00-14.00",
      "days": [
        {
          "weekday": "Måndag",
          "dishes": [
            {
              "name": "Rödvinsbrässerad högrev",
              "desc": "med rostade rotfrukter och potatispuré",
              "price": "165 kr"
            }
          ]
        },
        {
          "weekday": "Tisdag",
          "dishes": [
            {
              "name": "Panerad kyckling",
              "desc": "med basilikacréme och stekt ris",
              "price": "165 kr"
            },
            {
              "name": "Cajunkryddad koljafilé",
              "desc": "med räkceviche, grillad paprika och sötpotatis",
              "price": "165 kr"
            }
          ]
        },
        {
          "weekday": "Onsdag",
          "dishes": [
            {
              "name": "Wallenbergare",
              "desc": "med skirat smör, lingon, gröna ärtor och potatispuré",
              "price": "165 kr"
            }
          ]
        },
        {
          "weekday": "Torsdag",
          "dishes": [
            {
              "name": "Fläsklägg",
              "desc": "med rotmos, skånsk senap och persiljesky",
              "price": "165 kr"
            },
            {
              "name": "Sprödbakad torsk",
              "desc": "med skagenröra, fänkålssallad och kokt potatis",
              "price": "165 kr"
            }
          ]
        },
        {
          "weekday": "Fredag",
          "dishes": [
            {
              "name": "Pasta",
              "desc": "med högrevsragu, kantareller, soltorkade tomater och hyvlad parmesan",
              "price": "165 kr"
            }
          ]
        }
      ],
      "always": [
        {
          "name": "Gravad lax",
          "desc": "med hovmästarsås och dillstuvad potatis",
          "price": "210 kr"
        },
        {
          "name": "Köttbullar",
          "desc": "med potatispuré, gräddsås och rårörda lingon",
          "price": "210 kr"
        },
        {
          "name": "Raggmunk",
          "desc": "med stekt fläsk och rårörda lingon",
          "price": "210 kr"
        },
        {
          "name": "Ricotta- och spenatfylld tortellini",
          "desc": "med basilikasås och parmesan",
          "price": "175 kr"
        }
      ]
    },
    "sue-ellen": {
      "status": "stale",
      "fetched": "2026-12-13T22:46:09Z",
      "week": 50,
      "priceInfo": "Lunchpris Måndag - torsdag 160:- (13:00-14:00 150:- Take Away 145:-) · Fredagar 170:- (13:00-14:00 160:- Take Away 150:-) · 7/12 - 11/12 11:00 - 14:00",
      "days": [
        {
          "weekday": "Måndag",
          "dishes": [
            {
              "name": "Helstekt fläskfilé",
              "desc": "grönpepparsås, bakad tomat, kålrostad potatis (L)",
              "price": "160:-"
            },
            {
              "name": "Vitvinspocherad kolja",
              "desc": "grädde, purjolök, räkor, dill, potatis (L)",
              "price": "160:-"
            }
          ]
        },
        {
          "weekday": "Tisdag",
          "dishes": [
            {
              "name": "(varje tisdag) Wallenbergare",
              "desc": "rödvinssky, rårörda lingon, potatispuré, små gröna ärter (L,Ä,G)",
              "price": "160:-"
            },
            {
              "name": "Flundra, fylld med västerbottenost och lax",
              "desc": "hummersås, dill, lök, citronkokt potatis (Ä,L)",
              "price": "160:-"
            }
          ]
        },
        {
          "weekday": "Onsdag",
          "dishes": [
            {
              "name": "Pepparstekt majskyckling",
              "desc": "BBQ-sås, ranchdressing, friterad nypt potatis (L,Ä)",
              "price": "160:-"
            },
            {
              "name": "Dragon- & parmesanstekt kapkummel",
              "desc": "cherryvinägersås, picklad gurka, dillkrossad potatis (G,L)",
              "price": "160:-"
            }
          ]
        },
        {
          "weekday": "Torsdag",
          "dishes": [
            {
              "name": "Nattbakad högrev",
              "desc": "calvadossås, rödlök, chutney, provençalsk potatis",
              "price": "160:-"
            },
            {
              "name": "Körvelhalstrad sejrygg",
              "desc": "vitvinssås, kräftstjärtar, dill, lök, tomatkokt potatis (L)",
              "price": "160:-"
            }
          ]
        },
        {
          "weekday": "Fredag",
          "dishes": [
            {
              "name": "(varje fredag) Helstekt tempererad oxfilé",
              "desc": "bearnaisesås, marinerade bönor, pommes frites (Ä)",
              "price": "170:-"
            },
            {
              "name": "Grillad gösfilé",
              "desc": "rödbetor, lök, kapris, spenat, potatis (L)",
              "price": "170:-"
            }
          ]
        }
      ],
      "always": [
        {
          "name": "FISKSOPPA",
          "desc": "het aioli, vitlöksbröd (G,Ä)",
          "price": ""
        },
        {
          "name": "VEGETARISK",
          "desc": "Ljummen couscoussallad, grönsaker, fetaost, tomatcoulis",
          "price": ""
        },
        {
          "name": "SOULFOOD",
          "desc": "Sue Ellens Gulasch, gurka, smetana, potatis",
          "price": ""
        }
      ]
    },
    "adria": {
      "status": "stale",
      "fetched": "2026-12-13T22:46:09Z",
      "week": 50,
      "priceInfo": "Lunch tisdag - fredag 11:30-14:00 · Hembakad focaccia och olivolja ingår i lunchen · Dagens 165:- · Hela veckan 155:-",
      "days": [
        {
          "weekday": "Tisdag",
          "dishes": [
            {
              "name": "Rostat kalvkött",
              "desc": "med slungad haricots verts, potatispuré, pepparsås.",
              "price": "165:-"
            }
          ]
        },
        {
          "weekday": "Onsdag",
          "dishes": [
            {
              "name": "La Norma",
              "desc": "Färska Maccheroni, friterad aubergine, tomatsås, vitlök, basilika, ricotta salata.",
              "price": "165:-"
            }
          ]
        },
        {
          "weekday": "Torsdag",
          "dishes": [
            {
              "name": "Färska Maccheroni",
              "desc": "med nöt- och fläskragu, morot, lök, selleri, tomatsås, örter, Parmigiano.",
              "price": "165:-"
            }
          ]
        },
        {
          "weekday": "Fredag",
          "dishes": [
            {
              "name": "Porchetta",
              "desc": "Rullad och grillad fläsksida med öter, stekt savoykål med chili, vitlök, skysås, karamelliserat äpple.",
              "price": "165:-"
            }
          ]
        }
      ],
      "always": [
        {
          "name": "Mums Mums",
          "desc": "Färska Maccheroni med tryffelsalsiccia, svamp, lök, grädde, salvia, Parmigiano.",
          "price": "155:-"
        },
        {
          "name": "Pomodoro e Burrata",
          "desc": "Färska Tagliatelle med krämig tomatsås på datterinitomater, Parmigiano, basilika, burrata. (VEG)",
          "price": "155:-"
        },
        {
          "name": "Insalata di Pollo",
          "desc": "Blandsallad med datterinitomater, morot, rädisa, friterad kyckling, chilimajonäs, Parmigiano, krutonger.",
          "price": "155:-"
        },
        {
          "name": "Fettuccine al Tartufo Bianco",
          "desc": "Hemgjorda fettuccine, smör, Parmigiano, vit tryffel.",
          "price": "365:-"
        }
      ]
    },
    "bastard-burgers": {
      "status": "ok",
      "manual": true,
      "priceInfo": "Dagens lunch 141 kr, dubbel 171 kr · Pommes och dryck ingår",
      "days": [
        {
          "weekday": "Måndag",
          "dishes": [
            {
              "name": "Texas Bacon & BBQ",
              "desc": "Barbequeburgare med svenskt nötkött, bacon, rödlök, sallad, dubbel ost, BBQ-sås och chipotledressing.",
              "price": ""
            }
          ]
        },
        {
          "weekday": "Tisdag",
          "dishes": [
            {
              "name": "London Truffle",
              "desc": "Bistroburgare med svenskt nötkött, tryffelmayo, pepperjackost, ost, picklad rödlök och sallad.",
              "price": ""
            }
          ]
        },
        {
          "weekday": "Onsdag",
          "dishes": [
            {
              "name": "The Bastard Classic Cheese",
              "desc": "Klassisk cheeseburgare med svenskt nötkött, pickles, dubbel ost, mayo, senap, ketchup och gul lök.",
              "price": ""
            }
          ]
        },
        {
          "weekday": "Torsdag",
          "dishes": [
            {
              "name": "New York Original",
              "desc": "Vår variant av gatuköksburgaren med svenskt nötkött, tomat, sallad, dubbel ost, Bastard originaldressing och rödlök.",
              "price": ""
            }
          ]
        },
        {
          "weekday": "Fredag",
          "dishes": [
            {
              "name": "Luleå Cheese",
              "desc": "Norrländsk cheeseburgare med svenskt nötkött, dubbel ost, rödlök och gurk- & jalapeñodressing.",
              "price": ""
            }
          ]
        }
      ]
    }
  }
}
