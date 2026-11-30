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
  "fetched": "2026-11-30T18:59:02Z",
  "week": 49,
  "restaurants": {
    "man-in-the-moon": {
      "status": "ok",
      "fetched": "2026-11-30T18:59:02Z",
      "week": 49,
      "priceInfo": "Dagens Lunch 165 kr Inkl. salladsbuffé och kaffe · Serveras vardagar kl 11.00-14.00",
      "days": [
        {
          "weekday": "Måndag",
          "dishes": [
            {
              "name": "Timjanbakad kycklingfilé",
              "desc": "med svamprisotto och sauterad purjolök",
              "price": "165 kr"
            }
          ]
        },
        {
          "weekday": "Tisdag",
          "dishes": [
            {
              "name": "Pytt i panna",
              "desc": "med rödbetssallad, stekt ägg och inlagd gurka",
              "price": "165 kr"
            },
            {
              "name": "Stekt lax",
              "desc": "med vitvinssås, färskpotatis och broccoli",
              "price": "165 kr"
            }
          ]
        },
        {
          "weekday": "Onsdag",
          "dishes": [
            {
              "name": "Skånsk kalops",
              "desc": "med rödbetor och kokt potatis",
              "price": "165 kr"
            }
          ]
        },
        {
          "weekday": "Torsdag",
          "dishes": [
            {
              "name": "Weisswurst",
              "desc": "med pepparrotssås, stekt lök och potatis",
              "price": "165 kr"
            },
            {
              "name": "Sesampanerad kolja",
              "desc": "med ponzumajo, pakchoi och stekt ris",
              "price": "165 kr"
            }
          ]
        },
        {
          "weekday": "Fredag",
          "dishes": [
            {
              "name": "Fläsknoisette",
              "desc": "med champinjonsås, råstekt potatis och haricot verts",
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
          "name": "Tortellini i het tomatsås",
          "desc": "",
          "price": "175 kr"
        }
      ]
    },
    "sue-ellen": {
      "status": "ok",
      "fetched": "2026-11-30T18:59:02Z",
      "week": 49,
      "priceInfo": "Lunchpris Måndag - torsdag 160:- (13:00-14:00 150:- Take Away 145:-) · Fredagar 170:- (13:00-14:00 160:- Take Away 150:-) · 30/11 - 4/12 11:00 - 14:00",
      "days": [
        {
          "weekday": "Måndag",
          "dishes": [
            {
              "name": "Tempererad fläskytterfilé",
              "desc": "champinjongräddsås, parmesanpommes (L)",
              "price": "160:-"
            },
            {
              "name": "Dillhalstrad hokifilé",
              "desc": "tartaresås, picklad lök, kokt potatis (Ä,L)",
              "price": "160:-"
            }
          ]
        },
        {
          "weekday": "Tisdag",
          "dishes": [
            {
              "name": "Wallenbergare",
              "desc": "rödvinssky, rårörda lingon, potatispuré, små gröna ärter (L,Ä,G)",
              "price": "160:-"
            },
            {
              "name": "Räk- & laxfylld flundra",
              "desc": "saffransgräddsås, dill, friterad purjolök, basilikakrossad potatis (Ä,L)",
              "price": "160:-"
            }
          ]
        },
        {
          "weekday": "Onsdag",
          "dishes": [
            {
              "name": "Peppargrillad fläskschnitzel (opanerad)",
              "desc": "vitlöksbearnaise, tomatsallad, persiljerostad potatis (Ä)",
              "price": "160:-"
            },
            {
              "name": "Citronbakad kapkummel",
              "desc": "dillkryddad tomatsås, gräddfil, potatis (L)",
              "price": "160:-"
            }
          ]
        },
        {
          "weekday": "Torsdag",
          "dishes": [
            {
              "name": "Ört- &  parmesanfylld pannbiff",
              "desc": "salviagräddsås, timjan, purjolöksstekt potatis (L,Ä,G)",
              "price": "160:-"
            },
            {
              "name": "Bouillabaissepocherad sejrygg",
              "desc": "crudité, spenat, aioli, potatis (Ä)",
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
              "name": "Chili- & vitlöksfrästa vannameiräkor",
              "desc": "potatiscaesarsallad, örtaioli (Ä,L)",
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
          "desc": "Krämig tomatrisotto, parmesan, edamamebönor, spenat, salladslök (L)",
          "price": ""
        },
        {
          "name": "SOULFOOD",
          "desc": "Fläskytterfilé i red curry, koriander, bönor, jasminris",
          "price": ""
        }
      ]
    },
    "adria": {
      "status": "ok",
      "fetched": "2026-11-30T18:59:02Z",
      "week": 49,
      "priceInfo": "Lunch tisdag - fredag 11:30-14:00 · Hembakad focaccia och olivolja ingår i lunchen · Dagens 165:- · Hela veckan 155:-",
      "days": [
        {
          "weekday": "Tisdag",
          "dishes": [
            {
              "name": "Pestogratinerad laxfilé",
              "desc": "slungad haricots verts med datterinitomater, chili, vitlök, rostad potatis.",
              "price": "165:-"
            }
          ]
        },
        {
          "weekday": "Onsdag",
          "dishes": [
            {
              "name": "Spezzatino",
              "desc": "Högrevsgryta med morot, lök, selleri, gröna ärtor, öter. Serveras med basmatirisris.",
              "price": "165:-"
            }
          ]
        },
        {
          "weekday": "Torsdag",
          "dishes": [
            {
              "name": "Färska Tagliatelle",
              "desc": "med fisk- och skaldjursragu med fiskbuljong, chili, vitlök, datterinitomater, perilja.",
              "price": "165:-"
            }
          ]
        },
        {
          "weekday": "Fredag",
          "dishes": [
            {
              "name": "Färska Tagliatelle",
              "desc": "med bräserad oxkindsragu, tomat, rödvin, Parmigiano.",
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
          "desc": "Färska Tagliatelle med krämig tomatsås på datterinitomater, Parmigiano, basilika, burrata (VEG)",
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
