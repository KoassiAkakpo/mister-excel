import type { Track } from "./types";

/* Parcours pratiques : une suite de bacs à sable, dans un ordre pensé pour que
   chaque étape réponde à une limite de la précédente.
   L'ordre du tableau est aussi le chemin conseillé entre les parcours : la logique (conditions),
   des données propres (texte), les recherches qui en ont besoin, les erreurs qu'elles provoquent, les dates. */
export const TRACKS: Track[] = [
  {
    id: "conditions",
    icon: "🔀",
    color: "#7C3AED",
    bg: "#EFE9FB",
    title: ["Les conditions, pas à pas", "Conditions, step by step"],
    desc: [
      "Faire réagir un tableau à des critères, de SI à SOMME.SI.ENS. Six bacs à sable, d'une seule ligne à tout un tableau, puis à plusieurs critères.",
      "Make a table react to criteria, from IF to SUMIFS. Six sandboxes, from a single row to a whole table, then to several criteria.",
    ],
    steps: [
      {
        fn: "IF",
        why: [
          "Tout commence par une question qui se répond par oui ou non : la note est-elle d'au moins 10 ? SI affiche un résultat différent selon la réponse. C'est la base de tout ce parcours.",
          "It all starts with a yes-or-no question: is the grade at least 10? IF shows a different result depending on the answer. Everything else in this path builds on it.",
        ],
        learn: [
          ["Afficher un texte selon une condition", "Show a text depending on a condition"],
          ["Faire un calcul seulement quand il le faut", "Do a calculation only when needed"],
          ["Imbriquer des SI et les combiner avec ET", "Nest IFs and combine them with AND"],
        ],
      },
      {
        fn: "COUNTIF",
        why: [
          "SI répond pour une seule ligne. Mais combien de lignes remplissent la condition ? NB.SI pose la même question à toute une colonne et compte les « oui ».",
          "IF answers for a single row. But how many rows meet the condition? COUNTIF asks the same question of a whole column and counts the \"yes\" answers.",
        ],
        learn: [
          ["Compter selon un texte ou un nombre", "Count by a text or a number"],
          ["Écrire un critère comme \"<25\" ou \"<>Togo\"", "Write a criterion such as \"<25\" or \"<>Togo\""],
          ["Compter les cellules vides", "Count empty cells"],
        ],
      },
      {
        fn: "SUMIF",
        why: [
          "Le même critère que NB.SI, mais au lieu de compter les lignes, on additionne leurs montants. C'est la question qu'on se pose dans tout tableau de ventes ou de dépenses.",
          "The same criterion as COUNTIF, but instead of counting the rows, you add up their amounts. It's the question behind every sales or expenses table.",
        ],
        learn: [
          ["Additionner selon un critère posé sur une autre colonne", "Add up based on a criterion in another column"],
          ["Utiliser une comparaison, comme \">1000\"", "Use a comparison, such as \">1000\""],
          ["Tout prendre sauf une valeur, avec \"<>\"", "Take everything except one value, with \"<>\""],
        ],
      },
      {
        fn: "AVERAGEIF",
        why: [
          "Compter, additionner… et faire la moyenne. MOYENNE.SI s'écrit exactement comme SOMME.SI : vous connaissez déjà sa syntaxe. Elle a juste un piège à elle, quand aucune ligne ne correspond.",
          "Count, add up… and average. AVERAGEIF is written exactly like SUMIF: you already know its syntax. It just has one trap of its own, when no row matches.",
        ],
        learn: [
          ["Faire la moyenne selon un critère posé sur une autre colonne", "Average based on a criterion in another column"],
          ["Tester les valeurs elles-mêmes, avec deux arguments", "Test the values themselves, with two arguments"],
          ["Écarter les zéros qui faussent une moyenne, avec \"<>0\"", "Leave out the zeros that skew an average, with \"<>0\""],
        ],
      },
      {
        fn: "COUNTIFS",
        why: [
          "Un seul critère ne suffit vite plus : les participants de Dakar, mais seulement ceux de l'atelier Excel. NB.SI.ENS accepte autant de paires plage + critère qu'il faut, et ne compte une ligne que si toutes sont vraies.",
          "One criterion soon isn't enough: the participants from Dakar, but only those in the Excel workshop. COUNTIFS takes as many range + criterion pairs as you need, and only counts a row if they're all true.",
        ],
        learn: [
          ["Compter avec deux critères ou plus", "Count with two or more criteria"],
          ["Choisir entre \"<30\" et \"<=30\" pour une limite", "Choose between \"<30\" and \"<=30\" for a limit"],
          ["Prendre le critère dans une cellule, avec \">=\"&F2", "Take the criterion from a cell, with \">=\"&F2"],
        ],
      },
      {
        fn: "SUMIFS",
        why: [
          "La même logique que NB.SI.ENS, mais pour additionner : le café, mais seulement à Dakar. Un détail piège tout le monde : la plage à additionner passe en premier, alors qu'elle venait en dernier dans SOMME.SI.",
          "The same logic as COUNTIFS, but to add up: coffee, but only in Dakar. One detail trips everyone up: the range to add comes first, whereas it came last in SUMIF.",
        ],
        learn: [
          ["Combiner deux critères ou plus", "Combine two or more criteria"],
          ["Exclure une valeur tout en gardant les autres critères", "Leave out one value while keeping the other criteria"],
          ["Encadrer un montant entre deux bornes", "Keep an amount between two bounds"],
        ],
      },
    ],
    compare: {
      title: ["Le bilan : laquelle choisir ?", "The takeaway: which one to use?"],
      cols: [["SI", "IF"], ["NB.SI · SOMME.SI · MOYENNE.SI", "COUNTIF · SUMIF · AVERAGEIF"], ["NB.SI.ENS · SOMME.SI.ENS", "COUNTIFS · SUMIFS"]],
      rows: [
        {
          label: ["Travaille sur toute une colonne", "Works on a whole column"],
          cells: [
            ["no", ["Non, une ligne à la fois", "No, one row at a time"]],
            ["yes", ["Oui", "Yes"]],
            ["yes", ["Oui", "Yes"]],
          ],
        },
        {
          label: ["Ce qu'elle renvoie", "What it returns"],
          cells: [
            ["info", ["Ce que vous voulez : texte ou calcul", "Whatever you want: text or a calculation"]],
            ["info", ["Un nombre de lignes, une somme ou une moyenne", "A number of rows, a sum or an average"]],
            ["info", ["Un nombre de lignes ou une somme", "A number of rows or a sum"]],
          ],
        },
        {
          label: ["Plusieurs critères à la fois", "Several criteria at once"],
          cells: [
            ["mid", ["Avec ET ou OU", "With AND or OR"]],
            ["no", ["Non, un seul", "No, just one"]],
            ["yes", ["Oui, autant qu'il faut", "Yes, as many as you need"]],
          ],
        },
        {
          label: ["Critères comme \">1000\" ou \"C*\"", "Criteria such as \">1000\" or \"C*\""],
          cells: [
            ["no", ["Non, on écrit B2>1000", "No, you write B2>1000"]],
            ["yes", ["Oui", "Yes"]],
            ["yes", ["Oui", "Yes"]],
          ],
        },
        {
          label: ["Place de la plage à calculer", "Where the range to calculate goes"],
          cells: [
            ["info", ["Pas de plage", "No range"]],
            ["info", ["En dernier, facultative (NB.SI n'en a pas)", "Last, optional (COUNTIF has none)"]],
            ["mid", ["En premier : le piège classique (NB.SI.ENS n'en a pas)", "First: the classic trap (COUNTIFS has none)"]],
          ],
        },
        {
          label: ["Quand aucune ligne ne correspond", "When no row matches"],
          cells: [
            ["info", ["Pas concerné", "Doesn't apply"]],
            ["mid", ["0, sauf MOYENNE.SI : #DIV/0!", "0, except AVERAGEIF: #DIV/0!"]],
            ["info", ["0", "0"]],
          ],
        },
      ],
      advice: [
        "Une question sur une seule ligne, comme « admis ou pas ? » : SI. Une question sur tout un tableau : NB.SI pour compter, SOMME.SI pour additionner, MOYENNE.SI pour la moyenne. Dès qu'il y a deux critères, passez aux versions .ENS (il existe aussi MOYENNE.SI.ENS). Elles marchent avec un seul critère, alors autant en prendre l'habitude.",
        "A question about a single row, like \"pass or fail?\": IF. A question about a whole table: COUNTIF to count, SUMIF to add up, AVERAGEIF to average. As soon as there are two criteria, switch to the -IFS versions (there's an AVERAGEIFS too). They work with a single criterion, so you may as well get used to them.",
      ],
    },
  },
  {
    id: "texte",
    icon: "🧹",
    color: "#C2410C",
    bg: "#FCEBE1",
    title: ["Nettoyer du texte, pas à pas", "Cleaning text, step by step"],
    desc: [
      "Remettre d'aplomb des noms, des codes et des numéros saisis à la main : espaces, majuscules, découpage, remplacements. Cinq bacs à sable.",
      "Fix names, codes and numbers typed by hand: spaces, capitals, splitting, replacing. Five sandboxes.",
    ],
    steps: [
      {
        fn: "TRIM",
        why: [
          "Les données saisies à la main ou exportées arrivent rarement propres. Premier réflexe : les espaces en trop. On ne les voit pas, mais pour Excel, « Dakar » et « Dakar » suivi d'une espace sont deux textes différents.",
          "Data typed by hand or exported rarely arrives clean. First reflex: extra spaces. You can't see them, but to Excel, \"Dakar\" and \"Dakar\" followed by a space are two different texts.",
        ],
        learn: [
          ["Retirer les espaces au début, à la fin et en double", "Remove spaces at the start, at the end and doubled ones"],
          ["Repérer les saisies à nettoyer avec SI", "Spot entries that need cleaning with IF"],
          ["Mesurer un texte avec NBCAR", "Measure a text with LEN"],
        ],
      },
      {
        fn: "PROPER",
        why: [
          "Les espaces sont partis, reste la casse : « aminata DIOP ». NOMPROPRE et MAJUSCULE remettent chaque nom au même format, et l'opérateur & réunit les morceaux.",
          "The spaces are gone, the capitals remain: \"aminata DIOP\". PROPER and UPPER put every name in the same format, and the & operator joins the pieces.",
        ],
        learn: [
          ["Mettre une majuscule au début de chaque mot", "Capitalize the start of each word"],
          ["Assembler un prénom et un nom avec &", "Join a first and last name with &"],
          ["Combiner NOMPROPRE et MAJUSCULE pour un badge", "Combine PROPER and UPPER for a name badge"],
        ],
      },
      {
        fn: "LEFT",
        why: [
          "Après avoir réparé un texte, on apprend à le découper. GAUCHE et DROITE gardent le début ou la fin. Quand la longueur varie d'une ligne à l'autre, TROUVE permet de couper au bon endroit.",
          "After fixing a text, you learn to split it. LEFT and RIGHT keep the start or the end. When the length varies from one row to the next, FIND lets you cut in the right place.",
        ],
        learn: [
          ["Garder les premiers ou les derniers caractères", "Keep the first or last characters"],
          ["Couper avant un séparateur avec TROUVE", "Cut before a separator with FIND"],
          ["Transformer le texte obtenu en nombre avec CNUM", "Turn the resulting text into a number with VALUE"],
        ],
      },
      {
        fn: "MID",
        why: [
          "Et quand le morceau est au milieu ? STXT part d'une position et prend un certain nombre de caractères. Avec TROUVE, elle va chercher ce qui se cache entre deux repères, comme le nom dans une adresse e-mail.",
          "And when the piece is in the middle? MID starts at a position and takes a number of characters. With FIND, it gets what's hidden between two markers, like the name in an email address.",
        ],
        learn: [
          ["Extraire un morceau à position fixe", "Extract a piece at a fixed position"],
          ["Prendre tout ce qui suit un repère", "Take everything after a marker"],
          ["Extraire ce qui se trouve entre deux repères", "Extract what sits between two markers"],
        ],
      },
      {
        fn: "SUBSTITUTE",
        why: [
          "Dernier outil : remplacer. SUBSTITUE change ou retire un caractère partout dans le texte : tirets, unités, espaces insécables. Un « 1250 FCFA » redevient ainsi un nombre qu'on peut additionner.",
          "Last tool: replacing. SUBSTITUTE changes or removes a character throughout the text: dashes, units, non-breaking spaces. That's how \"1250 FCFA\" becomes a number again that you can add up.",
        ],
        learn: [
          ["Remplacer ou retirer un caractère partout", "Replace or remove a character everywhere"],
          ["Compter les occurrences avec NBCAR", "Count occurrences with LEN"],
          ["Transformer un montant saisi en texte en vrai nombre", "Turn an amount typed as text into a real number"],
        ],
      },
    ],
    compare: {
      title: ["Le bilan : quel outil pour quel problème ?", "The takeaway: which tool for which problem?"],
      cols: [["SUPPRESPACE", "TRIM"], ["NOMPROPRE", "PROPER"], ["GAUCHE · DROITE", "LEFT · RIGHT"], ["STXT", "MID"], ["SUBSTITUE", "SUBSTITUTE"]],
      rows: [
        {
          label: ["Ce qu'elle fait", "What it does"],
          cells: [
            ["info", ["Retire les espaces en trop", "Removes extra spaces"]],
            ["info", ["Une majuscule à chaque mot", "A capital for each word"]],
            ["info", ["Garde le début ou la fin", "Keeps the start or the end"]],
            ["info", ["Garde un morceau du milieu", "Keeps a piece from the middle"]],
            ["info", ["Remplace un texte par un autre", "Replaces a text with another"]],
          ],
        },
        {
          label: ["Besoin de TROUVE si la longueur varie", "Needs FIND if the length varies"],
          cells: [
            ["info", ["Non", "No"]],
            ["info", ["Non", "No"]],
            ["mid", ["Oui, pour couper au séparateur", "Yes, to cut at the separator"]],
            ["mid", ["Oui, pour le départ et la longueur", "Yes, for the start and the length"]],
            ["yes", ["Non, elle cherche toute seule", "No, it searches on its own"]],
          ],
        },
        {
          label: ["Le résultat est un nombre", "The result is a number"],
          cells: [
            ["info", ["Non, du texte", "No, text"]],
            ["info", ["Non, du texte", "No, text"]],
            ["no", ["Jamais : ajoutez CNUM", "Never: add VALUE"]],
            ["no", ["Jamais : ajoutez CNUM", "Never: add VALUE"]],
            ["no", ["Jamais : ajoutez CNUM", "Never: add VALUE"]],
          ],
        },
        {
          label: ["Version moderne (Excel 2024, Microsoft 365)", "Modern version (Excel 2024, Microsoft 365)"],
          cells: [
            ["info", ["Aucune", "None"]],
            ["info", ["Aucune", "None"]],
            ["yes", ["TEXTE.AVANT, TEXTE.APRES", "TEXTBEFORE, TEXTAFTER"]],
            ["yes", ["TEXTE.APRES puis TEXTE.AVANT", "TEXTAFTER then TEXTBEFORE"]],
            ["info", ["Aucune", "None"]],
          ],
        },
        {
          label: ["Le piège à connaître", "The trap to know"],
          cells: [
            ["mid", ["L'espace insécable du web, CAR(160)", "The web's non-breaking space, CHAR(160)"]],
            ["mid", ["« de la » devient « De La »", "\"de la\" becomes \"De La\""]],
            ["mid", ["Une longueur qui change d'une ligne à l'autre", "A length that changes from row to row"]],
            ["mid", ["Calculer la longueur entre deux repères", "Working out the length between two markers"]],
            ["mid", ["Les majuscules comptent", "Case matters"]],
          ],
        },
      ],
      advice: [
        "Réparez d'abord : SUPPRESPACE pour les espaces, SUBSTITUE pour les caractères parasites, NOMPROPRE pour la casse. Découpez ensuite : GAUCHE, DROITE ou STXT, avec TROUVE dès que la longueur varie. Avec Excel 2024 ou Microsoft 365, TEXTE.AVANT et TEXTE.APRES évitent de compter. Une fois la colonne propre, collez-la en valeurs : RECHERCHEV et NB.SI trouveront enfin ce que vous cherchez.",
        "Fix first: TRIM for spaces, SUBSTITUTE for stray characters, PROPER for capitals. Then split: LEFT, RIGHT or MID, with FIND as soon as the length varies. With Excel 2024 or Microsoft 365, TEXTBEFORE and TEXTAFTER save you the counting. Once the column is clean, paste it as values: VLOOKUP and COUNTIF will finally find what you're looking for.",
      ],
    },
  },
  {
    id: "recherches",
    icon: "🧭",
    color: "#2563EB",
    bg: "#E4EDFD",
    title: ["Les recherches, pas à pas", "Lookups, step by step"],
    desc: [
      "Retrouver une information dans un tableau, de RECHERCHEV à RECHERCHEX. Quatre bacs à sable, chacun règle une limite du précédent.",
      "Find information in a table, from VLOOKUP to XLOOKUP. Four sandboxes, each one fixing a limit of the one before.",
    ],
    steps: [
      {
        fn: "VLOOKUP",
        why: [
          "Le grand classique : retrouver une info à partir d'un code. Vous la croiserez dans presque tous les fichiers, alors on commence par elle.",
          "The classic: find information from a code. You'll meet it in almost every workbook, so we start with it.",
        ],
        learn: [
          ["Chercher une valeur exacte, avec FAUX à la fin", "Look up an exact value, with FALSE at the end"],
          ["Compter les colonnes du tableau", "Count the table's columns"],
          ["Remplacer #N/A par un message, avec SIERREUR", "Replace #N/A with a message, using IFERROR"],
        ],
      },
      {
        fn: "MATCH",
        why: [
          "RECHERCHEV a deux limites : elle ne cherche que dans la première colonne, et on lui donne un numéro de colonne écrit en dur. EQUIV fait la moitié du travail autrement : il donne la position d'une valeur dans une liste.",
          "VLOOKUP has two limits: it only searches the first column, and its column number is typed in by hand. MATCH does half the job another way: it gives the position of a value in a list.",
        ],
        learn: [
          ["Trouver une position, pas une valeur", "Find a position, not a value"],
          ["Ne pas oublier le 0 final pour une recherche exacte", "Don't forget the final 0 for an exact match"],
          ["Vérifier qu'une valeur existe dans une liste", "Check whether a value is in a list"],
        ],
      },
      {
        fn: "INDEX",
        why: [
          "INDEX fait l'autre moitié : il renvoie la valeur qui se trouve à une position donnée. Avec EQUIV, il cherche dans n'importe quelle colonne, même à gauche, et dans les deux sens à la fois.",
          "INDEX does the other half: it returns the value at a given position. Paired with MATCH, it searches any column, even to the left, and in both directions at once.",
        ],
        learn: [
          ["Lire une cellule par sa ligne et sa colonne", "Read a cell by its row and column"],
          ["Combiner INDEX et EQUIV", "Combine INDEX and MATCH"],
          ["Faire une recherche à double entrée", "Do a two-way lookup"],
        ],
      },
      {
        fn: "XLOOKUP",
        why: [
          "La version moderne, qui réunit tout en une seule fonction : recherche à gauche, message si introuvable, recherche depuis le bas. Elle existe dans Excel 2021 et Microsoft 365.",
          "The modern version, with everything in one function: lookups to the left, a message when not found, searching from the bottom. It's in Excel 2021 and Microsoft 365.",
        ],
        learn: [
          ["Renvoyer une colonne située à gauche", "Return a column on the left"],
          ["Prévoir un message si la valeur est introuvable", "Plan a message for values that aren't found"],
          ["Chercher depuis le bas de la liste", "Search from the bottom of the list"],
        ],
      },
    ],
    compare: {
      title: ["Le bilan : laquelle choisir ?", "The takeaway: which one to use?"],
      cols: [["RECHERCHEV", "VLOOKUP"], ["INDEX + EQUIV", "INDEX + MATCH"], ["RECHERCHEX", "XLOOKUP"]],
      rows: [
        {
          label: ["Chercher vers la gauche", "Look to the left"],
          cells: [["no", ["Non", "No"]], ["yes", ["Oui", "Yes"]], ["yes", ["Oui", "Yes"]]],
        },
        {
          label: ["Résiste à l'ajout d'une colonne", "Survives an inserted column"],
          cells: [
            ["no", ["Non, le numéro de colonne est écrit en dur", "No, the column number is hard-coded"]],
            ["yes", ["Oui", "Yes"]],
            ["yes", ["Oui", "Yes"]],
          ],
        },
        {
          label: ["Message si introuvable", "Message when not found"],
          cells: [
            ["mid", ["Avec SIERREUR", "With IFERROR"]],
            ["mid", ["Avec SIERREUR", "With IFERROR"]],
            ["yes", ["Intégré", "Built in"]],
          ],
        },
        {
          label: ["Recherche à double entrée", "Two-way lookup"],
          cells: [
            ["no", ["Non", "No"]],
            ["yes", ["Oui, avec deux EQUIV", "Yes, with two MATCHes"]],
            ["mid", ["Oui, en imbriquant deux RECHERCHEX", "Yes, by nesting two XLOOKUPs"]],
          ],
        },
        {
          label: ["Versions d'Excel", "Excel versions"],
          cells: [
            ["yes", ["Toutes", "All"]],
            ["yes", ["Toutes", "All"]],
            ["mid", ["Excel 2021 et Microsoft 365", "Excel 2021 and Microsoft 365"]],
          ],
        },
      ],
      advice: [
        "Si tout le monde a Excel 2021 ou Microsoft 365, prenez RECHERCHEX. Si le fichier doit marcher partout, INDEX + EQUIV est le choix sûr. Gardez RECHERCHEV pour lire les fichiers des autres.",
        "If everyone has Excel 2021 or Microsoft 365, use XLOOKUP. If the workbook must work everywhere, INDEX + MATCH is the safe choice. Keep VLOOKUP for reading other people's files.",
      ],
    },
  },
  {
    id: "erreurs",
    icon: "🛟",
    color: "#0F766E",
    bg: "#E0F2EF",
    title: ["Gérer les erreurs, pas à pas", "Handling errors, step by step"],
    desc: [
      "#N/A, #DIV/0!, #VALEUR! : les attraper, choisir lesquelles cacher, et surtout les éviter avant qu'elles arrivent. Trois bacs à sable, du plus large au plus précis.",
      "#N/A, #DIV/0!, #VALUE!: catch them, choose which ones to hide, and above all prevent them before they happen. Three sandboxes, from the broadest to the most precise.",
    ],
    steps: [
      {
        fn: "IFERROR",
        why: [
          "Une erreur dans une cellule, c'est un tableau qui fait peur et des totaux qui ne se calculent plus. SIERREUR est le filet de sécurité le plus simple : si le calcul échoue, elle affiche ce que vous voulez à la place.",
          "An error in a cell means a scary-looking table and totals that stop working. IFERROR is the simplest safety net: if the calculation fails, it shows whatever you want instead.",
        ],
        learn: [
          ["Remplacer une erreur par 0 ou par un texte", "Replace an error with 0 or with text"],
          ["Protéger une recherche qui peut échouer", "Protect a lookup that may fail"],
          ["Attraper plusieurs erreurs avec un seul SIERREUR", "Catch several errors with a single IFERROR"],
        ],
      },
      {
        fn: "IFNA",
        why: [
          "SIERREUR a un défaut : elle cache tout, même les vraies erreurs, comme un prix saisi en texte. SI.NON.DISP ne remplace que le #N/A d'une recherche, la seule erreur « normale ». Les autres restent visibles, pour qu'on les corrige.",
          "IFERROR has a flaw: it hides everything, even real errors, such as a price typed as text. IFNA only replaces a lookup's #N/A, the only \"normal\" error. The others stay visible, so they get fixed.",
        ],
        learn: [
          ["Remplacer seulement le #N/A d'une recherche", "Replace only a lookup's #N/A"],
          ["Laisser voir un #VALEUR! qui signale un vrai problème", "Let a #VALUE! that points to a real problem show"],
          ["Afficher une cellule vide avec \"\"", "Show an empty cell with \"\""],
        ],
      },
      {
        fn: "ISNUMBER",
        why: [
          "Mieux que cacher une erreur : l'empêcher d'arriver. ESTNUM vérifie qu'une valeur est bien un nombre avant de calculer avec. Combinée à CHERCHE, elle répond aussi à une question de tous les jours : ce texte contient-il tel mot ?",
          "Better than hiding an error: stopping it from happening. ISNUMBER checks that a value really is a number before you calculate with it. Combined with SEARCH, it also answers an everyday question: does this text contain a given word?",
        ],
        learn: [
          ["Repérer un montant saisi en texte", "Spot an amount typed as text"],
          ["Vérifier avant de calculer, avec SI", "Check before calculating, with IF"],
          ["Savoir si un texte contient un mot", "Find out whether a text contains a word"],
        ],
      },
    ],
    compare: {
      title: ["Le bilan : cacher, filtrer ou prévenir ?", "The takeaway: hide, filter or prevent?"],
      cols: [["SIERREUR", "IFERROR"], ["SI.NON.DISP", "IFNA"], ["SI + ESTNUM", "IF + ISNUMBER"]],
      rows: [
        {
          label: ["Quand elle agit", "When it acts"],
          cells: [
            ["info", ["Après l'erreur", "After the error"]],
            ["info", ["Après l'erreur", "After the error"]],
            ["yes", ["Avant le calcul", "Before the calculation"]],
          ],
        },
        {
          label: ["Erreurs remplacées", "Errors replaced"],
          cells: [
            ["mid", ["Toutes, sans distinction", "All of them, without distinction"]],
            ["yes", ["Seulement #N/A", "Only #N/A"]],
            ["info", ["Aucune : elle les évite", "None: it avoids them"]],
          ],
        },
        {
          label: ["Risque de cacher un vrai problème", "Risk of hiding a real problem"],
          cells: [
            ["no", ["Oui : un #VALEUR! devient 0", "Yes: a #VALUE! turns into 0"]],
            ["yes", ["Faible", "Low"]],
            ["yes", ["Aucun : le problème est signalé", "None: the problem is flagged"]],
          ],
        },
        {
          label: ["Idéale pour", "Best for"],
          cells: [
            ["info", ["Un calcul fragile, comme une division", "A fragile calculation, such as a division"]],
            ["info", ["RECHERCHEV, EQUIV, INDEX", "VLOOKUP, MATCH, INDEX"]],
            ["info", ["Vérifier des saisies, chercher un mot", "Checking entries, finding a word"]],
          ],
        },
      ],
      advice: [
        "Prévenez quand vous le pouvez : vérifier avec SI et ESTNUM rend le tableau plus clair qu'un 0 qui cache un problème. Autour d'une recherche, préférez SI.NON.DISP, ou le 4e argument de RECHERCHEX. Gardez SIERREUR pour les calculs où toute erreur veut dire la même chose. Et avant de cacher une erreur, comprenez-la : le décodeur d'erreurs est là pour ça.",
        "Prevent when you can: checking with IF and ISNUMBER makes the table clearer than a 0 hiding a problem. Around a lookup, prefer IFNA, or XLOOKUP's 4th argument. Keep IFERROR for calculations where any error means the same thing. And before hiding an error, understand it: the error decoder is there for that.",
      ],
    },
  },
  {
    id: "dates",
    icon: "📅",
    color: "#BE185D",
    bg: "#FCE7F3",
    title: ["Les dates, pas à pas", "Dates, step by step"],
    desc: [
      "Âges, anciennetés, échéances, plannings : pour Excel, une date n'est qu'un nombre de jours. Une fois ce secret compris, quatre bacs à sable suffisent pour tout calculer.",
      "Ages, length of service, due dates, schedules: to Excel, a date is just a number of days. Once you get that secret, four sandboxes are enough to work it all out.",
    ],
    steps: [
      {
        fn: "DATE",
        why: [
          "Tout commence ici. Pour Excel, le 19/12/2026 est le jour n° 46375. DATE fabrique ce nombre à partir d'une année, d'un mois et d'un jour, et ANNEE, MOIS et JOUR font le chemin inverse. Démonter puis remonter une date, c'est la base de tous les calculs qui suivent.",
          "It all starts here. To Excel, 12/19/2026 is day number 46375. DATE builds that number from a year, a month and a day, and YEAR, MONTH and DAY go the other way. Taking a date apart and putting it back together is the basis of every calculation that follows.",
        ],
        learn: [
          ["Assembler une date rangée dans trois colonnes", "Put together a date stored in three columns"],
          ["Extraire le mois ou l'année d'une date", "Pull the month or the year out of a date"],
          ["Ajouter des mois, même au-delà de décembre", "Add months, even past December"],
        ],
      },
      {
        fn: "DATEDIF",
        why: [
          "On sait fabriquer des dates, on va mesurer l'écart entre elles. Soustraire deux dates donne des jours, mais un âge ou une ancienneté se compte en années ou en mois complets. Diviser par 365 se trompe autour des anniversaires : DATEDIF, elle, ne se trompe pas.",
          "You can build dates, now you'll measure the gap between them. Subtracting two dates gives days, but an age or a length of service is counted in full years or months. Dividing by 365 goes wrong around birthdays: DATEDIF doesn't.",
        ],
        learn: [
          ["Compter les années ou les mois complets entre deux dates", "Count the full years or months between two dates"],
          ["Calculer un âge qui reste juste demain, avec AUJOURDHUI", "Work out an age that stays right tomorrow, with TODAY"],
          ["Écrire une ancienneté en « ans et mois »", "Write a length of service as \"years and months\""],
        ],
      },
      {
        fn: "EOMONTH",
        why: [
          "Après les écarts, les échéances. Une facture se paie « fin de mois », un loyer le 1er du mois suivant… Les mois n'ont pas tous la même longueur, alors ajouter 30 jours tombe à côté. FIN.MOIS et MOIS.DECALER connaissent le calendrier, février compris.",
          "After gaps, due dates. An invoice is paid \"at month end\", rent on the 1st of the next month… Months aren't all the same length, so adding 30 days misses. EOMONTH and EDATE know the calendar, February included.",
        ],
        learn: [
          ["Trouver le dernier jour d'un mois", "Find the last day of a month"],
          ["Calculer une échéance « fin de mois suivant »", "Work out an \"end of next month\" due date"],
          ["Décaler une date d'un mois jour pour jour", "Shift a date by one month to the day"],
        ],
      },
      {
        fn: "NETWORKDAYS",
        why: [
          "Dernière étape : le calendrier du travail. Un projet ne se compte pas en jours, mais en jours ouvrés, sans les week-ends ni les jours fériés. NB.JOURS.OUVRES compte ces jours, et SERIE.JOUR.OUVRE fait l'inverse : elle trouve la date de remise.",
          "Last step: the working calendar. A project isn't counted in days but in working days, without weekends or public holidays. NETWORKDAYS counts those days, and WORKDAY does the reverse: it finds the due date.",
        ],
        learn: [
          ["Compter les jours ouvrés entre deux dates", "Count the working days between two dates"],
          ["Retirer les jours fériés d'une liste", "Leave out the holidays from a list"],
          ["Trouver une date de remise en jours ouvrés", "Find a due date in working days"],
        ],
      },
    ],
    compare: {
      title: ["Le bilan : quel outil pour quelle question ?", "The takeaway: which tool for which question?"],
      cols: [["DATE", "DATE"], ["DATEDIF", "DATEDIF"], ["FIN.MOIS", "EOMONTH"], ["NB.JOURS.OUVRES", "NETWORKDAYS"]],
      rows: [
        {
          label: ["La question", "The question"],
          cells: [
            ["info", ["Quelle date, à partir de morceaux ?", "Which date, from its parts?"]],
            ["info", ["Combien de temps entre deux dates ?", "How long between two dates?"]],
            ["info", ["Quelle échéance en fin de mois ?", "Which month-end due date?"]],
            ["info", ["Combien de jours de travail ?", "How many working days?"]],
          ],
        },
        {
          label: ["Ce qu'elle renvoie", "What it returns"],
          cells: [
            ["info", ["Une date", "A date"]],
            ["info", ["Un nombre (années, mois ou jours)", "A number (years, months or days)"]],
            ["info", ["Une date", "A date"]],
            ["info", ["Un nombre de jours", "A number of days"]],
          ],
        },
        {
          label: ["Gère les mois de longueur différente", "Handles months of different lengths"],
          cells: [
            ["yes", ["Oui : un mois 13 devient janvier", "Yes: a 13th month becomes January"]],
            ["yes", ["Oui", "Yes"]],
            ["yes", ["Oui, février compris", "Yes, February included"]],
            ["info", ["Sans objet : elle compte des jours", "Not relevant: it counts days"]],
          ],
        },
        {
          label: ["Le piège à connaître", "The trap to know"],
          cells: [
            ["mid", ["L'ordre : année, mois, jour", "The order: year, month, day"]],
            ["mid", ["Début avant fin, sinon #NOMBRE!", "Start before end, or #NUM!"]],
            ["mid", ["0 = ce mois-ci, 1 = le suivant", "0 = this month, 1 = the next"]],
            ["mid", ["Oublier la liste des jours fériés", "Forgetting the list of holidays"]],
          ],
        },
        {
          label: ["Sa cousine", "Its cousin"],
          cells: [
            ["info", ["ANNEE, MOIS, JOUR pour démonter", "YEAR, MONTH, DAY to take apart"]],
            ["info", ["AUJOURDHUI pour la date du jour", "TODAY for today's date"]],
            ["info", ["MOIS.DECALER garde le jour", "EDATE keeps the day"]],
            ["info", ["SERIE.JOUR.OUVRE trouve la date", "WORKDAY finds the date"]],
          ],
        },
      ],
      advice: [
        "Retenez le secret du parcours : une date est un nombre de jours. On peut donc soustraire deux dates pour un écart en jours, ou ajouter 7 pour la semaine suivante. Dès que la question parle de mois ou d'années, passez par les fonctions, car les mois n'ont pas tous la même longueur. Et si une date s'affiche comme 46375, rien n'est cassé : la cellule est juste au format Nombre, passez-la au format Date.",
        "Remember the path's secret: a date is a number of days. So you can subtract two dates for a gap in days, or add 7 for the next week. As soon as the question is about months or years, use the functions, because months aren't all the same length. And if a date shows up as 46375, nothing is broken: the cell is just in Number format, switch it to Date format.",
      ],
    },
  }
];

export const TRACK_BY_ID: Record<string, Track> = Object.fromEntries(TRACKS.map((tr) => [tr.id, tr]));

/** Le parcours et la position d'une fonction, si elle en fait partie. */
export function trackStep(trackId: string | null, fn: string): { track: Track; index: number } | null {
  const track = trackId ? TRACK_BY_ID[trackId] : undefined;
  const index = track ? track.steps.findIndex((s) => s.fn === fn) : -1;
  return track && index >= 0 ? { track, index } : null;
}
