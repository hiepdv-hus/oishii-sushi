
const SIGNATURE = [
  {
    id: 1,
    name: "OISHII YUME",
    img1: "images/yume1.jpg",
    img2: "images/OishiiYume.jpg",
    price: "11.9",
    description: `
            Intérieur: Crevette tempura, avocat <br>
            Extérieur: Mangue, masago, ciboulette <br>
            Sauce: Oishii spéciale
        `,
  },
  {
    id: 2,
    name: "OISHII KUMO",
    img1: "images/kumo1.jpg",
    img2: "images/oishiikumo.jpg",
    price: "12.9",
    description: `
            Intérieur: Saumon, fromage, avocat <br>
            Extérieur: Kingfish Australie, masago, fromage, citron vert <br>
            Sauce: Yuzu citron
        `,
  },
  {
    id: 3,
    name: "OISHII AVOCADO",
    img1: "images/avocado1.jpg",
    img2: "images/oishiiavocado.jpg",
    price: "11.9",
    description: `
            Intérieur: Avocat, crevette tempura <br>
            Extérieur: Avocat, masago, alfafa blache <br>
            Sauce: spicy mayo 
        `,
  },
  {
    id: 4,
    name: "OISHII UMI",
    img1: "images/umi1.jpg",
    img2: "images/oishiiumi.jpg",
    price: "12.9",
    description: `
            Intérieur: Surimi, mangue, avocat, comcombre <br>
            Extérieur: Alfafa blanche, chips, huile de sésame, masago, poivron <br>
            Sauce: Yakitori
        `,
  },
  {
    id: 5,
    name: "OISHII KICHI",
    img1: "images/kichi1.jpg",
    img2: "images/oishiikichi.jpg",
    price: "12.9",
    description: `
            Intérieur: Thon spicy, avocat, poivron rouge <br>
            Extérieur: Piment rouge, ciboulette, thon, oignon frit <br>
            Sauce: Oishii spicy
        `,
  },
];

const PLATEAU = [
  {
    id: 1,
    name: "SAKURA YUME (38 pieces) <br> (avec une soupe et salade)",
    img1: "",
    img2: "images/sakurayume.jpg",
    price: "43.9",
    description: `
            -	8 Oishii YUME <br>
            -	8 California thon cuit avocat <br>
            -	6 Maki saumon <br>
            -	8 Spring chips cheese avocat  <br>
            -	2 sushi saumon <br>
            -	2 sushi thon <br>
            -	2 sushi saumon snacké <br>
            -	2 sushi kingfish autralie
        `,
  },
  {
    id: 2,
    name: "TAKARA UMI (42 pieces) <br> (avec une soupe et salade)",
    img1: "",
    img2: "images/takaraumi.jpg",
    price: "53.9",
    description: `
            -	8 Oishii UMI <br>
            -	8 Oishii AVOCADO <br>
            -	8 California thon cuit avocat <br>
            -	8 California poulet <br>
            -	3 sashimi saumon <br>
            -	3 sashimi thon <br>
            -	2 sushi saumon <br>
            -	1 sushi thon <br>
            -	1 sushi kingfish autralie
        `,
  },
  {
    id: 3,
    name: "AKIRA (54 pieces) <br> (avec une soupe et salade)",
    img1: "",
    img2: "images/akira.jpg",
    price: "59.9",
    description: `
            -	8 Oishii AVOCADO <br>
            -	8 Oishii KICHI <br>
            -	8 California saumon avocat <br>
            -	8 Spring thon cuit avocat<br>
            -	8 Salmon roll cheese<br>
            -	6 maki avocat cheese<br>
            -	4 sushi saumon<br>
            -	2 sushi thon<br>
            -	2 sushi kingfish australie<br>

        `,
  },
  {
    id: 4,
    name: "OKAMI (70 pieces) <br> (avec une soupe et salade)",
    img1: "",
    img2: "images/okami.jpg",
    price: "83.9",
    description: `
            -	8 Oishii UMI<br>
            -	8 Oishii AVOCADO<br>
            -	8 Oishii YUME<br>
            -	8 Oishii KICHI<br>
            -	8 California poulet <br>
            -	8 spring saumon avocat<br>
            -	8 Salmon roll cheese<br>
            -	6 maki avocat<br>
            -	2 sushi saumon<br>
            -	2 sushi thon<br>
            -	2 sushi kingfish autralie<br>
            -	2 sushi saumon snacké
                    
        `,
  },
];


const MENU = [
  {
    id: 1,
    name: "Menu 1 (avec une soupe ou salade)",
    img1: "images/menu11.png",
    img2: "images/menu12.png",
    price: "13.9",
    description: `
            - 6 sushi saumon <br>
        `,
  },
  {
    id: 2,
    name: "Menu 2 (avec une soupe ou salade)",
    img1: "",
    img2: "images/menu2.jpg",
    price: "14.9",
    description: `
            - 8 thon cuit avocat <br>
            - 6 maki saumon <br>
            - 2 sushi saumon <br>
        `,
  },
  {
    id: 3,
    name: "Menu 3 (avec une soupe ou salade)",
    img1: "",
    img2: "images/menu3.jpg",
    price: "16.9",
    description: `
            - 8 spring saumon avocat <br>
            - 6 salmon roll cheese <br>
            - 2 california thon cuit avocat <br>
            - 2 sushi saumon <br>
        `,
  },
  {
    id: 4,
    name: "Menu 4 (avec une soupe ou salade)",
    img1: "images/menu4.png",
    img2: "",
    price: "18.9",
    description: `
            - 8 california saumon avocat <br>
            - 8 california thoncuit avocat <br>
            - 4 maki saumon <br>
            - 2 sushi saumon <br>
        `,
  },
  {
    id: 5,
    name: "Menu 5 (avec une soupe ou salade)",
    img1: "images/menu5.png",
    img2: "",
    price: "18.9",
    description: `
            - California saumon avocat <br>
            - 3 nems poulet <br>
            - 3 gyoza poulet <br>
            - 2 brochette boeuf au fromage <br>
        `,
  },
  {
    id: 6,
    name: "Menu 6 (avec une soupe ou salade)",
    img1: "images/menu6.jpg",
    img2: "",
    price: "19.5",
    description: `
            - 4 oishii avocada <br>
            - 4 oishii umi <br>
            - 6 maki avocat cheese <br>
            - 2 sushi saumon <br>
        `,
  },
  {
    id: 7,
    name: "Menu 7 (avec une soupe ou salade)",
    img1: "images/menu7.jpg",
    img2: "",
    price: "19.9",
    description: `
            - 4 oishii avocada <br>
            - 6 maki thon <br>
            - 6 maki saumon <br>
            - 6 maki avocat cheese <br>
        `,
  },
  {
    id: 8,
    name: "Menu 8 (avec une soupe ou salade)",
    img1: "images/menu8.jpg",
    img2: "",
    price: "22.9",
    description: `
            - 8 california saumon avocat <br>
            - 8 salmon roll cheese <br>
            - 2 sushi saumon <br>
            - 1 sushi thon <br>
            - 1 sushi kingfish australie <br>
        `,
  },
  {
    id: 9,
    name: "Menu 9 (avec une soupe ou salade)",
    img1: "images/menu9.jpg",
    img2: "",
    price: "24.9",
    description: `
            - 8 california thoncuit avocat <br>
            - 2 sushi saumon <br>
            - 1 sushi thon <br>
            - 1 sushi kingfish australie <br>
            - 3 sashimi saumon <br>
            - 3 sashimi thon <br>
        `,
  },
  {
    id: 10,
    name: "Menu veggie 1 (avec une soupe ou salade)",
    img1: "images/veggie1.jpg",
    img2: "",
    price: "12.9",
    description: `
            - 8 spring chips cheese avocat <br>
            - 6 maki comcombre <br>
            - 2 sushi avocat <br>
        `,
  },
  {
    id: 11,
    name: "Menu veggie 2 (avec une soupe ou salade)",
    img1: "images/veggie2.jpg",
    img2: "",
    price: "16.9",
    description: `
            - 8 california veggie <br>
            - 6 maki avocat cheese <br>
            - 8 riz fromage sésame <br>
        `,
  },
];

const MIDI = [
  {
    id: 1,
    name: "Midi printemps",
    img1: "images/midiprintemps.jpg",
    img2: "",
    price: "11.9",
    description: `
            - 8 spring saumon avocat <br>
            - 4 maki saumon <br>
            - 2 sushi saumon <br>
        `,
  },
  {
    id: 2,
    name: "Midi été",
    img1: "images/midiété.jpg",
    img2: "",
    price: "13.9",
    description: `
            - 6 maki saumon <br>
            - 4 sushi saumon <br>
        `,
  },
  {
    id: 3,
    name: "Midi automne",
    img1: "images/midiautomne.jpg",
    img2: "",
    price: "10.5",
    description: `
            - 8 california saumon avocat <br>
            - 6 maki saumon <br>
        `,
  },
  {
    id: 4,
    name: "Midi hiver",
    img1: "images/midihiver.jpg",
    img2: "",
    price: "13.9",
    description: `
            - 8 california saumon avocat <br>
            - 3 nems poulet <br>
            - 3 gyoza poulet <br>
        `,
  },
];

const SUSHI = [
  {
    id: 1,
    name: "SUSHI SAUMON",
    img1: "images/sushisaumon.png",
    img2: "",
    price: "5.0",
    description: `
          `,
  },
  {
    id: 2,
    name: "SUSHI THON",
    img1: "images/thonsushi.png",
    img2: "",
    price: "5.2",
    description: `
          `,
  },
  {
    id: 3,
    name: "SUSHI KINGFISH AUSTRALIE",
    img1: "images/sushikingfishaustralie.png",
    img2: "",
    price: "6.0",
    description: `
          `,
  },
  {
    id: 4,
    name: "SUSHI SAUMON SNACKÉ",
    img1: "images/sushisaumonsnacke.png",
    img2: "",
    price: "5.5",
    description: `
          `,
  },
  {
    id: 5,
    name: "SUSHI THON SNACKÉ",
    img1: "",
    img2: "",
    price: "5.5",
    description: `
          `,
  },
  {
    id: 6,
    name: "SUSHI AVOCAT",
    img1: "",
    img2: "",
    price: "4.0",
    description: `
          `,
  },
];

const SASHIMI = [
  {
    id: 1,
    name: "Sashimi saumon 6 pièces",
    img1: "images/sashimisaumon.png",
    img2: "",
    price: "10.9",
    description: `
          `,
  },
  {
    id: 2,
    name: "Sashimi saumon 12 pièces",
    img1: "images/sashimisaumon.png",
    img2: "",
    price: "18.9",
    description: `
          `,
  },
  {
    id: 3,
    name: "Sashimi thon 6 pièces",
    img1: "images/sashimithon.png",
    img2: "",
    price: "11.9",
    description: `
          `,
  },
  {
    id: 4,
    name: "Sashimi thon 12 pièces",
    img1: "images/sashimithon.png",
    img2: "",
    price: "20.9",
    description: `
          `,
  },
  {
    id: 5,
    name: "sashimi kingfish australie 6 pièces",
    img1: "images/sashimi kingfish australie.png",
    img2: "",
    price: "13.9",
    description: `
          `,
  },
  {
    id: 6,
    name: "sashimi kingfish australie 12 pièces",
    img1: "images/sashimi kingfish australie.png",
    img2: "",
    price: "23.9",
    description: `
          `,
  },
  {
    id: 7,
    name: "sashimi saumon snacké 12 pièces",
    img1: "images/sashimisaumonsnacké.png",
    img2: "",
    price: "18.9",
    description: `
          `,
  },
  {
    id: 8,
    name: "sashimi mix saumon - thon 6 pièces",
    img1: "",
    img2: "",
    price: "11.9",
    description: `
          `,
  },
  {
    id: 9,
    name: "sashimi mix saumon - thon 12 pièces",
    img1: "",
    img2: "",
    price: "19.9",
    description: `
          `,
  },
  {
    id: 10,
    name: "sashimi mix saumon – kingfish australie 6 pièces",
    img1: "",
    img2: "",
    price: "12.9",
    description: `
          `,
  },
  {
    id: 11,
    name: "sashimi mix saumon – kingfish australie 12 pièces",
    img1: "",
    img2: "",
    price: "21.9",
    description: `
          `,
  },
  {
    id: 12,
    name: "sashimi mix saumon – thon – kingfish australie 12 pièces ",
    img1: "",
    img2: "",
    price: "21.9",
    description: `
          `,
  },
];

const CHIRASHI = [
  {
    id: 1,
    name: "chirashi saumon - thon - kingfish australie",
    img1: "images/chirashi.png",
    img2: "",
    price: "20.9",
    description: `
          `,
  },
  {
    id: 2,
    name: "chirashi saumon",
    img1: "",
    img2: "",
    price: "15.9",
    description: `
          `,
  },
  {
    id: 3,
    name: "chirashi saumon avocat",
    img1: "",
    img2: "",
    price: "16.9",
    description: `
          `,
  },
  {
    id: 4,
    name: "chirashi kingfish australie",
    img1: "",
    img2: "",
    price: "19.9",
    description: `
          `,
  },
  {
    id: 5,
    name: "chirashi thon avocat",
    img1: "",
    img2: "",
    price: "18.9",
    description: `
          `,
  },
  {
    id: 6,
    name: "chirashi saumon - thon",
    img1: "",
    img2: "",
    price: "17.9",
    description: `
          `,
  },
];

const POKE = [
  {
    id: 1,
    name: "Poké saumon",
    img1: "images/poke.png",
    img2: "",
    price: "15.9",
    description: `
              - Saumon <br>
              - Riz vignaigré <br> 
              - Avocat <br>
              - Mangue <br>
              - Edamame <br>
              - Tomato <br>
              - Sesame <br>
              - Sauce fruit de la passion <br>
          `,
  },
  {
    id: 2,
    name: "Poké thon",
    img1: "",
    img2: "",
    price: "16.9",
    description: `
              - Thon <br>
              - Riz vignaigré <br> 
              - Avocat <br>
              - Mangue <br>
              - Edamame <br>
              - Tomato <br>
              - Sesame <br>
              - Sauce fruit de la passion <br>
          `,
  },
  {
    id: 3,
    name: "Poké saumon - thon",
    img1: "",
    img2: "",
    price: "16.9",
    description: `
              - Saumon <br>
              - Thon <br>
              - Riz vignaigré <br> 
              - Avocat <br>
              - Mangue <br>
              - Edamame <br>
              - Tomato <br>
              - Sesame <br>
              - Sauce fruit de la passion <br>
          `,
  },
  {
    id: 4,
    name: "Poké poulet",
    img1: "",
    img2: "",
    price: "15.9",
    description: `
              - Poulet <br>
              - Riz vignaigré <br> 
              - Avocat <br>
              - Mangue <br>
              - Edamame <br>
              - Tomato <br>
              - Sesame <br>
              - Sauce spicy mayo <br>
          `,
  },
  {
    id: 5,
    name: "Poké crevette tempura",
    img1: "",
    img2: "",
    price: "15.9",
    description: `
              - Crevette tempura <br> 
              - Riz vignaigré <br> 
              - Avocat <br> 
              - Mangue <br> 
              - Edamame <br> 
              - Tomato <br> 
              - Sesame <br> 
              - Sauce spicy mayo <br>
          `,
  },
  {
    id: 6,
    name: "Tartare saumon",
    img1: "images/tartare.png",
    img2: "",
    price: "15.9",
    description: `
              - Saumon <br> 
              - Riz vignaigré <br> 
              - Avocat <br> 
              - Masago <br> 
              - Huile de sésame <br> 
              - Sauce yakitori <br>
          `,
  },
  {
    id: 7,
    name: "Tartare thon",
    img1: "",
    img2: "",
    price: "16.9",
    description: `
              - Thon <br> 
              - Riz vignaigré <br> 
              - Avocat <br> 
              - Masago <br> 
              - Huile de sésame <br> 
              - Sauce yakitori <br>
          `,
  },
  {
    id: 8,
    name: "Tartare kingfish australie",
    img1: "",
    img2: "",
    price: "17.9",
    description: `
              - Kingfish australie <br> 
              - Riz vignaigré <br> 
              - Avocat <br> 
              - Masago <br> 
              - Huile de sésame <br> 
              - Sauce yakitori <br>
          `,
  },
  {
    id: 9,
    name: "Tartare saumon - thon ",
    img1: "",
    img2: "",
    price: "16.9",
    description: `
              - Saumon <br> 
              - Thon <br> 
              - Riz vignaigré <br> 
              - Avocat <br> 
              - Masago <br> 
              - Huile de sésame <br>
              - Sauce yakitori <br>
          `,
  },
];

const UDON = [
  {
    id: 1,
    name: "Udon (Avec une soupe)",
    img1: "images/udon.png",
    img2: "",
    price: "16.9",
    description: `
            - saumon <br>
            - nouilles udon <br>
            - comcombre <br>
            - salade de chou <br> 
            - poivron <br>
            - oignon frit <br>
          `,
  },
  {
    id: 2,
    name: "Udon thon (avec une soupe)",
    img1: "images/udon.png",
    img2: "",
    price: "17.9",
    description: `
            - thon <br> 
            - nouilles udon <br>
            - comcombre <br>
            - salade de chou <br> 
            - poivron <br>
            - oignon frit <br>
          `,
  },
  {
    id: 3,
    name: "Udon crevette (avec une soupe)",
    img1: "images/udon.png",
    img2: "",
    price: "17.9",
    description: `
            - crevette <br>
            - nouilles udon <br> 
            - comcombre <br>
            - salade de chou <br> 
            - poivron <br>
            - oignon frit <br>
          `,
  },
  {
    id: 4,
    name: "Udon poulet (avec une soupe) ",
    img1: "images/udon.png",
    img2: "",
    price: "16.9",
    description: `
            - poulet <br>
            - nouilles udon <br> 
            - comcombre <br>
            - salade de chou <br> 
            - poivron <br>
            - oignon frit <br>
          `,
  },
  {
    id: 5,
    name: "Udon véggie (avec une soupe) ",
    img1: "",
    img2: "",
    price: "15.9",
    description: `
            - nouilles udon <br>
            - comcombre <br>
            - salade de chou <br> 
            - poivron <br>
            - oignon frit <br>
          `,
  },
  {
    id: 6,
    name: "Donburi saumon (avec une soupe)",
    img1: "images/donburi.png",
    img2: "",
    price: "16.9",
    description: `
            - saumon <br>
            - riz vignaigré <br>
            - sésame <br>
            - poivron <br>
            - comcombre <br>
            - salade de chou <br> 
            - chips <br>
          `,
  },
  {
    id: 7,
    name: "Donburi thon (avec une soupe)",
    img1: "",
    img2: "",
    price: "17.9",
    description: `
            - Thon <br>
            - riz vignaigré <br> 
            - sésame <br> 
            - poivron <br> 
            - comcombre <br> 
            - salade de chou <br> 
            - chips <br>
          `,
  },
  {
    id: 8,
    name: "Donburi crevette (avec une soupe)",
    img1: "",
    img2: "",
    price: "17.9",
    description: `
            - Crevette <br>
            - riz vignaigré <br> 
            - sésame <br> 
            - poivron <br> 
            - comcombre <br> 
            - salade de chou <br> 
            - chips <br>
          `,
  },
  {
    id: 9,
    name: "Donburi poulet (avec une soupe)",
    img1: "",
    img2: "",
    price: "16.9",
    description: `
            - Poulet <br>
            - riz vignaigré <br> 
            - sésame <br> 
            - poivron <br> 
            - comcombre <br> 
            - salade de chou <br> 
            - chips <br>
          `,
  },
  {
    id: 10,
    name: "Donburi véggie (avec une soupe)",
    img1: "",
    img2: "",
    price: "15.9",
    description: `
            - riz vignaigré <br> 
            - sésame <br> 
            - poivron <br> 
            - comcombre <br> 
            - salade de chou <br> 
            - chips <br>
          `,
  },
];

const CHAUDS = [
  {
    id: 1,
    name: "Bò bún boeuf",
    img1: "images/bòbún.png",
    img2: "",
    price: "12.9",
    description: `
            - Vermicelle de riz <br>
            - boeuf <br>
            - nem poulet <br> 
            - carrot mariné <br>
            - comcombre <br>
            - sésame <br>
            - salade <br>
            - oignon frit <br>
          `,
  },
  {
    id: 2,
    name: "Bò bún poulet ",
    img1: "images/bòbúnpoulet.JPG",
    img2: "",
    price: "12.9",
    description: `
            - Vermicelle de riz <br>
            - poulet <br>
            - nem poulet <br> 
            - carrot mariné <br>
            - comcombre <br>
            - sésame <br>
            - salade <br>
            - oignon frit <br>
          `,
  },
  {
    id: 3,
    name: "Bò bún crevette",
    img1: "",
    img2: "",
    price: "13.9",
    description: `
            - Vermicelle de riz <br>
            - crevette <br>
            - nem poulet <br> 
            - carrot mariné <br>
            - comcombre <br>
            - sésame <br>
            - salade <br>
            - oignon frit <br>
          `,
  },
  {
    id: 4,
    name: "Nouille sauté légume",
    img1: "images/nouillessaute.png",
    img2: "",
    price: "14.9",
    description: `
            - Poivron <br>
            - carrot <br>
            - sauce soja <br> 
            - sauce huîtres <br>
            - oignon <br>
            - champignon <br> 
            - ciboulette <br>
          `,
  },
  {
    id: 5,
    name: "Nouille sauté boeuf",
    img1: "images/nouillessaute.png",
    img2: "",
    price: "14.9",
    description: `
            - Boeuf <br>
            - Poivron <br>
            - carrot <br>
            - sauce soja <br> 
            - sauce huîtres <br>
            - oignon <br>
            - champignon <br> 
            - ciboulette <br>
          `,
  },
  {
    id: 6,
    name: "NNouille sauté poulet",
    img1: "images/nouillessaute.png",
    img2: "",
    price: "14.9",
    description: `
            - Poulet <br>
            - Poivron <br>
            - carrot <br>
            - sauce soja <br> 
            - sauce huîtres <br>
            - oignon <br>
            - champignon <br> 
            - ciboulette <br>
          `,
  },
  {
    id: 7,
    name: "Nouille sauté crevette",
    img1: "images/nouillessaute.png",
    img2: "",
    price: "14.9",
    description: `
            - Crevette <br>
            - Poivron <br>
            - carrot <br>
            - sauce soja <br> 
            - sauce huîtres <br>
            - oignon <br>
            - champignon <br> 
            - ciboulette <br>
          `,
  },
];

const CRISPY = [
  {
    id: 1,
    name: "Crispy saumon",
    img1: "images/crispy.JPG",
    img2: "",
    price: "8.5",
    description: `
          `,
  },
  {
    id: 2,
    name: "Crispy cheese",
    img1: "images/crispy.JPG",
    img2: "",
    price: "7.9",
    description: `
          `,
  },
  {
    id: 3,
    name: "Crispy thon cuit",
    img1: "images/crispy.JPG",
    img2: "",
    price: "8.5",
    description: `
          `,
  },
];

const ROLLS = [
  {
    id: 1,
    name: "California Kingfish australie  (8 pièces)",
    img1: "",
    img2: "",
    price: "7.5",
    description: `
          `,
  },
  {
    id: 2,
    name: "California Saumon avocat (8 pièces)",
    img1: "images/californiasaumonavocat.PNG",
    img2: "",
    price: "6.5",
    description: `
          `,
  },
  {
    id: 3,
    name: "California Saumon cheese (8 pièces)",
    img1: "images/californiasaumoncheese.PNG",
    img2: "",
    price: "6.7",
    description: `
          `,
  },
  {
    id: 4,
    name: "California Thon cuit avocat (8 pièces)",
    img1: "images/californiathoncuitavocat.PNG",
    img2: "",
    price: "6.5",
    description: `
          `,
  },
  {
    id: 5,
    name: "California Thon avocat  (8 pièces)",
    img1: "images/california thon avocat.jpg",
    img2: "",
    price: "6.7",
    description: `
          `,
  },
  {
    id: 6,
    name: "California Thon spicy  (8 pièces)",
    img1: "",
    img2: "",
    price: "6.7",
    description: `
          `,
  },
  {
    id: 7,
    name: "California Saumon spicy  (8 pièces)",
    img1: "",
    img2: "",
    price: "6.5",
    description: `
          `,
  },
  {
    id: 8,
    name: "California Comcombre avocat (8 pièces)",
    img1: "images/california  comcombre avocat.PNG",
    img2: "",
    price: "6.0",
    description: `
          `,
  },
  {
    id: 9,
    name: "California Véggie (8 pièces)",
    img1: "images/californiaveggie.jpg",
    img2: "",
    price: "6.5",
    description: `
          `,
  },
  {
    id: 10,
    name: "California Crevette tempura avocat (8 pièces)",
    img1: "images/californiatempuraavocat.JPG",
    img2: "",
    price: "7.5",
    description: `
          `,
  },
  {
    id: 11,
    name: "California Cheese surimi avocat  (8 pièces)",
    img1: "images/california surimiavocat.png",
    img2: "",
    price: "6.5",
    description: `
          `,
  },
  {
    id: 12,
    name: "California Poulet avocat  (8 pièces)",
    img1: "images/californiapouletavocat.jpg",
    img2: "",
    price: "7.0",
    description: `
          `,
  },
  {
    id: 13,
    name: "Spring Kingfish australie (8 pièces)",
    img1: "",
    img2: "",
    price: "7.5",
    description: `
          `,
  },
  {
    id: 13,
    name: "Spring Saumon avocat (8 pièces)",
    img1: "images/springsaumonavocat.JPG",
    img2: "",
    price: "6.5",
    description: `
          `,
  },
  {
    id: 13,
    name: "Spring Saumon cheese (8 pièces)",
    img1: "images/spring saumon cheese.PNG",
    img2: "",
    price: "6.7",
    description: `
          `,
  },
  {
    id: 14,
    name: "Spring Thon cuit avocat (8 pièces)",
    img1: "images/spring thoncuitavocat.JPG",
    img2: "",
    price: "6.0",
    description: `
          `,
  },
  {
    id: 15,
    name: "Spring Thon avocat (8 pièces)",
    img1: "images/springthonavocat.PNG",
    img2: "",
    price: "6.7",
    description: `
          `,
  },
  {
    id: 16,
    name: "Spring Cheese avocat (8 pièces)",
    img1: "images/springavocatcheese.PNG",
    img2: "",
    price: "6.0",
    description: `
          `,
  },
  {
    id: 17,
    name: "Spring Comcombre avocat (8 pièces)",
    img1: "",
    img2: "",
    price: "5.5",
    description: `
          `,
  },
  {
    id: 18,
    name: "Spring Comcombre cheese (8 pièces)",
    img1: "",
    img2: "",
    price: "5.5",
    description: `
          `,
  },
  {
    id: 19,
    name: "Spring Chips cheese avocat (8 pièces)",
    img1: "",
    img2: "",
    price: "7.0",
    description: `
          `,
  },
  {
    id: 20,
    name: "Spring Chips cheese comcombre (8 pièces)",
    img1: "",
    img2: "",
    price: "7.0",
    description: `
          `,
  },
  {
    id: 21,
    name: "Spring Véggie (8 pièces)",
    img1: "",
    img2: "",
    price: "6.5",
    description: `
          `,
  },
  {
    id: 22,
    name: "Spring Crevette tempura (8 pièces)",
    img1: "images/springtempura.PNG",
    img2: "",
    price: "7.5",
    description: `
          `,
  },
  {
    id: 23,
    name: "Spring Poulet avocat (8 pièces)",
    img1: "images/springpouletavocat.PNG",
    img2: "",
    price: "7.0",
    description: `
          `,
  },
  {
    id: 24,
    name: "Spring Poulet comcombre (8 pièces)",
    img1: "",
    img2: "",
    price: "7.0",
    description: `
          `,
  },
  {
    id: 25,
    name: "Maki Kingfish australie (6 pièces)",
    img1: "",
    img2: "",
    price: "6.5",
    description: `
          `,
  },
  {
    id: 26,
    name: "Maki Saumon (6 pièces)",
    img1: "images/makisaumon.JPG",
    img2: "",
    price: "6.0",
    description: `
          `,
  },
  {
    id: 27,
    name: "Maki Saumon fromage (6 pièces)",
    img1: "images/makisaumonfromage.JPG",
    img2: "",
    price: "6.2",
    description: `
          `,
  },
  {
    id: 28,
    name: "Maki Saumon épicé (6 pièces)",
    img1: "images/makisaumonépicé.JPG",
    img2: "",
    price: "6.2",
    description: `
          `,
  },
  {
    id: 29,
    name: "Maki Thon: (6 pièces)",
    img1: "images/makithon.JPG",
    img2: "",
    price: "6.2",
    description: `
          `,
  },
  {
    id: 30,
    name: "Maki Thon épicés (6 pièces)",
    img1: "images/makithonépicé.JPG",
    img2: "",
    price: "6.5",
    description: `
          `,
  },
  {
    id: 31,
    name: "Maki Thon cuit (6 pièces)",
    img1: "images/makithoncuit.PNG",
    img2: "",
    price: "6.0",
    description: `
          `,
  },
  {
    id: 32,
    name: "Maki Avocat  (6 pièces)",
    img1: "images/makiavocat.png",
    img2: "",
    price: "5.0",
    description: `
          `,
  },
  {
    id: 33,
    name: "Maki Avocat cheese (6 pièces)",
    img1: "images/makiavocatcheese.JPG",
    img2: "",
    price: "5.2",
    description: `
          `,
  },
  {
    id: 34,
    name: "Maki Comcombre (6 pièces)",
    img1: "images/makicomcombre.jpg",
    img2: "",
    price: "4.5",
    description: `
          `,
  },
  {
    id: 35,
    name: "Maki Comcombre cheese (6 pièces)",
    img1: "images/makicomcombrecheese.PNG",
    img2: "",
    price: "4.7",
    description: `
          `,
  },
  {
    id: 36,
    name: "Maki Riz fromage sésame chips (6 pièces)",
    img1: "",
    img2: "",
    price: "4.7",
    description: `
          `,
  },
  {
    id: 37,
    name: "Maki Riz fromage saumon (6 pièces)",
    img1: "images/rizfromagesaumon.PNG",
    img2: "",
    price: "6.2",
    description: `
          `,
  },
  {
    id: 38,
    name: "Maki Salmon roll cheese (6 pièces)",
    img1: "images/salmonrollcheese.PNG",
    img2: "",
    price: "7.5",
    description: `
          `,
  },
  {
    id: 39,
    name: "Maki Salmon roll cheese avocat (6 pièces)",
    img1: "images/salmonrollcheeseavocat.JPG",
    img2: "",
    price: "7.7",
    description: `
          `,
  },
];

const BOISSONS = [
  {
    id: 1,
    name: "Coca cola 33cl",
    img1: "images/coca.png",
    img2: "",
    price: "2.5",
    description: `
          `,
  },
  {
    id: 2,
    name: "Coca cola zero 33cl",
    img1: "images/cocazero.png",
    img2: "",
    price: "2.5",
    description: `
          `,
  },
  {
    id: 3,
    name: "Carola 33cl",
    img1: "images/carola33cl.png",
    img2: "",
    price: "2.5",
    description: `
          `,
  },
  {
    id: 4,
    name: "Carola rouge33cl",
    img1: "images/Carolarouge.JPG",
    img2: "",
    price: "2.5",
    description: `
          `,
  },
  {
    id: 5,
    name: "Orangina 33cl",
    img1: "images/oraginal.png",
    img2: "",
    price: "2.5",
    description: `
          `,
  },
  {
    id: 6,
    name: "Ice tea 33cl",
    img1: "images/Icetea.JPG",
    img2: "",
    price: "2.5",
    description: `
          `,
  },
  {
    id: 7,
    name: "thé chaude Jasmin",
    img1: "images/Théjasmin.JPG",
    img2: "",
    price: "3",
    description: `
          `,
  },
  {
    id: 8,
    name: "thé chaude Gingembre miel: 3",
    img1: "images/Thégingembremiel.JPG",
    img2: "",
    price: "3",
    description: `
          `,
  },
  {
    id: 9,
    name: "Café espresso: 2",
    img1: "images/CafeEspresso.JPG",
    img2: "",
    price: "2",
    description: `
          `,
  },
  {
    id: 10,
    name: "Bière Asahi bouteille 33cl (5%): 4",
    img1: "images/biereasahi.png",
    img2: "",
    price: "4",
    description: `
          `,
  },
  {
    id: 11,
    name: "Bière Kirin bouteille 33cl (5%): 4",
    img1: "images/Bierekirin.JPG",
    img2: "",
    price: "4",
    description: `
          `,
  },
];

const BUBBLE = [
  {
    id: 1,
    name: "Bubble tea Litchi",
    img1: "images/thélitchi.jpg",
    img2: "",
    price: "5.5",
    description: `
          `,
  },
  {
    id: 2,
    name: "Bubble tea Mangue",
    img1: "images/theaumangue.png",
    img2: "",
    price: "5.5",
    description: `
          `,
  },
  {
    id: 3,
    name: "Bubble tea Passion",
    img1: "images/passion.png",
    img2: "",
    price: "5.5",
    description: `
          `,
  },
  {
    id: 4,
    name: "Bubble tea Mangue passion",
    img1: "",
    img2: "",
    price: "5.5",
    description: `
          `,
  },
  {
    id: 5,
    name: "Bubble tea Pêche",
    img1: "images/thepeche.png",
    img2: "",
    price: "5.5",
    description: `
          `,
  },
  {
    id: 6,
    name: "Thé aux lait matcha",
    img1: "images/bubbleteamatcha.png",
    img2: "",
    price: "6.5",
    description: `
          `,
  },
  {
    id: 7,
    name: "Thé aux lait taro",
    img1: "images/bubbleteataro.jpg",
    img2: "",
    price: "6.5",
    description: `
          `,
  },
  {
    id: 8,
    name: "Brown sugar perles tapioca lait frais",
    img1: "images/bubbleteabrownsugar.jpg",
    img2: "",
    price: "6.5",
    description: `
          `,
  },
  {
    id: 9,
    name: "Pêche orange citronnelle",
    img1: "images/pêcheorangecitronelle.png",
    img2: "",
    price: "6.0",
    description: `
          `,
  },
  {
    id: 10,
    name: "Mojito framboise",
    img1: "images/mojitoframboise.png",
    img2: "",
    price: "5.0",
    description: `
          `,
  },
  {
    id: 11,
    name: "Mojito passion fruit",
    img1: "images/mojitopassionfruit.jpg",
    img2: "",
    price: "5.0",
    description: `
          `,
  },
  {
    id: 12,
    name: "Mojito citron vert",
    img1: "images/mojitocitronvert.jpg",
    img2: "",
    price: "5.0",
    description: `
          `,
  },
  {
    id: 13,
    name: "Café Vietnamien “Bạc xỉu”",
    img1: "images/Bacxiu.jpg",
    img2: "",
    price: "5.5",
    description: `
          `,
  },
  {
    id: 14,
    name: "Café au sel Vietnamien ",
    img1: "images/cafeausel.png",
    img2: "",
    price: "5.5",
    description: `
          `,
  },
];

const ACCOMPAGNEMENTS = [
  {
    id: 1,
    name: "Soup miso",
    img1: "images/soupemiso1.png",
    img2: "images/soupemiso2.png",
    price: "2.9",
    description: `
              - Tofu <br>
              - Feuilles d'algues <br>
              - Ciboulette <br>
          `,
  },
  {
    id: 2,
    name: "Riz vinaigé",
    img1: "images/riznature.png",
    img2: "",
    price: "3.3",
    description: `
          `,
  },
  {
    id: 3,
    name: "Riz nature",
    img1: "images/riznature.png",
    img2: "",
    price: "2.9",
    description: `
          `,
  },
  {
    id: 5,
    name: "Salade de chou",
    img1: "images/saladedechou.png",
    img2: "",
    price: "2.9",
    description: `
              - Chou <br>
              - Carrot <br>
              - Sésame <br>
          `,
  },
  {
    id: 6,
    name: "Salade wakamé",
    img1: "images/saladewakame1.png",
    img2: "images/saladewakame2.png",
    price: "4.4",
    description: `
          `,
  },
  {
    id: 7,
    name: "Salade edamame",
    img1: "images/saladeedamame1.png",
    img2: "images/saladeedamame2.png",
    price: "4.4",
    description: `       
          `,
  },
  {
    id: 8,
    name: "Salade de saumon avec sauce passion",
    img1: "images/saladesaumonavecsaucefruitdelapassion.png",
    img2: "",
    price: "9.9",
    description: `
              - Saumon <br>
              - Salade feuille de chêne <br>
              - Tomata <br>
              - Maïs <br>
              - Sauce fruit de la passion <br>
          `,
  },
  {
    id: 9,
    name: "Nems au poulet (5 pièces)",
    img1: "images/nems.png",
    img2: "",
    price: "7.0",
    description: `
          `,
  },
  {
    id: 10,
    name: "Nems légumes (5 pièces)",
    img1: "images/nems.png",
    img2: "",
    price: "7.0",
    description: `
          `,
  },
  {
    id: 11,
    name: "Gyoza poulet ( 5 pièces)",
    img1: "images/gyoza.png",
    img2: "",
    price: "7.5",
    description: `
              
          `,
  },
  {
    id: 12,
    name: "Gyoza légumes ( 5 pièces))",
    img1: "images/gyoza.png",
    img2: "",
    price: "7.5",
    description: `
              
          `,
  },
  {
    id: 13,
    name: "Brochette Boeuf au fromag (2 pièces)",
    img1: "images/brochette1.png",
    img2: "",
    price: "5.0",
    description: `
          `,
  },
  {
    id: 14,
    name: "Brochette poulet (2 pièces)",
    img1: "images/brochette2.png",
    img2: "",
    price: "5.0",
    description: `
          `,
  },
  {
    id: 15,
    name: "Brochette saumon (2 pièces)",
    img1: "images/brochettesaumon.png",
    img2: "",
    price: "5.0",
    description: `
          `,
  },
  {
    id: 16,
    name: "Brochette thon (2 pièces)",
    img1: "",
    img2: "",
    price: "5.0",
    description: `
          `,
  },
  {
    id: 17,
    name: "Crevette tempura (5 pièces)",
    img1: "images/crevettetempura1.png",
    img2: "images/crevettetempura2.png",
    price: "7.0",
    description: `
          `,
  },
];

const menuList = document.querySelector(".menu-list-nav ul");
const modalImage = document.getElementById("detailImage");
const modalDescription = document.getElementById("detailDescription");
const modalTitle = document.getElementById("detailModalLabel");
const menuOrder = document.querySelector(".menu-list-order .row");

// Lấy các danh mục và container hiển thị món ăn
const menuItems = document.querySelectorAll("ul li");
const menuListOrder = document.querySelector(".menu-list-order-row");

let activeMenu = "SIGNATURE";
const imageDefault = "images/imgDefault.jpg";
// Hàm render dữ liệu
function renderMenu(type, data) {
  if (!Array.isArray(data)) {
    console.error("Dữ liệu không hợp lệ:", data);
    return;
  }
  // Xóa nội dung cũ
  menuListOrder.innerHTML = "";

  // Duyệt qua mảng và tạo HTML
  data.forEach((item) => {
    const orderHTML = `
              <div class="col-6 col-lg-3 col-md-6 mt-4">
                  <div class="order shadow">
                      <div class="order-img">
                          <img 
                            src="${item.img1 || item.img2 || imageDefault}" 
                            alt="${item.name}" 
                            class="${(item.img1 || item.img2) ? '' : 'default-image'}">
                      </div>
                      <div class="order-content">
                          <div class="order-content-title">
                              ${item.name}
                          </div>
                          <div class="order-content-prices-row">
                              <div class="order-content-prices">
                                  <div class="label">Prix</div>
                                  <div class="prices">${item.price}€</div>
                              </div>
                              <div class="view-detail shadow" data-id="${item.id
      }" data-type="${type}">
                                  Détails
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          `;
    menuListOrder.innerHTML += orderHTML;
  });

  // Thêm sự kiện click cho nút View Detail
  addDetailClickEvents();
}

// Thêm sự kiện click cho từng danh mục
menuList.addEventListener("click", (e) => {
  const li = e.target.closest("li"); // Lấy đúng phần tử <li> được click
  if (li) {
    // Xóa class "active" của tất cả danh mục
    document
      .querySelectorAll(".menu-list-nav ul li")
      .forEach((li) => li.classList.remove("active"));
    li.classList.add("active"); // Thêm class "active" cho danh mục hiện tại

    activeMenu = li.dataset.name.toUpperCase(); // Lấy tên danh mục từ data-name

    // Render menu items dựa trên danh mục
    // const data = activeMenu === "SIGNATURE" ? SIGNATURE : ACCOMPAGNEMENTS;
    let data;
    if (activeMenu === "SIGNATURE") {
      data = SIGNATURE;
    }
    else if (activeMenu === "PLATEAU") {
      data = PLATEAU;
    }
    else if (activeMenu === "MENU") {
      data = MENU;
    }
    else if (activeMenu === "MIDI") {
      data = MIDI;
    }
    else if (activeMenu === "SUSHI") {
      data = SUSHI;
    } else if (activeMenu === "SASHIMI") {
      data = SASHIMI;
    } else if (activeMenu === "CHIRASHI") {
      data = CHIRASHI;
    } else if (activeMenu === "POKE") {
      data = POKE;
    } else if (activeMenu === "UDON") {
      data = UDON;
    } else if (activeMenu === "CHAUDS") {
      data = CHAUDS;
    } else if (activeMenu === "CRISPY") {
      data = CRISPY;
    } else if (activeMenu === "ROLLS") {
      data = ROLLS;
    } else if (activeMenu === "BOISSONS") {
      data = BOISSONS;
    } else if (activeMenu === "BUBBLE") {
      data = BUBBLE;
    } else if (activeMenu === "ACCOMPAGNEMENTS") {
      data = ACCOMPAGNEMENTS;
    } else {
      data = [];
    }

    renderMenu(activeMenu, data);
  }
});

// Tạo modal instance một lần và tái sử dụng
let detailModalInstance = null;

// Khởi tạo modal instance khi DOM ready
function initModal() {
  const modalElement = document.getElementById("detailModal");
  if (modalElement && !detailModalInstance) {
    detailModalInstance = new bootstrap.Modal(modalElement);
  }
}

// Show popup detail - sử dụng event delegation
// Sử dụng event delegation trên container cha không bị thay đổi
let detailClickHandler = null;

function addDetailClickEvents() {
  // Xóa event listener cũ nếu có
  const menuListOrderContainer = document.querySelector(".menu-list-order");
  if (!menuListOrderContainer) return;

  if (detailClickHandler) {
    menuListOrderContainer.removeEventListener("click", detailClickHandler);
  }

  // Tạo event handler mới
  detailClickHandler = (e) => {
    const btn = e.target.closest(".view-detail");
    if (!btn) return;

    const id = btn.dataset.id;
    const type = btn.dataset.type;

    let data;
    if (type === "SIGNATURE") {
      data = SIGNATURE;
    }
    else if (type === "PLATEAU") {
      data = PLATEAU;
    }
    else if (type === "MENU") {
      data = MENU;
    }
    else if (type === "MIDI") {
      data = MIDI;
    }
    else if (type === "SUSHI") {
      data = SUSHI;
    } else if (type === "SASHIMI") {
      data = SASHIMI;
    } else if (type === "CHIRASHI") {
      data = CHIRASHI;
    } else if (type === "POKE") {
      data = POKE;
    } else if (type === "UDON") {
      data = UDON;
    } else if (type === "CHAUDS") {
      data = CHAUDS;
    } else if (type === "CRISPY") {
      data = CRISPY;
    } else if (type === "ROLLS") {
      data = ROLLS;
    } else if (type === "BOISSONS") {
      data = BOISSONS;
    } else if (type === "BUBBLE") {
      data = BUBBLE;
    } else if (type === "ACCOMPAGNEMENTS") {
      data = ACCOMPAGNEMENTS;
    } else {
      data = [];
    }
    const item = data.find((i) => i.id == id);

    if (item) {
      modalImage.src = item.img2 || item.img1 || imageDefault;
      modalTitle.textContent = item.name;
      modalDescription.innerHTML = item.description;

      // Sử dụng modal instance đã tạo sẵn
      if (!detailModalInstance) {
        initModal();
      }
      if (detailModalInstance) {
        detailModalInstance.show();
      }
    }
  };

  // Thêm event listener mới một lần trên container cha
  menuListOrderContainer.addEventListener("click", detailClickHandler);
}

// Set default active and render menu
document.addEventListener("DOMContentLoaded", () => {
  // Khởi tạo modal instance
  initModal();

  // Set active menu
  document.querySelectorAll(".menu-list-nav ul li")[0].classList.add("active");

  // Render menu ban đầu
  renderMenu(activeMenu, SIGNATURE);
});


// Tạo array chứa các nước láng giềng
const neighbours = ['Vietnam', 'Laos', 'Cambodia'];

// Thêm 'Utopia' vào cuối array
neighbours.push('Utopia');

// Xóa 'Utopia' khỏi cuối array
neighbours.pop();

// Kiểm tra xem array có chứa 'Germany' hay không
if (!neighbours.includes('Germany')) {
  console.log('Probably not a central European country :D');
}

// Thay đổi tên của một nước láng giềng
const index = neighbours.indexOf('Laos');
if (index !== -1) {
  neighbours[index] = 'Republic of Laos';
}


