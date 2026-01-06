const menuData = [
  {
    id: "ciorbe",
    title: { ro: "Ciorbe", en: "Soups" },
    items: [
      {
        name: { ro: "Ciorbă de burtă", en: "Tripe soup" },
        size: "400.00 ml",
        price: "24.00",
        ingredients:
          "Burta de vita* - 70g, Smântână - 66g, Ou - 50g, Morcov, Ceapă, Țelină, Ulei de floarea soarelui, Gogosari in otet (Conține Muștar), Usturoi",
        nutrition: {
          energy: "464.6 / 112.2",
          fat: "9.6",
          sat: "4.3",
          carbs: "1.8",
          sugars: "1.5",
          protein: "4.5",
          salt: "0.1",
        },
        allergens: ["Ouă", "Lapte", "Țelină", "Muștar"],
        notes: ["*provenit din produse congelate"],
      },
      {
        name: { ro: "Ciorbă de văcuță", en: "Beef soup" },
        size: "400.00 ml",
        price: "22.00",
        ingredients:
          "Carne de vită - 50g, Cartofi - 40g, Varză, Ceapă, Ardei, Țelină, Morcovi cruzi, Ulei de floarea soarelui, Bulion -, Mazăre, Fasole",
        nutrition: {
          energy: "237.2 / 57",
          fat: "3.1",
          sat: "0.5",
          carbs: "3.3",
          sugars: "1.2",
          protein: "3.5",
          salt: "0.1",
        },
        allergens: ["Țelină"],
      },
      {
        name: {
          ro: "Ciorbă de fasole boabe cu ciolan afumat",
          en: "Bean soup with smoked pork knuckle",
        },
        size: "400.00ml",
        price: "24.00",
        ingredients:
          "Ciolan fara os [Stabilizator: Difosfati (E 450), Agent de îngroșare: Trifosfati (E 451), Caragenan (E 407), Guma de Xantan (E 415), Glucomananul (E 425), Antioxidant: Lactat de sodiu (E 325), Eritorbat de sodiu (E 316), Ascorbat de sodiu (E 301), Corector de aciditate: Citrati de sodiu (E 331), Conservant: Nitrit de sodiu (E 250), Potențiator de aromă: Monoglutamat de sodiu] (Conține Soia, Lapte) - 80g, Fasole - 50g, Pastă de tomate - ONCU - 40g, Morcov, Ardei, Ceapă, Ulei de floarea soarelui, Leuștean, Oțet din vin alb (Conține Sulfiți), Condimente, Țelină, Gastromix, Sare",
        nutrition: {
          energy: "586 / 140.2",
          fat: "5.3",
          sat: "0.4",
          carbs: "11.5",
          sugars: "4.1",
          protein: "9.5",
          salt: "2.2",
        },
        allergens: ["Soia", "Lapte", "Țelină", "Sulfiți"],
        mayContain: ["Gluten", "Ouă", "Muștar", "Susan"],
      },
    ],
  },
  {
    id: "garnituri",
    title: { ro: "Garnituri", en: "Side dishes" },
    items: [
      {
        name: { ro: "Cartofi natur", en: "Boiled potatoes" },
        size: "200.00 g",
        price: "12.00",
        ingredients: "Cartofi - 189.57g, Unt, Pătrunjel",
        nutrition: {
          energy: "457.2 / 109.7",
          fat: "4.1",
          sat: "2.7",
          carbs: "15.6",
          sugars: "0.7",
          protein: "1.9",
          salt: "0",
        },
        allergens: ["Lapte"],
      },
      {
        name: { ro: "Cartofi prăjiți", en: "French fries" },
        size: "200.00 g",
        price: "13.00",
        ingredients: "Cartofi - 166.67g, Ulei de floarea soarelui - 33.33ml",
        nutrition: {
          energy: "1309.4 / 316.6",
          fat: "25.1",
          sat: "2.6",
          carbs: "19.4",
          sugars: "0.8",
          protein: "2.4",
          salt: "0",
        },
        allergens: [],
      },
      {
        name: { ro: "Cartofi țărănești", en: "Country-style potatoes" },
        size: "200.00 g",
        price: "16.00",
        ingredients:
          "Cartofi - 138.46g, Bacon [Conservant: Acetati de sodiu (acetat de sodiu, diacetat de sodiu) (E 262), Nitrit de sodiu (E 250), Stabilizator: Trifosfati (E 451), Antioxidant: Ascorbat de sodiu (E 301)] (Conține Lapte) - 30.77g, Ardei, Ulei de floarea soarelui, Ceapă",
        nutrition: {
          energy: "633.9 / 152.1",
          fat: "7.6",
          sat: "0.5",
          carbs: "14.9",
          sugars: "1.4",
          protein: "5.3",
          salt: "0.6",
        },
        allergens: ["Lapte"],
        mayContain: ["Țelină"],
      },
      {
        name: { ro: "Ciuperci sote", en: "Sautéed mushrooms" },
        size: "200.00 g",
        price: "17.00",
        ingredients:
          "Ciuperci champignons [Antioxidant: Acid citric (E 330), Conservant: Acid sorbic (E 200)] - 160.26g, Vin alb - 32.05ml, Ulei de floarea soarelui, Pătrunjel, Usturoi",
        nutrition: {
          energy: "428.8 / 103.5",
          fat: "5.4",
          sat: "0.7",
          carbs: "5.3",
          sugars: "0",
          protein: "5",
          salt: "1.8",
        },
        allergens: [],
      },
      {
        name: { ro: "Legume la grătar", en: "Grilled vegetables" },
        size: "200.00 g",
        price: "17.00",
        ingredients:
          "Ceapă - 31.87g, Roșii cherry - 31.87g, Ciuperci champignons - 31.87g, Ardei - 31.87g, Dovlecel - 31.87g, Vinete - 31.87g, Ulei de floarea soarelui, Sare",
        nutrition: {
          energy: "307.7 / 74.3",
          fat: "5.3",
          sat: "0.5",
          carbs: "5.3",
          sugars: "3.8",
          protein: "1.5",
          salt: "0.5",
        },
        allergens: [],
      },
      {
        name: { ro: "Orez basmati cu parmezan", en: "Basmati rice with parmesan" },
        size: "200.00 g",
        price: "16.00",
        ingredients: "Orez - 100g, Parmezan (Conține Lapte) - 50g",
        nutrition: {
          energy: "1181.5 / 280.5",
          fat: "7.8",
          sat: "5",
          carbs: "38",
          sugars: "0.1",
          protein: "14.3",
          salt: "0.6",
        },
        allergens: ["Lapte"],
      },
      {
        name: { ro: "Piure de cartofi", en: "Mashed potatoes" },
        size: "200.00 g",
        price: "13.00",
        ingredients: "Cartofi - 181.82g, Lapte, Unt",
        nutrition: {
          energy: "469.2 / 112.6",
          fat: "4.3",
          sat: "2.8",
          carbs: "15.8",
          sugars: "0.9",
          protein: "2.1",
          salt: "0",
        },
        allergens: ["Lapte"],
      },
    ],
  },
  {
    id: "pui",
    title: { ro: "Pui", en: "Chicken" },
    items: [
      {
        name: {
          ro: "Aripioare de pui cu cartofi prăjiți",
          en: "Chicken wings with fries",
        },
        size: "400.00 g",
        price: "39.00",
        ingredients:
          "Cartofi - 175.44g, Aripi de pui - 175.44g, Sos de ardei iute rosu - 43.86ml, Sos de soia [Conservant: Sorbat de potasiu (E 202), Amidon modificat: Adipat de diAmidon acetilat (E 1422)] (Conține Soia, Gluten), Condimente pentru pui",
        nutrition: {
          energy: "500.2 / 119.4",
          fat: "4.5",
          sat: "1.1",
          carbs: "8.8",
          sugars: "1.2",
          protein: "10.7",
          salt: "0.5",
        },
        allergens: ["Gluten", "Soia"],
        mayContain: ["Ouă", "Lapte", "Țelină", "Muștar"],
      },
      {
        name: {
          ro: "Crochete de pui cu cartofi prăjiți și sos",
          en: "Chicken croquettes with fries and sauce",
        },
        size: "400.00 g",
        price: "39.00",
        ingredients:
          "Cartofi - 114.12g, Piept de pui - 114.12g, Ulei de floarea soarelui - 45.65ml, Pesmet alb din paine (Conține Gluten) - 45.65g, Sos de pui - 28.53ml, Ou - 28.53g, Faina alba de grau 000 [Agent de tratare a făinii: Acid ascorbic (E 300), Cisteina (E 920)] - 22.82g, Condimente pentru pui",
        nutrition: {
          energy: "1707.4 / 410.6",
          fat: "23.4",
          sat: "3.1",
          carbs: "30.3",
          sugars: "8.9",
          protein: "18.9",
          salt: "0.6",
        },
        allergens: ["Gluten", "Ouă"],
        mayContain: ["Lapte", "Țelină", "Muștar"],
      },
      {
        name: { ro: "Gordon bleu", en: "Chicken cordon bleu" },
        size: "250.00 g",
        price: "39.00",
        ingredients:
          "Piept de pui - 85.23g, Ulei de floarea soarelui - 56.82ml, Pesmet alb din paine (Conține Gluten) - 45.45g, Ou - 28.41g, Faina alba de grau 000 [Agent de tratare a făinii: Acid ascorbic (E 300), Cisteina (E 920)] , Sunca de porc, Cascaval (Conține Lapte)",
        nutrition: {
          energy: "2815.3 / 680.1",
          fat: "52",
          sat: "8.8",
          carbs: "29.2",
          sugars: "7.5",
          protein: "23.2",
          salt: "0.9",
        },
        allergens: ["Gluten", "Ouă", "Lapte"],
      },
      {
        name: {
          ro: "Piept de pui cu sos gorgonzola",
          en: "Chicken breast with gorgonzola sauce",
        },
        size: "250.00 g",
        price: "34.00",
        ingredients:
          "Piept de pui - 192.31g, Smantana lichida 20% grasime [Stabilizator: Caragenan (E 407), Guma de Carruba (E 410)] - 32.05g, Gorgonzola (Conține Lapte), Ulei de floarea soarelui",
        nutrition: {
          energy: "1009.9 / 241",
          fat: "13.2",
          sat: "5.9",
          carbs: "1.3",
          sugars: "1.1",
          protein: "29.3",
          salt: "0.5",
        },
        allergens: ["Lapte"],
      },
      {
        name: { ro: "Piept de pui la grătar", en: "Grilled chicken breast" },
        size: "200.00 ml",
        price: "27.00",
        ingredients: "Piept de pui - 193.55g, Ulei de floarea soarelui",
        nutrition: {
          energy: "845 / 201",
          fat: "7.4",
          sat: "1.3",
          carbs: "0.5",
          sugars: "0.3",
          protein: "33.1",
          salt: "0.3",
        },
        allergens: [],
      },
      {
        name: { ro: "Șnițel de pui", en: "Chicken schnitzel" },
        size: "200.00 g",
        price: "27.00",
        ingredients:
          "Piept de pui - 119.05g, Ou - 23.81g, Pesmet (Conține Gluten) - 23.81g, Ulei de floarea soarelui - 23.81ml, Faina alba de grau 000 [Agent de tratare a făinii: Acid ascorbic (E 300), Cisteina (E 920)]",
        nutrition: {
          energy: "2165.4 / 519.1",
          fat: "30.1",
          sat: "4",
          carbs: "26.3",
          sugars: "8.7",
          protein: "35",
          salt: "0.7",
        },
        allergens: ["Gluten", "Ouă"],
      },
    ],
  },
  {
    id: "aperitive",
    title: { ro: "Aperitive", en: "Starters" },
    items: [
      {
        name: { ro: "Bruschete cu roșii și busuioc", en: "Tomato & basil bruschetta" },
        size: "150.00 g",
        price: "21.00",
        ingredients:
          "Roșie - 81.08g, Paine Alba [Conservant: Propionat de calciu (E 282), Acid sorbic (E 200), Agent de tratare a făinii: Acid ascorbic (E 300)] (Conține Gluten) - 64.86g, Ulei de măsline",
        nutrition: {
          energy: "729.9 / 174.9",
          fat: "3.8",
          sat: "0.7",
          carbs: "29.5",
          sugars: "28.3",
          protein: "4.7",
          salt: "0.7",
        },
        allergens: ["Gluten"],
        mayContain: ["Soia", "Susan"],
      },
      {
        name: {
          ro: "Bruschete cu somon afumat și cremă de brânză",
          en: "Smoked salmon & cream cheese bruschetta",
        },
        size: "150.00 g",
        price: "25.00",
        ingredients:
          "Bagheta alba (Conține Gluten) - 94.74g, Crema de branza proaspata [Stabilizator: Guma de Carruba (E 410), Corector de aciditate: Acid citric (E 330)] - 31.58g, Somon afumat la rece [Corector de aciditate: Lactat de calciu (E 327)] - 23.68g",
        nutrition: {
          energy: "1206.8 / 285.8",
          fat: "8.6",
          sat: "4.2",
          carbs: "40.6",
          sugars: "2",
          protein: "11.5",
          salt: "1.7",
        },
        allergens: ["Gluten", "Pește", "Lapte"],
      },
      {
        name: { ro: "Crochete cu cașcaval", en: "Cheese croquettes" },
        size: "160.00 g",
        price: "28.00",
        ingredients:
          "Cascaval (Conține Lapte) - 61.94g, Ulei de floarea soarelui - 41.29ml, Ou - 25.81g, Pesmet alb din paine (Conține Gluten) - 20.65g, Faina alba de grau 000 [Agent de tratare a făinii: Acid ascorbic (E 300), Cisteina (E 920)]",
        nutrition: {
          energy: "3622 / 878.8",
          fat: "72.4",
          sat: "19.8",
          carbs: "28",
          sugars: "11.2",
          protein: "28",
          salt: "2.1",
        },
        allergens: ["Gluten", "Ouă", "Lapte"],
      },
      {
        name: {
          ro: "Mămăliguță cu brânză și smântână",
          en: "Polenta with cheese and sour cream",
        },
        size: "250.00 g",
        price: "28.00",
        ingredients: "Smântână - 99.60g, Faina de malai - 99.60g, Branza de burduf - 49.80g, Sare",
        nutrition: {
          energy: "1190.8 / 284",
          fat: "13.4",
          sat: "8.9",
          carbs: "31.7",
          sugars: "2.5",
          protein: "7.9",
          salt: "1.1",
        },
        allergens: ["Lapte"],
      },
    ],
  },
  {
    id: "berbecut",
    title: { ro: "Berbecuț", en: "Lamb" },
    items: [
      {
        name: {
          ro: "Ciolan de miel cu piure de cartofi",
          en: "Lamb shank with mashed potatoes",
        },
        size: "700.00 g",
        price: "89.00",
        ingredients: "Carne de miel - 500g, Cartofi - 166.67g, Lapte, Unt",
        nutrition: {
          energy: "1206.3 / 288.6",
          fat: "20.3",
          sat: "9.1",
          carbs: "4.6",
          sugars: "0.3",
          protein: "21.6",
          salt: "0.6",
        },
        allergens: ["Lapte"],
      },
      {
        name: {
          ro: "Cotlet de berbecuț cu garnitură și dulceață de ardei iute",
          en: "Lamb chops with side dish and hot pepper jam",
        },
        size: "500.00 g",
        price: "95.00",
        ingredients:
          "Cotlet de berbecut - 286.42g, Cartofi - 163.67g, Pastă de ardei iute Piros Arany [Conservant: Sorbat de potasiu (E 202), Amidon modificat: Adipat de diAmidon acetilat (E 1422), Agent de îngroșare: Guma de Xantan (E 415), Corector de aciditate: Acid citric (E 330)] - 40.92g, Parmezan (Conține Lapte), Usturoi",
        nutrition: {
          energy: "865.7 / 207.1",
          fat: "9",
          sat: "4.4",
          carbs: "6.7",
          sugars: "0.7",
          protein: "24.3",
          salt: "1.4",
        },
        allergens: ["Lapte"],
      },
    ],
  },
  {
    id: "desert",
    title: { ro: "Desert", en: "Desserts" },
    items: [
      {
        name: { ro: "Cheesecake cu înghețată", en: "Cheesecake with ice cream" },
        size: "170.00 g",
        price: "24.00",
        ingredients:
          "Brânză de vaci - 53.80g, Inghetata de vanilie (Conține Ouă, Lapte) - 26.90g, Gem de caise [Antioxidant: Acid citric (E 330), Stabilizator: Pectine: pectina, pectina amidata (E 440)] - 26.90g, Frisca neindulcita 32% grasime [Stabilizator: Caragenan (E 407)] (Conține Lapte) - 26.90g, Biscuiti populari [Agent de afânare: Bicarbonat de sodiu (E 500ii), Carbonati de amoniu: carbonat de amoniu, carbonat acid e amoniu (E 503), Corector de aciditate: Acid citric (E 330), Conservant: Metabisulfit de sodiu (E 223)] (Conține Gluten, Sulfiți) - 21.52g, Zahăr, Unt, gelatina",
        nutrition: {
          energy: "1936.9 / 461.9",
          fat: "22.5",
          sat: "14.4",
          carbs: "52",
          sugars: "50.4",
          protein: "12.5",
          salt: "0.8",
        },
        allergens: ["Gluten", "Ouă", "Lapte", "Sulfiți"],
        mayContain: ["Arahide", "Fructe cu coajă lemnoasă", "Susan"],
      },
      {
        name: {
          ro: "Clătite cu dulceață/ciocolată",
          en: "Pancakes with jam/chocolate",
        },
        size: "150.00 g",
        price: "18.00",
        ingredients:
          "Lapte UHT 3.5% - 33.63ml, Ou - 33.63g, Gem de prune [Agent gelatinizant: Pectine: pectina, pectina amidata (E 440), Corector de aciditate: Acid citric (E 330)] - 26.91g, Ciocolata cu lapte [Emulsifiant: Lecitine (E 322)] - 26.91g, Faina alba de grau 000 [Agent de tratare a făinii: Acid ascorbic (E 300), Cisteina (E 920)] - 26.91g, zahăr vanilat, Esență de rom [Agent de îngroșare: Guma de Xantan (E 415)]",
        nutrition: {
          energy: "1624.3 / 388.4",
          fat: "14",
          sat: "7.1",
          carbs: "54.8",
          sugars: "52",
          protein: "9.6",
          salt: "0.2",
        },
        allergens: ["Gluten", "Ouă", "Lapte"],
        mayContain: ["Fructe cu coajă lemnoasă"],
      },
      {
        name: { ro: "Clătite cu înghețată", en: "Pancakes with ice cream" },
        size: "150.00 g",
        price: "24",
        ingredients:
          "Inghetata cu aroma de vanilie - 79.21g, Lapte - 24.75ml, Ou - 24.75g, Faina alba de grau 000, zahăr vanilat, Esență de rom",
        nutrition: {
          energy: "1511.8 / 361.7",
          fat: "16.1",
          sat: "12.4",
          carbs: "45.1",
          sugars: "33.9",
          protein: "8.7",
          salt: "0.3",
        },
        allergens: ["Gluten", "Ouă", "Lapte"],
        mayContain: ["Arahide", "Soia"],
      },
      {
        name: { ro: "Înghețată", en: "Ice cream" },
        size: "200.00 g",
        price: "21.00",
        ingredients:
          "Inghetata de vanilie (Conține Ouă, Lapte) - 186.05g, Friscă vegetala [Colorant: Caroteni (amestec de caroteni, b -caroteni) (E 160 a), Stabilizator: Hidroxipropil celuloza (E 463), Alginat de sodiu (E 401), Fosfati de sodiu (E 339), Sorbitol (E 420i), Emulsifiant: Lecitine (E 322), Esterii acidului acetic cu mono- si digliceridele (E 472), esterii lactici ai mono- şi digliceridelor cu acizi graşi (E 472b)] (Conține Soia, Lapte), Topping aroma ciocolata [Conservant: Sorbat de potasiu (E 202)]",
        nutrition: {
          energy: "960.2 / 230",
          fat: "13.3",
          sat: "8.9",
          carbs: "23.6",
          sugars: "23.3",
          protein: "3.9",
          salt: "0.1",
        },
        allergens: ["Ouă", "Soia", "Lapte"],
      },
      {
        name: { ro: "Lava cake cu înghețată", en: "Lava cake with ice cream" },
        size: "170.00 g",
        price: "24.00",
        ingredients:
          "Ou - 53.13g, Ciocolata neagra [Emulsifiant: Lecitine (E 322)] - 37.19g, Inghetata cu aroma de vanilie [Emulsifiant: Esterii acidului acetic cu mono- si digliceridele (E 472), Stabilizator: gumă guar (E412), Caragenan (E 407), Colorant: Caroteni (amestec de caroteni, b -caroteni) (E 160 a)] (Conține Lapte) - 26.56g, Unt - 21.25g, Faina alba de grau 000 [Agent de tratare a făinii: Acid ascobic (E 300), Cisteina (E 920)] - 21.25g, Zahăr",
        nutrition: {
          energy: "2770.8 / 665",
          fat: "42.6",
          sat: "25.5",
          carbs: "56.3",
          sugars: "50.3",
          protein: "12.5",
          salt: "0.3",
        },
        allergens: ["Gluten", "Ouă", "Lapte"],
        mayContain: ["Arahide", "Soia", "Fructe cu coajă lemnoasă"],
      },
      {
        name: { ro: "Papanași cu dulceață", en: "Papanasi with jam" },
        size: "180.00 g",
        price: "28.00",
        ingredients:
          "Branza de vaci 6% grasime - 73.77g, Faina alba de grau 000 [Agent de tratare a făinii: Acid ascorbic (E 300), Cisteina (E 920)] - 63.93g, Zahăr - 29.51g, Ou, Esență de vanilie [Agent de îngroșare: Guma de Xantan (E 415)]",
        nutrition: {
          energy: "3419.4 / 815.2",
          fat: "7.1",
          sat: "0.4",
          carbs: "87",
          sugars: "86.9",
          protein: "20",
          salt: "0.2",
        },
        allergens: ["Gluten", "Ouă", "Lapte"],
      },
    ],
  },
  {
    id: "mic-dejun",
    title: { ro: "Mic dejun", en: "Breakfast" },
    items: [
      {
        name: { ro: "Mic dejun White House", en: "White House breakfast" },
        size: "400.00 g",
        price: "49.00",
        ingredients:
          "Iaurt - 123.89g, Paine Alba [Conservant: Propionat de calciu (E 282), Acid sorbic (E 200), Agent de tratare a făinii: Acid ascorbic (E 300)] (Conține Gluten) - 70.80g, Roșii cherry - 35.40g, Brânză Feta - 35.40g, Cascaval DeSenvis (Conține Lapte) - 26.55g, Masline, Gem de caise [Antioxidant: Acid citric (E 330), Stabilizator: Pectine: pectina, pectina amidata (E 440)] , Sunca Praga [Antioxidant: Acid ascorbic (E 300), Conservant: Nitrit de sodiu (E 250), Stabilizator: Trifosfati (E 451)] , Muschi tiganesc [Stabilizator: Trifosfati (E 451), Antioxidant: Ascorbat de sodiu (E 301), Conservant: Acetati de sodiu (acetat de sodiu, diacetat de sodiu) (E 262), Nitrit de sodiu (E 250)] (Conține Lapte), Salam Banatean [Antioxidant: Acid ascorbic (E 300), Conservant: Nitrit de sodiu (E 250)] , Branza topita cu smantana triungiuri [Emulsifiant: Polifosfati (E 452), Difosfati (E 450), Citrati de sodiu (E 331), Fosfati de sodiu (E 339), Stabilizator: Caragenan (E 407), Corector de aciditate: Acid citric (E 330), Conservant: Nisin (E 234)] , Unt",
        nutrition: {
          energy: "784.2 / 187.8",
          fat: "9.4",
          sat: "3.9",
          carbs: "16.1",
          sugars: "15",
          protein: "9.5",
          salt: "1.5",
        },
        allergens: ["Gluten", "Lapte"],
        mayContain: ["Soia", "Țelină", "Muștar", "Susan"],
      },
      {
        name: { ro: "Ochiuri", en: "Fried eggs" },
        size: "100.00 g",
        price: "14.00",
        ingredients:
          "Ou - 45.45g, Paine Alba [Conservant: Propionat de calciu (E 282), Acid sorbic (E 200), Agent de tratare a făinii: Acid ascorbic (E300)] (Conține Gluten) - 36.36g, Ulei de floarea soarelui",
        nutrition: {
          energy: "2912.5 / 703.2",
          fat: "51.1",
          sat: "7.2",
          carbs: "41.1",
          sugars: "39.3",
          protein: "19",
          salt: "1.3",
        },
        allergens: ["Gluten", "Ouă"],
        mayContain: ["Soia", "Susan"],
      },
      {
        name: { ro: "Omletă simplă", en: "Plain omelette" },
        size: "150.00 g",
        price: "15",
        ingredients: "Ou - 140.63g, Ulei de floarea soarelui",
        nutrition: {
          energy: "845.7 / 204",
          fat: "17",
          sat: "3.4",
          carbs: "0.3",
          sugars: "0.3",
          protein: "12.5",
          salt: "0.4",
        },
        allergens: ["Ouă"],
      },
      {
        name: { ro: "Omletă țărănească", en: "Country omelette" },
        size: "250.00 g",
        price: "21.00",
        ingredients:
          "Ou - 96.15g, Paine Alba [Conservant: Propionat de calciu (E 282), Acid sorbic (E 200), Agent de tratare a făinii: Acid ascorbic (E 300)] (Conține Gluten) - 76.92g, Ulei de floarea soarelui, Cascaval (Conține Lapte), Ciuperci champignons [Antioxidant: Acid citric (E 330), Conservant: Acid sorbic (E 200)] , Sunca de porc",
        nutrition: {
          energy: "1233.6 / 297.9",
          fat: "20.9",
          sat: "5.8",
          carbs: "16.8",
          sugars: "15.8",
          protein: "10.3",
          salt: "0.8",
        },
        allergens: ["Gluten", "Ouă", "Lapte"],
        mayContain: ["Soia", "Susan"],
      },
    ],
  },
  {
    id: "paste",
    title: { ro: "Paste", en: "Pasta" },
    items: [
      {
        name: { ro: "Bolognese", en: "Bolognese" },
        size: "400.00 g",
        price: "38.00",
        ingredients:
          "Carne de vițel - 100g, Paste integrale Penne Rigate (Conține Gluten) - 100g, Sos de rosii Datterini - 80ml, Țelină - 30g, Parmezan (Conține Lapte), Morcov, Ceapă",
        nutrition: {
          energy: "673.6 / 161.2",
          fat: "4.4",
          sat: "2",
          carbs: "18.2",
          sugars: "15.5",
          protein: "10.8",
          salt: "0.3",
        },
        allergens: ["Gluten", "Lapte", "Țelină"],
        mayContain: ["Soia"],
      },
      {
        name: { ro: "Carbonara", en: "Carbonara" },
        size: "350.00 g",
        price: "38.00",
        ingredients:
          "Paste spaghetti (Conține Gluten) - 120g, Ou - 100g, Kaizer afumat [Conservant: Nitrit de sodiu (E 250), Stabilizator: Trifosfati (E 451), Antioxidant: Ascorbat de sodiu (E 301), Agent gelatinizant: Caragenan (E 407)] (Conține Lapte) - 60g, Parmezan (Conține Lapte) - 50g, Ulei de floarea soarelui",
        nutrition: {
          energy: "1267.1 / 303.8",
          fat: "15.4",
          sat: "4.1",
          carbs: "24.4",
          sugars: "23.4",
          protein: "16.5",
          salt: "0.9",
        },
        allergens: ["Gluten", "Ouă", "Lapte"],
        mayContain: ["Soia"],
      },
      {
        name: { ro: "Fetucine", en: "Fettuccine" },
        size: "400.00 g",
        price: "38.00",
        ingredients:
          "Smantana lichida 20% grasime [Stabilizator: Caragenan (E 407), Guma de Carruba (E 410)] - 76.19g, Piept de pui - 76.19g, Paste (Conține Gluten) - 64.76g, Bacon [Conservant: Acetati de sodiu (acetat de sodiu, diacetat de sodiu) (E 262), Nitrit de sodiu (E 250), Stabilizator: Trifosfati (E 451), Antioxidant: Ascorbat de sodiu (E 301)] (Conține Lapte) - 60.95g, Vin alb - 38.10ml, Ciuperci champignons - 38.10g, Ulei de floarea soarelui - 30.48ml, Parmezan (Conține Lapte)",
        nutrition: {
          energy: "1309.5 / 313.5",
          fat: "19.8",
          sat: "5.5",
          carbs: "17.1",
          sugars: "1.4",
          protein: "14.5",
          salt: "0.8",
        },
        allergens: ["Gluten", "Lapte"],
        mayContain: ["Țelină"],
      },
      {
        name: { ro: "Paste cu fructe de mare", en: "Seafood pasta" },
        size: "400.00 g",
        price: "48.00",
        ingredients:
          "Paste spaghetti (Conține Gluten) - 98.77g, Roșii cherry - 65.84g, Calamar - 49.38g, Scoici - 49.38g, Vin alb - 41.15ml, Creveți - 41.15g, Ulei de floarea soarelui - 32.92ml, Unt, Usturoi, Pătrunjel",
        nutrition: {
          energy: "1147.6 / 276.2",
          fat: "15.1",
          sat: "4",
          carbs: "22.8",
          sugars: "21.1",
          protein: "10.2",
          salt: "0.4",
        },
        allergens: ["Gluten", "Crustacee", "Lapte", "Moluște"],
        mayContain: ["Ouă", "Soia"],
      },
      {
        name: { ro: "Penne quatro formaggi", en: "Penne quattro formaggi" },
        size: "400.00 g",
        price: "38.00",
        ingredients:
          "Smantana lichida [Stabilizator: Caragenan (E 407)] - 100g, Paste fainoase Penne rigate fara ou (Conține Gluten) - 100g, Gorgonzola (Conține Lapte) - 50g, Brânză Emmental - 50g, Parmezan (Conține Lapte) - 50g",
        nutrition: {
          energy: "1318.8 / 316.3",
          fat: "19.9",
          sat: "13.2",
          carbs: "19.4",
          sugars: "18.4",
          protein: "14.5",
          salt: "0.6",
        },
        allergens: ["Gluten", "Lapte"],
      },
    ],
  },
  {
    id: "peste",
    title: { ro: "Pește", en: "Fish & seafood" },
    items: [
      {
        name: { ro: "Păstrăv la tigaie", en: "Pan-fried trout" },
        size: "100.00 g",
        price: "18.00",
        ingredients: "Pastrav de mare - 83.33g, Ulei de floarea soarelui",
        nutrition: {
          energy: "1221.3 / 294.1",
          fat: "22.9",
          sat: "2.7",
          carbs: "0",
          sugars: "0",
          protein: "22",
          salt: "0.1",
        },
        allergens: ["Pește"],
      },
      {
        name: { ro: "Platou de pește", en: "Fish platter" },
        size: "500.00 g",
        price: "97.00",
        ingredients:
          "Pastrav de mare - 138.31g, Scoici - 69.16g, Somon - 69.16g, Roșii cherry - 55.33g, Calamar - 55.33g, Creveți - 41.49g, Vin alb - 34.58ml, Ulei de floarea soarelui - 34.58ml, Pătrunjel, Usturoi",
        nutrition: {
          energy: "905 / 217.3",
          fat: "14.4",
          sat: "2",
          carbs: "1.3",
          sugars: "0.6",
          protein: "19.5",
          salt: "0.6",
        },
        allergens: ["Crustacee", "Pește", "Moluște"],
      },
      {
        name: { ro: "Somon la grătar", en: "Grilled salmon" },
        size: "200.00 g",
        price: "65.00",
        ingredients: "Somon - 190.48g, Ulei de floarea soarelui",
        nutrition: {
          energy: "1002 / 241",
          fat: "18.5",
          sat: "3.4",
          carbs: "0",
          sugars: "0",
          protein: "18.7",
          salt: "0.1",
        },
        allergens: ["Pește"],
      },
      {
        name: {
          ro: "Somon servit cu brocoli, cartofi natur și sos",
          en: "Salmon with broccoli, boiled potatoes, and sauce",
        },
        size: "450.00 g",
        price: "88.00",
        ingredients:
          "Somon - 175.78g, Cartofi - 131.84g, Brocoli - 87.89g, Ulei de floarea soarelui - 35.16ml, Unt, Usturoi",
        nutrition: {
          energy: "965.4 / 232.9",
          fat: "18.6",
          sat: "4.6",
          carbs: "6",
          sugars: "0.7",
          protein: "9.9",
          salt: "0.1",
        },
        allergens: ["Pește", "Lapte"],
      },
      {
        name: { ro: "Sote midii", en: "Sautéed mussels" },
        size: "400.00 g",
        price: "46.00",
        ingredients:
          "Midii - 321.03g, Roșii cherry - 32.10g, Paine Alba [Conservant: Propionat de calciu (E 282), Acid sorbic (E 200), Agent de tratare a făinii: Acid ascorbic (E 300)] (Conține Gluten) - 25.68g, Vin alb, Ulei de floarea soarelui, Usturoi, Pătrunjel",
        nutrition: {
          energy: "511.5 / 121.7",
          fat: "4.4",
          sat: "0.7",
          carbs: "5.8",
          sugars: "5.3",
          protein: "13.9",
          salt: "1.9",
        },
        allergens: ["Gluten", "Moluște"],
        mayContain: ["Soia", "Susan"],
      },
    ],
  },
  {
    id: "porc",
    title: { ro: "Porc", en: "Pork" },
    items: [
      {
        name: { ro: "Borcanul bunicii", en: "Grandma's jar" },
        size: "700.00 g",
        price: "59.00",
        ingredients:
          "Ceafă de porc - 134.27g, Cârnați de porc - 134.27g, Faina de malai - 89.51g, Castraveti murati - 71.61g, Untură de porc - 71.61g, Branza de burduf - 62.66g, Gogosari in otet - 44.76g, Ulei de floarea soarelui - 44.76ml, Ou - 44.76g, Piper negru, Sare",
        nutrition: {
          energy: "1468.2 / 353.9",
          fat: "28.6",
          sat: "10.6",
          carbs: "13.5",
          sugars: "0.9",
          protein: "10.2",
          salt: "1.3",
        },
        allergens: ["Ouă", "Lapte"],
      },
      {
        name: { ro: "Ceafă de porc", en: "Pork neck" },
        size: "200.00 g",
        price: "29.00",
        ingredients: "Ceafă de porc - 187.50g, Ulei de floarea soarelui",
        nutrition: {
          energy: "1627 / 391.5",
          fat: "31.3",
          sat: "9.6",
          carbs: "0",
          sugars: "0",
          protein: "27.6",
          salt: "0.2",
        },
        allergens: [],
      },
      {
        name: {
          ro: "Coaste de porc cu cartofi și sos",
          en: "Pork ribs with potatoes and sauce",
        },
        size: "700.00 g",
        price: "65.00",
        ingredients:
          "Coaste de porc - 437.50g, Cartofi - 145.83g, Varză - 36.46g, Varză - 36.46g, maioneza, Castraveti murati, Ketchup, Morcov, Parmezan (Conține Lapte)",
        nutrition: {
          energy: "834.9 / 201.2",
          fat: "15.1",
          sat: "3.9",
          carbs: "5.6",
          sugars: "1.2",
          protein: "10.3",
          salt: "0.2",
        },
        allergens: ["Ouă", "Lapte", "Muștar"],
      },
      {
        name: {
          ro: "Cotlet de porc cu os, cartofi și sos",
          en: "Pork chop with bone, potatoes and sauce",
        },
        size: "450.00 g",
        price: "45.00",
        ingredients:
          "Cotlet de porc - 262.14g, Cartofi - 174.76g, Ulei de floarea soarelui, Sos Brun Spaniol (Conține Gluten, Lapte)",
        nutrition: {
          energy: "575.4 / 137.5",
          fat: "4.8",
          sat: "1",
          carbs: "6.9",
          sugars: "0.3",
          protein: "15.5",
          salt: "0.1",
        },
        allergens: ["Gluten", "Lapte"],
        mayContain: ["Ouă", "Soia", "Țelină", "Muștar"],
      },
      {
        name: {
          ro: "Mușchiuleț de porc în crustă de bacon",
          en: "Pork tenderloin in bacon crust",
        },
        size: "500.00 g",
        price: "58.00",
        ingredients:
          "Muschiulet de porc - 209.03g, Cartofi - 125.42g, Fasole - 83.61g, Bacon [Conservant: Acetati de sodiu (acetat de sodiu, diacetat de sodiu) (E 262), Nitrit de sodiu (E 250), Stabilizator: Trifosfati (E 451), Antioxidant: Ascorbat de sodiu (E 301)] (Conține Lapte) - 33.44g, Lapte, Ulei de floarea soarelui, Unt, Sos Brun Spaniol (Conține Gluten, Lapte), Usturoi, Piper negru, Sare",
        nutrition: {
          energy: "637.6 / 152.8",
          fat: "8.3",
          sat: "2.1",
          carbs: "5.9",
          sugars: "0.9",
          protein: "13",
          salt: "0.5",
        },
        allergens: ["Gluten", "Lapte"],
        mayContain: ["Ouă", "Soia", "Țelină", "Muștar"],
      },
      {
        name: {
          ro: "Mușchiuleț fraged de porc",
          en: "Tender pork tenderloin",
        },
        size: "200.00 g",
        price: "34.00",
        ingredients: "Muschiulet de porc - 192.31g, Ulei de floarea soarelui",
        nutrition: {
          energy: "770 / 183.8",
          fat: "8.8",
          sat: "1.9",
          carbs: "0",
          sugars: "0",
          protein: "26.3",
          salt: "0.1",
        },
        allergens: [],
      },
      {
        name: {
          ro: "Obrăjori de porc cu piure de cartofi",
          en: "Pork cheeks with mashed potatoes",
        },
        size: "400.00 g",
        price: "55.00",
        ingredients:
          "Obraz de porc - 194.17g, Cartofi - 155.34g, Lapte - 31.07ml, Unt, Sos Brun Spaniol (Conține Gluten, Lapte)",
        nutrition: {
          energy: "679.9 / 163.1",
          fat: "7.7",
          sat: "4",
          carbs: "8.3",
          sugars: "0.8",
          protein: "14.7",
          salt: "0.1",
        },
        allergens: ["Gluten", "Lapte"],
        mayContain: ["Ouă", "Soia", "Țelină", "Muștar"],
      },
    ],
  },
  {
    id: "rata",
    title: { ro: "Rață", en: "Duck" },
    items: [
      {
        name: {
          ro: "Pulpă de rață confiată cu varză roșie și dulceață de ardei iute",
          en: "Confit duck leg with red cabbage and hot pepper jam",
        },
        size: "400.00 g",
        price: "65.00",
        ingredients:
          "Pulpă rață - 163.67g, Varză - 130.93g, Sos de ardei iute rosu - 32.73ml, Vin roșu - 32.73ml, Ceapă - 32.73g, Zahăr, Oțet balsamic (Conține Sulfiți)",
        nutrition: {
          energy: "517.9 / 123.6",
          fat: "4.2",
          sat: "1.5",
          carbs: "5.7",
          sugars: "5",
          protein: "12",
          salt: "0.3",
        },
        allergens: ["Sulfiți"],
      },
    ],
  },
  {
    id: "salate",
    title: { ro: "Salate", en: "Salads" },
    items: [
      {
        name: { ro: "Salata bucătarului", en: "Chef's salad" },
        size: "400.00 g",
        price: "39.00",
        ingredients:
          "Piept de pui - 100g, Salata iceberg - 66.67g, Roșii cherry - 33.33g, Brânză Feta - 33.33g, Ardei capia copt - 33.33g, Ardei - 33.33g, Salată verde - 33.33g, Paine Alba [Conservant: Propionat de calciu (E 282), Acid sorbic (E 200), Agent de tratare a făinii: Acid ascorbic (E 300)] (Conține Gluten) - 26.67g, Vin alb, Porumb, Ulei de floarea soarelui",
        nutrition: {
          energy: "579 / 138.5",
          fat: "5.4",
          sat: "1.9",
          carbs: "8.6",
          sugars: "7.2",
          protein: "11.8",
          salt: "1",
        },
        allergens: ["Gluten", "Lapte"],
        mayContain: ["Soia", "Susan"],
      },
      {
        name: { ro: "Salată Caezar", en: "Caesar salad" },
        size: "400.00 g",
        price: "37.00",
        ingredients:
          "Piept de pui - 112.78g, Salata iceberg - 112.78g, Kaizer afumat [Conservant: Nitrit de sodiu (E 250), Stabilizator: Trifosfati (E 451), Antioxidant: Ascorbat de sodiu (E 301), Agent gelatinizant: Caragenan (E 407)] (Conține Lapte) - 60.15g, Roșii cherry - 45.11g, Crutoane pentru supe si salate (Conține Gluten) - 30.08g, Maioneză [Colorant: Caroteni (amestec de caroteni, b -caroteni) (E 160 a), Antioxidant: Sarea de Ca a EDTA (E 385)] (Conține Ouă, Muștar) - 22.56g, Parmezan (Conține Lapte), Usturoi, Ansoa (Conține Pește)",
        nutrition: {
          energy: "931.7 / 223.2",
          fat: "14.1",
          sat: "1.7",
          carbs: "9.3",
          sugars: "8.1",
          protein: "15",
          salt: "1.1",
        },
        allergens: ["Gluten", "Ouă", "Pește", "Lapte", "Muștar"],
        mayContain: ["Susan"],
      },
      {
        name: { ro: "Salată Capresse", en: "Caprese salad" },
        size: "300.00 g",
        price: "32.00",
        ingredients:
          "Mozzarella [Corector de aciditate: Acid citric (E 330)] (Conține Lapte) - 144.58g, Roșie - 144.58g, Ulei de floarea soarelui, Busuioc",
        nutrition: {
          energy: "986.9 / 238",
          fat: "17.9",
          sat: "9.4",
          carbs: "4.8",
          sugars: "2.6",
          protein: "13.2",
          salt: "0.9",
        },
        allergens: ["Lapte"],
      },
      {
        name: { ro: "Salată cu somon afumat", en: "Smoked salmon salad" },
        size: "400.00 g",
        price: "41.00",
        ingredients:
          "Salată verde - 100g, Roșii cherry - 80g, Ou - 50g, Somon afumat la rece [Corector de aciditate: Lactat de calciu (E 327)] - 50g, Porumb - 40g, Lămâie - 30g, Parmezan (Conține Lapte), Otet",
        nutrition: {
          energy: "344 / 82.3",
          fat: "4.3",
          sat: "1.6",
          carbs: "4.1",
          sugars: "2.1",
          protein: "7.1",
          salt: "0.6",
        },
        allergens: ["Ouă", "Pește", "Lapte"],
      },
      {
        name: { ro: "Salată de ceapă", en: "Onion salad" },
        size: "100.00 g",
        price: "7.00",
        ingredients: "Ceapa - 100g",
        nutrition: {
          energy: "154 / 36.6",
          fat: "0.4",
          sat: "0.1",
          carbs: "5.5",
          sugars: "3.6",
          protein: "1.5",
          salt: "0",
        },
        allergens: [],
      },
      {
        name: { ro: "Salată de murături asortată", en: "Mixed pickles salad" },
        size: "150.00 g",
        price: "16.00",
        ingredients: "Castraveti murati - 100g, Gogosari in otet - 50g",
        nutrition: {
          energy: "73.3 / 17.3",
          fat: "0.2",
          sat: "0",
          carbs: "2.4",
          sugars: "2.1",
          protein: "0.9",
          salt: "2.8",
        },
        allergens: [],
      },
      {
        name: { ro: "Salată de vară", en: "Summer salad" },
        size: "150.00 g",
        price: "15.00",
        ingredients: "Castraveti - 60g, Roșie - 60g, Salată verde, Ceapă",
        nutrition: {
          energy: "70.2 / 16.9",
          fat: "0.2",
          sat: "0",
          carbs: "2.8",
          sugars: "2.4",
          protein: "0.7",
          salt: "0",
        },
        allergens: [],
      },
      {
        name: { ro: "Salată de varză", en: "Cabbage salad" },
        size: "150.00 g",
        price: "12.00",
        ingredients: "Varză - 150g",
        nutrition: {
          energy: "115 / 27.3",
          fat: "0.2",
          sat: "0",
          carbs: "4.2",
          sugars: "4.1",
          protein: "1.1",
          salt: "0",
        },
        allergens: [],
      },
      {
        name: { ro: "Salată White House", en: "White House salad" },
        size: "400.00 g",
        price: "37.00",
        ingredients:
          "Salata iceberg - 134.76g, Piept de pui - 122.51g, Avocado - 61.26g, Kaizer afumat [Conservant: Nitrit de sodiu (E 250), Stabilizator: Trifosfati (E 451), Antioxidant: Ascorbat de sodiu (E 301), Agent gelatinizant: Caragenan (E 407)] (Conține Lapte) - 49g, Ceapă, Mix seminte (Conține Susan), Ulei de floarea soarelui, maioneza, Miere, Suc de lamaie",
        nutrition: {
          energy: "1012.8 / 254.5",
          fat: "19.3",
          sat: "2.9",
          carbs: "3.9",
          sugars: "2.1",
          protein: "16.5",
          salt: "0.7",
        },
        allergens: ["Ouă", "Lapte", "Muștar", "Susan"],
      },
    ],
  },
  {
    id: "sosuri",
    title: { ro: "Sosuri", en: "Sauces" },
    items: [
      {
        name: { ro: "Sos ardei copt", en: "Roasted pepper sauce" },
        size: "50.00 g",
        price: "9.00",
        ingredients:
          "Smantana UHT pentru gatit [Stabilizator: Caragenan (E 407)] - 32.79g, Ardei capia copt si decojit [Îndulcitor: Zaharina si sarurile de Na, K, Ca (E 954), Stabilizator: Clorura de calciu (E 509)] , Usturoi",
        nutrition: {
          energy: "1064.2 / 254.3",
          fat: "25.9",
          sat: "0.1",
          carbs: "3",
          sugars: "2.7",
          protein: "2.3",
          salt: "0.7",
        },
        allergens: ["Lapte"],
      },
      {
        name: { ro: "Sos de piper verde", en: "Green pepper sauce" },
        size: "50.00 g",
        price: "9.00",
        ingredients:
          "Smantana UHT pentru gatit [Stabilizator: Caragenan (E 407)] - 30.86g, Coniac / Coniac, Unt, Piper verde",
        nutrition: {
          energy: "2257.7 / 542.8",
          fat: "48",
          sat: "10.8",
          carbs: "2.8",
          sugars: "2.7",
          protein: "2.5",
          salt: "0.1",
        },
        allergens: ["Lapte"],
      },
      {
        name: { ro: "Sos de usturoi", en: "Garlic sauce" },
        size: "50.00 g",
        price: "6.00",
        ingredients: "Smântână - 49.02g, Usturoi",
        nutrition: {
          energy: "1206.2 / 292.5",
          fat: "30",
          sat: "20.2",
          carbs: "2.9",
          sugars: "2.7",
          protein: "2.7",
          salt: "0.1",
        },
        allergens: ["Lapte"],
      },
      {
        name: { ro: "Sos gorgonzola", en: "Gorgonzola sauce" },
        size: "50.00 g",
        price: "9.00",
        ingredients:
          "Smantana lichida [Stabilizator: Caragenan (E 407)] - 40g, Gorgonzola (Conține Lapte)",
        nutrition: {
          energy: "1393.9 / 333.8",
          fat: "33.4",
          sat: "22",
          carbs: "2.6",
          sugars: "2.4",
          protein: "5.6",
          salt: "0.4",
        },
        allergens: ["Lapte"],
      },
      {
        name: { ro: "Ketchup", en: "Ketchup" },
        size: "50.00 g",
        price: "6.00",
        ingredients:
          "Ketchup dulce [Stabilizator: Guma Guar (E 412), Guma de Xantan (E 415), Conservant: Benzoat de sodiu (E 211), Sorbat de potasiu (E 202), Corector de aciditate: Acid citric (E 330), Amidon modificat: Fosfat de Amidon fosfat (E 1413)] - 50g",
        nutrition: {
          energy: "372 / 88",
          fat: "0",
          sat: "0",
          carbs: "20.5",
          sugars: "15.9",
          protein: "0.9",
          salt: "2.9",
        },
        allergens: [],
      },
    ],
  },
  {
    id: "vita",
    title: { ro: "Vită", en: "Beef" },
    items: [
      {
        name: {
          ro: "Antricot de vită cu rucola, roșii cherry, parmezan și reducție de oțet balsamic",
          en: "Beef ribeye with arugula, cherry tomatoes, parmesan and balsamic reduction",
        },
        size: "350.00 g",
        price: "94.00",
        ingredients:
          "Antricot de vită - 280g, Roșii cherry - 28g, rucola, Oțet balsamic (Conține Sulfiți), Parmezan (Conține Lapte), Ulei de floarea soarelui",
        nutrition: {
          energy: "705.6 / 168.8",
          fat: "9.5",
          sat: "3.5",
          carbs: "1.1",
          sugars: "0.8",
          protein: "18.6",
          salt: "0.2",
        },
        allergens: ["Lapte", "Sulfiți"],
      },
      {
        name: { ro: "Burger", en: "Burger" },
        size: "500.00 g",
        price: "42.00",
        ingredients:
          "Cartofi - 146.63g, Carne de vită - 146.63g, Chifla burger brioche [Emulsifiant: Stearoil 2-lactilat de Na (E 481), Mono si digliceride acizilor grasi (E 471), Datem (E 472e), Conservant: Propionat de calciu (E 282), Colorant: Caroteni (amestec de caroteni, b -caroteni) (E 160 a), Luteina (E 161 b), Agent de tratare a făinii: Acid ascorbic (E 300)] (Conține Gluten, Soia, Lapte) - 59.38g, Branza Chedar [Colorant: Anatto, bixina, norbixina (E 160 b)] - 36.66g, Ketchup - 21.99g, Maioneză [Antioxidant: Sarea de Ca a EDTA (E 385)] (Conține Muștar) - 21.99g, Castraveti murati - 21.99g, Ceapă, Roșie, Ulei de floarea soarelui, Salată verde, Sos Sriracha [Agent de îngroșare: Guma de Xantan (E 415)]",
        nutrition: {
          energy: "958.3 / 229.8",
          fat: "11.8",
          sat: "3.3",
          carbs: "16.3",
          sugars: "10.2",
          protein: "13.9",
          salt: "0.8",
        },
        allergens: ["Gluten", "Soia", "Lapte", "Muștar"],
        mayContain: ["Ouă", "Susan"],
      },
      {
        name: {
          ro: "Mușchi de vită cu legume la grătar și sos de piper verde",
          en: "Beef tenderloin with grilled vegetables and green pepper sauce",
        },
        size: "450.00 g",
        price: "109.00",
        ingredients:
          "Muschi de vită - 197.02g, Smantana lichida 20% grasime [Stabilizator: Caragenan (E 407), Guma de Carruba (E 410)] - 39.40g, Roșii cherry - 31.52g, Ardei - 31.52g, Ceapă - 31.52g, Ciuperci champignons - 31.52g, Vinete - 31.52g, Dovlecel - 31.52g, Coniac / Coniac, Unt, Piper verde",
        nutrition: {
          energy: "705.1 / 169.3",
          fat: "11.3",
          sat: "5.5",
          carbs: "2.9",
          sugars: "2.2",
          protein: "11.5",
          salt: "0.1",
        },
        allergens: ["Lapte"],
      },
      {
        name: { ro: "Mușchi de vită la grătar", en: "Grilled beef tenderloin" },
        size: "220.00 g",
        price: "86.00",
        ingredients: "Muschi de vită - 211.85g, Ulei de floarea soarelui",
        nutrition: {
          energy: "1118.4 / 269",
          fat: "19.9",
          sat: "6.6",
          carbs: "0",
          sugars: "0",
          protein: "22.4",
          salt: "0.1",
        },
        allergens: [],
      },
    ],
  },
];

// Ingredient translations map - using exact matches only
const ingredientMap = {
  // Carne / Meat
  "Burta de vita*": "Beef tripe*",
  "Burta de vita": "Beef tripe",
  "Carne de vită": "Beef",
  "Carne de vițel": "Veal",
  "Piept de pui": "Chicken breast",
  "Aripi de pui": "Chicken wings",
  "Ceafă de porc": "Pork neck",
  "Cotlet de porc": "Pork chop",
  "Muschiulet de porc": "Pork tenderloin",
  "Coaste de porc": "Pork ribs",
  "Obraz de porc": "Pork cheeks",
  "Ciolan fara os": "Boneless pork knuckle",
  "Cârnați de porc": "Pork sausages",
  "Cotlet de berbecut": "Lamb chops",
  "Carne de miel": "Lamb",
  "Pulpă rață": "Duck leg",
  "Muschi de vită": "Beef tenderloin",
  "Antricot de vită": "Beef ribeye",
  "Sunca de porc": "Pork ham",
  "Sunca Praga": "Prague ham",
  "Muschi tiganesc": "Romanian smoked meat",
  "Salam Banatean": "Banat salami",
  "Kaizer afumat": "Smoked kaiser",
  "Bacon": "Bacon",
  
  // Pește / Fish & Seafood
  "Pastrav de mare": "Sea trout",
  "Somon afumat la rece": "Cold smoked salmon",
  "Somon": "Salmon",
  "Creveți": "Shrimp",
  "Calamar": "Squid",
  "Scoici": "Clams",
  "Midii": "Mussels",
  "Ansoa": "Anchovies",
  
  // Lactate / Dairy
  "Smantana lichida 20% grasime": "Liquid cream 20% fat",
  "Smantana lichida": "Liquid cream",
  "Smantana UHT pentru gatit": "UHT cooking cream",
  "Smântână": "Sour cream",
  "Lapte UHT 3.5%": "UHT milk 3.5%",
  "Lapte": "Milk",
  "Unt": "Butter",
  "Brânză de vaci": "Cottage cheese",
  "Branza de vaci 6% grasime": "Cottage cheese 6% fat",
  "Brânză Feta": "Feta cheese",
  "Branza de burduf": "Burduf cheese",
  "Cascaval DeSenvis": "DeSenvis cheese",
  "Cascaval": "Yellow cheese",
  "Parmezan": "Parmesan",
  "Gorgonzola": "Gorgonzola",
  "Mozzarella": "Mozzarella",
  "Brânză Emmental": "Emmental cheese",
  "Branza Chedar": "Cheddar cheese",
  "Crema de branza proaspata": "Fresh cream cheese",
  "Branza topita cu smantana triungiuri": "Processed cheese triangles",
  "Frisca neindulcita 32% grasime": "Unsweetened whipping cream 32% fat",
  "Friscă vegetala": "Vegetable whipped cream",
  "Iaurt": "Yogurt",
  "Inghetata de vanilie": "Vanilla ice cream",
  "Inghetata cu aroma de vanilie": "Vanilla flavored ice cream",
  
  // Legume / Vegetables
  "Cartofi": "Potatoes",
  "Morcovi cruzi": "Raw carrots",
  "Morcov": "Carrot",
  "Ceapă": "Onion",
  "Ceapa": "Onion",
  "Usturoi": "Garlic",
  "Ardei capia copt si decojit": "Roasted peeled capia pepper",
  "Ardei capia copt": "Roasted capia pepper",
  "Ardei": "Bell pepper",
  "Țelină": "Celery",
  "Varză": "Cabbage",
  "Roșii cherry": "Cherry tomatoes",
  "Roșie": "Tomato",
  "Castraveti murati": "Pickled cucumbers",
  "Castraveti": "Cucumbers",
  "Gogosari in otet": "Pickled peppers",
  "Ciuperci champignons": "Champignon mushrooms",
  "Salata iceberg": "Iceberg lettuce",
  "Salată verde": "Green lettuce",
  "Vinete": "Eggplant",
  "Dovlecel": "Zucchini",
  "Brocoli": "Broccoli",
  "Fasole": "Beans",
  "Mazăre": "Peas",
  "Porumb": "Corn",
  "Masline": "Olives",
  "Avocado": "Avocado",
  "rucola": "arugula",
  "Busuioc": "Basil",
  "Pătrunjel": "Parsley",
  "Leuștean": "Lovage",
  "Lămâie": "Lemon",
  
  // Paste și cereale / Pasta & Grains
  "Paste spaghetti": "Spaghetti pasta",
  "Paste integrale Penne Rigate": "Whole grain Penne Rigate",
  "Paste fainoase Penne rigate fara ou": "Eggless Penne Rigate pasta",
  "Paste": "Pasta",
  "Orez": "Rice",
  "Faina de malai": "Cornmeal",
  "Faina alba de grau 000": "White wheat flour 000",
  "Pesmet alb din paine": "White bread crumbs",
  "Pesmet": "Breadcrumbs",
  "Paine Alba": "White bread",
  "Bagheta alba": "White baguette",
  "Chifla burger brioche": "Brioche burger bun",
  "Crutoane pentru supe si salate": "Croutons",
  "Biscuiti populari": "Biscuits",
  
  // Uleiuri și grăsimi / Oils & Fats
  "Ulei de floarea soarelui": "Sunflower oil",
  "Ulei de măsline": "Olive oil",
  "Untură de porc": "Pork lard",
  
  // Sosuri și condimente / Sauces & Condiments
  "Sos de soia": "Soy sauce",
  "Sos de ardei iute rosu": "Red hot pepper sauce",
  "Sos de pui": "Chicken sauce",
  "Sos Brun Spaniol": "Spanish brown sauce",
  "Sos de rosii Datterini": "Datterini tomato sauce",
  "Sos Sriracha": "Sriracha sauce",
  "Ketchup dulce": "Sweet ketchup",
  "Ketchup": "Ketchup",
  "Maioneză": "Mayonnaise",
  "maioneza": "mayonnaise",
  "Pastă de tomate - ONCU": "Tomato paste - ONCU",
  "Pastă de ardei iute Piros Arany": "Piros Arany hot pepper paste",
  "Bulion -": "Tomato paste -",
  "Bulion": "Tomato paste",
  "Oțet balsamic": "Balsamic vinegar",
  "Oțet din vin alb": "White wine vinegar",
  "Otet": "Vinegar",
  "Gastromix": "Gastromix",
  "Condimente pentru pui": "Chicken seasoning",
  "Condimente": "Seasonings",
  "Piper negru": "Black pepper",
  "Piper verde": "Green peppercorns",
  "Sare": "Salt",
  
  // Băuturi / Beverages
  "Vin alb": "White wine",
  "Vin roșu": "Red wine",
  "Coniac / Coniac": "Cognac",
  
  // Dulciuri / Sweets
  "zahăr vanilat": "vanilla sugar",
  "Zahăr": "Sugar",
  "Gem de caise": "Apricot jam",
  "Gem de prune": "Plum jam",
  "Ciocolata cu lapte": "Milk chocolate",
  "Ciocolata neagra": "Dark chocolate",
  "Topping aroma ciocolata": "Chocolate topping",
  "Miere": "Honey",
  "gelatina": "gelatin",
  "Esență de vanilie": "Vanilla extract",
  "Esență de rom": "Rum extract",
  
  // Altele / Other
  "Mix seminte": "Seed mix",
  "Suc de lamaie": "Lemon juice",
  
  // Ou - must be handled separately with word boundaries
};

// Substances and technical terms translations
const technicalTerms = {
  // Stabilizatori / Stabilizers
  "Stabilizator": "Stabilizer",
  "Difosfati": "Diphosphates",
  "Trifosfati": "Triphosphates",
  "Caragenan": "Carrageenan",
  "Guma de Xantan": "Xanthan gum",
  "Guma Guar": "Guar gum",
  "Guma de Carruba": "Locust bean gum",
  "gumă guar": "guar gum",
  "Glucomananul": "Glucomannan",
  "Pectine: pectina, pectina amidata": "Pectins: pectin, amidated pectin",
  "Pectine": "Pectins",
  "Clorura de calciu": "Calcium chloride",
  "Alginat de sodiu": "Sodium alginate",
  "Fosfati de sodiu": "Sodium phosphates",
  "Polifosfati": "Polyphosphates",
  "Hidroxipropil celuloza": "Hydroxypropyl cellulose",
  "Sorbitol": "Sorbitol",
  
  // Conservanți / Preservatives
  "Conservant": "Preservative",
  "Nitrit de sodiu": "Sodium nitrite",
  "Sorbat de potasiu": "Potassium sorbate",
  "Acid sorbic": "Sorbic acid",
  "Propionat de calciu": "Calcium propionate",
  "Benzoat de sodiu": "Sodium benzoate",
  "Metabisulfit de sodiu": "Sodium metabisulfite",
  "Nisin": "Nisin",
  "Acetati de sodiu (acetat de sodiu, diacetat de sodiu)": "Sodium acetates (sodium acetate, sodium diacetate)",
  "Acetati de sodiu": "Sodium acetates",
  
  // Antioxidanți / Antioxidants
  "Antioxidant": "Antioxidant",
  "Lactat de sodiu": "Sodium lactate",
  "Eritorbat de sodiu": "Sodium erythorbate",
  "Ascorbat de sodiu": "Sodium ascorbate",
  "Acid ascorbic": "Ascorbic acid",
  "Acid citric": "Citric acid",
  "Sarea de Ca a EDTA": "Calcium disodium EDTA",
  "Lactat de calciu": "Calcium lactate",
  
  // Emulsifianți / Emulsifiers
  "Emulsifiant": "Emulsifier",
  "Lecitine": "Lecithins",
  "Mono si digliceride acizilor grasi": "Mono and diglycerides of fatty acids",
  "Esterii acidului acetic cu mono- si digliceridele": "Acetic acid esters of mono and diglycerides",
  "esterii lactici ai mono- şi digliceridelor cu acizi graşi": "Lactic acid esters of mono and diglycerides",
  "Stearoil 2-lactilat de Na": "Sodium stearoyl-2-lactylate",
  "Datem": "DATEM",
  
  // Coloranți / Colorings
  "Colorant": "Coloring",
  "Caroteni (amestec de caroteni, b -caroteni)": "Carotenes (mixed carotenes, beta-carotene)",
  "Caroteni": "Carotenes",
  "Luteina": "Lutein",
  "Anatto, bixina, norbixina": "Annatto, bixin, norbixin",
  
  // Agenți / Agents
  "Agent de tratare a făinii": "Flour treatment agent",
  "Agent de îngroșare": "Thickening agent",
  "Agent de afânare": "Raising agent",
  "Agent gelatinizant": "Gelling agent",
  "Cisteina": "Cysteine",
  "Bicarbonat de sodiu": "Sodium bicarbonate",
  "Carbonati de amoniu: carbonat de amoniu, carbonat acid e amoniu": "Ammonium carbonates",
  "Carbonati de amoniu": "Ammonium carbonates",
  
  // Corectori / Regulators  
  "Corector de aciditate": "Acidity regulator",
  "Citrati de sodiu": "Sodium citrates",
  
  // Amidon / Starch
  "Amidon modificat": "Modified starch",
  "Adipat de diAmidon acetilat": "Acetylated distarch adipate",
  "Fosfat de Amidon fosfat": "Starch phosphate",
  
  // Îndulcitori / Sweeteners
  "Îndulcitor": "Sweetener",
  "Zaharina si sarurile de Na, K, Ca": "Saccharin and its Na, K, Ca salts",
  
  // Potențiatori / Enhancers
  "Potențiator de aromă": "Flavor enhancer",
  "Monoglutamat de sodiu": "Monosodium glutamate",
  
  // Alte expresii / Other phrases
  "Conține": "Contains",
  "*provenit din produse congelate": "*from frozen products",
};

// Function to translate ingredients
const translateIngredients = (ingredientsStr, lang) => {
  if (lang === "ro") return ingredientsStr;
  
  let translated = ingredientsStr;
  
  // First, translate complete ingredient phrases (longest first)
  const sortedIngredients = Object.keys(ingredientMap).sort((a, b) => b.length - a.length);
  
  for (const ro of sortedIngredients) {
    const en = ingredientMap[ro];
    // Escape special regex characters and create pattern
    const escaped = ro.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'g');
    translated = translated.replace(regex, en);
  }
  
  // Handle "Ou" separately with word boundary (to avoid replacing inside words)
  translated = translated.replace(/\bOu\b/g, "Egg");
  
  // Then translate technical terms (longest first)
  const sortedTerms = Object.keys(technicalTerms).sort((a, b) => b.length - a.length);
  
  for (const ro of sortedTerms) {
    const en = technicalTerms[ro];
    const escaped = ro.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'g');
    translated = translated.replace(regex, en);
  }
  
  return translated;
};

const allergenMap = {
  Ouă: { ro: "Ouă", en: "Eggs" },
  Lapte: { ro: "Lapte", en: "Milk" },
  "Țelină": { ro: "Țelină", en: "Celery" },
  "Muștar": { ro: "Muștar", en: "Mustard" },
  Gluten: { ro: "Gluten", en: "Gluten" },
  Soia: { ro: "Soia", en: "Soy" },
  "Sulfiți": { ro: "Sulfiți", en: "Sulfites" },
  Susan: { ro: "Susan", en: "Sesame" },
  "Pește": { ro: "Pește", en: "Fish" },
  Crustacee: { ro: "Crustacee", en: "Crustaceans" },
  "Moluște": { ro: "Moluște", en: "Molluscs" },
  Arahide: { ro: "Arahide", en: "Peanuts" },
  "Fructe cu coajă lemnoasă": { ro: "Fructe cu coajă lemnoasă", en: "Tree nuts" },
};

const i18n = {
  ro: {
    pageTitle: "Meniu | White House Făgăraș",
    eyebrow: "Pensiunea White House",
    heroTitle: "Meniu à la carte",
    heroSubtitle: "Un meniu complet, clar și rapid de navigat.",
    pillFresh: "Ingrediente proaspete",
    pillRon: "Prețuri în RON",
    pillMobile: "Optimizat pentru mobil",
    searchLabel: "Caută în meniu",
    searchPlaceholder: "Caută un preparat sau ingredient...",
    searchHint: "Ex: somon, cartofi, gorgonzola",
    resultsCount: (count) => `Afișate ${count} preparate`,
    itemsCount: (count) => `${count} preparate`,
    ingredientsLabel: "Ingrediente",
    nutritionLabel: "Informații nutriționale / 100 g",
    allergensLabel: "Alergeni",
    mayContainLabel: "Poate conține urme de",
    noteLabel: "Notă",
    noAllergens: "Fără alergeni declarați",
    footerNote: "Prețurile sunt exprimate în RON. Valorile nutriționale sunt raportate la 100 g.",
    noResults: "Nu am găsit preparate care să corespundă căutării.",
    nutritionLabels: {
      energy: "Valoare energetică (kJ/kcal)",
      fat: "Grăsimi (g)",
      sat: "Acizi grași saturați (g)",
      carbs: "Glucide (g)",
      sugars: "Zaharuri (g)",
      protein: "Proteine (g)",
      salt: "Sare (g)",
    },
  },
  en: {
    pageTitle: "Menu | White House Făgăraș",
    eyebrow: "White House Guesthouse",
    heroTitle: "À la carte menu",
    heroSubtitle: "A complete menu, clear and fast to navigate.",
    pillFresh: "Fresh ingredients",
    pillRon: "Prices in RON",
    pillMobile: "Mobile-first",
    searchLabel: "Search the menu",
    searchPlaceholder: "Search for a dish or ingredient...",
    searchHint: "Ex: salmon, potatoes, gorgonzola",
    resultsCount: (count) => `${count} items shown`,
    itemsCount: (count) => `${count} items`,
    ingredientsLabel: "Ingredients",
    nutritionLabel: "Nutrition / 100 g",
    allergensLabel: "Allergens",
    mayContainLabel: "May contain traces of",
    noteLabel: "Note",
    noAllergens: "No declared allergens",
    footerNote: "Prices are in RON. Nutrition values are per 100 g.",
    noResults: "No dishes match your search.",
    nutritionLabels: {
      energy: "Energy (kJ/kcal)",
      fat: "Fat (g)",
      sat: "Saturates (g)",
      carbs: "Carbs (g)",
      sugars: "Sugars (g)",
      protein: "Protein (g)",
      salt: "Salt (g)",
    },
  },
};

const state = {
  lang: localStorage.getItem("whitehouse-lang") || "ro",
  query: "",
};

const searchInput = document.getElementById("searchInput");
const resultsCount = document.getElementById("resultsCount");
const menuContainer = document.getElementById("menu");
const categoryNav = document.getElementById("categoryNav");
const langToggle = document.getElementById("langToggle");

let observer;

const normalizeText = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const renderAllergens = (list, className) =>
  list
    .map((item) => {
      const label = allergenMap[item] ? allergenMap[item][state.lang] : item;
      return `<span class="${className}">${label}</span>`;
    })
    .join("");

const renderNutrition = (nutrition) => {
  const labels = i18n[state.lang].nutritionLabels;
  return `
    <div class="nutrition-card"><span>${labels.energy}</span><strong>${nutrition.energy}</strong></div>
    <div class="nutrition-card"><span>${labels.fat}</span><strong>${nutrition.fat}</strong></div>
    <div class="nutrition-card"><span>${labels.sat}</span><strong>${nutrition.sat}</strong></div>
    <div class="nutrition-card"><span>${labels.carbs}</span><strong>${nutrition.carbs}</strong></div>
    <div class="nutrition-card"><span>${labels.sugars}</span><strong>${nutrition.sugars}</strong></div>
    <div class="nutrition-card"><span>${labels.protein}</span><strong>${nutrition.protein}</strong></div>
    <div class="nutrition-card"><span>${labels.salt}</span><strong>${nutrition.salt}</strong></div>
  `;
};

const renderItem = (item, index) => {
  const t = i18n[state.lang];
  const name = item.name[state.lang] || item.name.ro;
  const details = document.createElement("details");
  details.className = "menu-item reveal";
  details.style.transitionDelay = `${Math.min(index * 40, 240)}ms`;

  const allergens = item.allergens && item.allergens.length
    ? `<div class="chips">${renderAllergens(item.allergens, "chip")}</div>`
    : `<div class="chips"><span class="chip chip--none">${t.noAllergens}</span></div>`;

  const mayContain = item.mayContain && item.mayContain.length
    ? `
      <div class="item-row">
        <span class="item-label">${t.mayContainLabel}</span>
        <div class="chips">${renderAllergens(item.mayContain, "chip chip--trace")}</div>
      </div>
    `
    : "";

  const notes = item.notes && item.notes.length
    ? `
      <div class="item-row">
        <span class="item-label">${t.noteLabel}</span>
        <div class="item-note">${item.notes.join(" ")}</div>
      </div>
    `
    : "";

  details.innerHTML = `
    <summary>
      <div class="item-summary">
        <div>
          <h3>${name}</h3>
          <div class="item-meta">${item.size}</div>
        </div>
        <div class="item-price">${item.price} RON</div>
      </div>
    </summary>
    <div class="item-body">
      <div class="item-row">
        <span class="item-label">${t.ingredientsLabel}</span>
        <div class="item-text">${translateIngredients(item.ingredients, state.lang)}</div>
      </div>
      <div class="item-row">
        <span class="item-label">${t.nutritionLabel}</span>
        <div class="nutrition-grid">
          ${renderNutrition(item.nutrition)}
        </div>
      </div>
      <div class="item-row">
        <span class="item-label">${t.allergensLabel}</span>
        ${allergens}
      </div>
      ${mayContain}
      ${notes}
    </div>
  `;

  return details;
};
const renderCategoryNav = () => {
  categoryNav.innerHTML = "";
  menuData.forEach((category) => {
    const link = document.createElement("a");
    link.className = "category-chip";
    link.href = `#${category.id}`;
    link.textContent = category.title[state.lang];
    categoryNav.appendChild(link);
  });
};

const renderMenu = () => {
  const t = i18n[state.lang];
  menuContainer.innerHTML = "";
  const query = normalizeText(state.query.trim());
  let total = 0;
  let hasResults = false;

  menuData.forEach((category) => {
    const filteredItems = category.items.filter((item) => {
      if (!query) {
        return true;
      }
      const haystack = `${item.name.ro} ${item.name.en} ${item.ingredients}`;
      return normalizeText(haystack).includes(query);
    });

    if (!filteredItems.length) {
      return;
    }

    hasResults = true;
    total += filteredItems.length;

    const section = document.createElement("section");
    section.className = "menu-section reveal";
    section.id = category.id;

    const head = document.createElement("div");
    head.className = "section-head";
    head.innerHTML = `
      <h2 class="section-title">${category.title[state.lang]}</h2>
      <span class="section-count">${t.itemsCount(filteredItems.length)}</span>
    `;

    const grid = document.createElement("div");
    grid.className = "menu-grid";

    filteredItems.forEach((item, index) => {
      grid.appendChild(renderItem(item, index));
    });

    section.appendChild(head);
    section.appendChild(grid);
    menuContainer.appendChild(section);
  });

  resultsCount.textContent = t.resultsCount(total);

  if (!hasResults) {
    menuContainer.innerHTML = `<div class="no-results">${t.noResults}</div>`;
  }

  setupObserver();
};

const updateStaticText = () => {
  const t = i18n[state.lang];
  document.documentElement.lang = state.lang;
  document.title = t.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key]) {
      el.textContent = t[key];
    }
  });

  searchInput.placeholder = t.searchPlaceholder;
  langToggle.setAttribute(
    "aria-label",
    state.lang === "ro" ? "Schimbă limba" : "Switch language"
  );
  langToggle.textContent = state.lang === "ro" ? "RO / EN" : "EN / RO";
};

const setupObserver = () => {
  if (observer) {
    observer.disconnect();
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
};

langToggle.addEventListener("click", () => {
  state.lang = state.lang === "ro" ? "en" : "ro";
  localStorage.setItem("whitehouse-lang", state.lang);
  updateStaticText();
  renderCategoryNav();
  renderMenu();
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderMenu();
});

// Back to top button functionality
const backToTopBtn = document.getElementById("backToTop");

const toggleBackToTop = () => {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add("is-visible");
  } else {
    backToTopBtn.classList.remove("is-visible");
  }
};

window.addEventListener("scroll", toggleBackToTop, { passive: true });

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

updateStaticText();
renderCategoryNav();
renderMenu();
