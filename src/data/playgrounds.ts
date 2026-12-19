/* Généré depuis l'ancien site statique, puis maintenu à la main. */
import type { PlaygroundDef } from "./types";

/* Bacs à sable interactifs, par nom anglais.
   rows : le tableau à partir de la ligne 1 (colonnes A, B, C…). Une cellule texte peut être [fr, en].
   result : la cellule qui reçoit la formule de l'apprenant.
   challenges : task = consigne, solution = formule [fr, en], mustUse = fonction à utiliser obligatoirement,
   bonus = défi facultatif (non requis pour que la fonction compte comme « pratiquée »).
   La réponse attendue est recalculée à partir de solution sur les données courantes. */
export const PLAYGROUNDS: Record<string, PlaygroundDef> = {
  SUMIF: {
    result: "D2",
    resultLabel: ["Résultat", "Result"],
    unit: "€",
    rows: [
      [
        ["Ville", "City"],
        ["Produit", "Product"],
        ["Montant", "Amount"]
      ],
      ["Paris", ["Café", "Coffee"], 1250],
      ["Lyon", ["Thé", "Tea"], 840],
      ["Paris", ["Thé", "Tea"], 1530],
      ["Lille", ["Café", "Coffee"], 610],
      ["Lyon", ["Café", "Coffee"], 920],
      ["Paris", ["Chocolat", "Chocolate"], 480],
      ["Lille", ["Thé", "Tea"], 1100],
      ["Lyon", ["Chocolat", "Chocolate"], 700]
    ],
    challenges: [
      {
        task: ["Calculez le total des ventes réalisées à Paris.", "Work out the total sales made in Paris."],
        hint: ["On teste la colonne des villes (A2:A9), le critère est \"Paris\" entre guillemets, et on additionne la colonne des montants (C2:C9).", "Test the city column (A2:A9), the criterion is \"Paris\" in quotes, and add up the amount column (C2:C9)."],
        solution: ["=SOMME.SI(A2:A9;\"Paris\";C2:C9)", "=SUMIF(A2:A9,\"Paris\",C2:C9)"],
        mustUse: "SUMIF"
      },
      {
        task: ["Quel est le total des ventes de café, toutes villes confondues ?", "What is the total coffee sales, across all cities?"],
        hint: ["Même formule, mais c'est maintenant la colonne des produits (B2:B9) qu'on teste.", "Same formula, but now it's the product column (B2:B9) you test."],
        solution: ["=SOMME.SI(B2:B9;\"Café\";C2:C9)", "=SUMIF(B2:B9,\"Coffee\",C2:C9)"],
        mustUse: "SUMIF"
      },
      {
        task: ["Additionnez uniquement les ventes supérieures à 1 000 €.", "Add up only the sales above €1,000."],
        hint: ["Le critère porte sur les montants eux-mêmes : la plage testée est C2:C9, et le troisième argument devient inutile. L'opérateur se met dans les guillemets : \">1000\".", "The criterion is about the amounts themselves: the tested range is C2:C9, and the third argument becomes optional. The operator goes inside the quotes: \">1000\"."],
        solution: ["=SOMME.SI(C2:C9;\">1000\")", "=SUMIF(C2:C9,\">1000\")"],
        mustUse: "SUMIF"
      },
      {
        task: ["Calculez le total de toutes les villes sauf Paris.", "Work out the total for every city except Paris."],
        hint: ["« Différent de » s'écrit <> dans Excel. Collez-le devant le texte, dans les guillemets.", "\"Not equal to\" is written <> in Excel. Put it right before the text, inside the quotes."],
        solution: ["=SOMME.SI(A2:A9;\"<>Paris\";C2:C9)", "=SUMIF(A2:A9,\"<>Paris\",C2:C9)"],
        mustUse: "SUMIF"
      },
      {
        task: ["Additionnez les ventes de tous les produits qui commencent par la lettre C.", "Add up the sales of every product starting with the letter C."],
        hint: ["L'étoile * remplace « n'importe quelle suite de lettres ». Le critère \"C*\" veut donc dire « commence par C ».", "The star * stands for \"any run of characters\". So the criterion \"C*\" means \"starts with C\"."],
        solution: ["=SOMME.SI(B2:B9;\"C*\";C2:C9)", "=SUMIF(B2:B9,\"C*\",C2:C9)"],
        mustUse: "SUMIF",
        bonus: true
      }
    ]
  },
  COUNTIF: {
    result: "F2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Participant", "Participant"], ["Pays", "Country"], ["Atelier", "Workshop"], ["Âge", "Age"], ["Attestation", "Certificate"]],
      ["Aïcha", "Mali", "Excel", 24, ["Oui", "Yes"]],
      ["Kofi", "Ghana", "Word", 31, null],
      ["Fatou", ["Sénégal", "Senegal"], "Excel", 22, ["Oui", "Yes"]],
      ["Komi", "Togo", "Excel", 27, null],
      ["Aminata", "Mali", "Word", 35, ["Oui", "Yes"]],
      ["Abdou", "Niger", "Excel", 19, ["Oui", "Yes"]],
      ["Mariam", "Mali", "PowerPoint", 29, null],
      ["Yao", "Togo", "Word", 41, ["Oui", "Yes"]],
      ["Awa", ["Sénégal", "Senegal"], "Excel", 23, null],
      ["Ama", "Ghana", "Excel", 26, ["Oui", "Yes"]]
    ],
    challenges: [
      {
        task: ["Combien de participants viennent du Mali ?", "How many participants come from Mali?"],
        hint: ["On compte dans la colonne des pays (B2:B11), et le critère est \"Mali\" entre guillemets. NB.SI n'a que deux arguments : la plage et le critère.", "Count in the country column (B2:B11), and the criterion is \"Mali\" in quotes. COUNTIF has only two arguments: the range and the criterion."],
        solution: ["=NB.SI(B2:B11;\"Mali\")", "=COUNTIF(B2:B11,\"Mali\")"],
        mustUse: "COUNTIF"
      },
      {
        task: ["Combien de participants ont moins de 25 ans ?", "How many participants are under 25?"],
        hint: ["Le critère porte sur les âges (D2:D11). L'opérateur se met dans les guillemets, collé au nombre : \"<25\".", "The criterion is about the ages (D2:D11). The operator goes inside the quotes, right before the number: \"<25\"."],
        solution: ["=NB.SI(D2:D11;\"<25\")", "=COUNTIF(D2:D11,\"<25\")"],
        mustUse: "COUNTIF",
        probes: [{ D2: 25 }]
      },
      {
        task: ["Combien de participants ne viennent pas du Togo ?", "How many participants don't come from Togo?"],
        hint: ["« Différent de » s'écrit <> dans Excel, collé devant le texte : \"<>Togo\".", "\"Not equal to\" is written <> in Excel, right before the text: \"<>Togo\"."],
        solution: ["=NB.SI(B2:B11;\"<>Togo\")", "=COUNTIF(B2:B11,\"<>Togo\")"],
        mustUse: "COUNTIF"
      },
      {
        task: ["Combien de participants n'ont pas encore reçu leur attestation (cellule vide) ?", "How many participants haven't received their certificate yet (empty cell)?"],
        hint: ["Pour compter les cellules vides, le critère est un texte vide : deux guillemets collés, \"\".", "To count empty cells, the criterion is an empty text: two quotes side by side, \"\"."],
        solution: ["=NB.SI(E2:E11;\"\")", "=COUNTIF(E2:E11,\"\")"],
        mustUse: "COUNTIF"
      },
      {
        task: ["Combien de prénoms commencent par la lettre A ?", "How many first names start with the letter A?"],
        hint: ["L'étoile * remplace « n'importe quelle suite de lettres ». Le critère \"A*\" veut donc dire « commence par A ».", "The star * stands for \"any run of characters\". So the criterion \"A*\" means \"starts with A\"."],
        solution: ["=NB.SI(A2:A11;\"A*\")", "=COUNTIF(A2:A11,\"A*\")"],
        mustUse: "COUNTIF",
        bonus: true
      }
    ]
  },
  IF: {
    result: "D2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Élève", "Student"], ["Note /20", "Grade /20"], ["Absences", "Absences"]],
      ["Awa", 12, 2],
      ["Moussa", 8.5, 6],
      ["Fatou", 16.5, 0],
      ["Ibrahima", 10, 4],
      ["Mariama", 9.5, 1]
    ],
    challenges: [
      {
        task: ["Pour Awa (ligne 2), affichez « Admis » si sa note est d'au moins 10, sinon « Refusé ».", "For Awa (row 2), show \"Pass\" if her grade is at least 10, otherwise \"Fail\"."],
        hint: ["SI prend trois arguments : le test (B2>=10), la valeur si c'est vrai, la valeur si c'est faux. Les textes vont entre guillemets. Testez ensuite votre formule en changeant la note d'Awa.", "IF takes three arguments: the test (B2>=10), the value if true, the value if false. Text goes in quotes. Then test your formula by changing Awa's grade."],
        solution: ["=SI(B2>=10;\"Admis\";\"Refusé\")", "=IF(B2>=10,\"Pass\",\"Fail\")"],
        mustUse: "IF",
        probes: [{ B2: 10 }, { B2: 9.5 }]
      },
      {
        task: ["Rattrapage : si la note d'Awa est inférieure à 10, ajoutez-lui 1 point. Sinon, gardez sa note telle quelle.", "Make-up: if Awa's grade is below 10, add 1 point. Otherwise, keep her grade as it is."],
        hint: ["Les deux réponses peuvent être des calculs : SI(B2<10; B2+1; B2). Pas de guillemets ici, ce sont des nombres.", "Both answers can be calculations: IF(B2<10, B2+1, B2). No quotes here, these are numbers."],
        solution: ["=SI(B2<10;B2+1;B2)", "=IF(B2<10,B2+1,B2)"],
        mustUse: "IF",
        probes: [{ B2: 9 }, { B2: 10 }]
      },
      {
        task: ["Mention : « Très bien » à partir de 16, « Bien » à partir de 12, sinon « Passable ».", "Honours: \"Very good\" from 16, \"Good\" from 12, otherwise \"Fair\"."],
        hint: ["Imbriquez un deuxième SI à la place de la valeur si faux. Commencez par la condition la plus exigeante (16), sinon tout ce qui dépasse 12 tombera dans « Bien ».", "Nest a second IF in place of the value if false. Start with the strictest condition (16), otherwise everything above 12 lands in \"Good\"."],
        solution: ["=SI(B2>=16;\"Très bien\";SI(B2>=12;\"Bien\";\"Passable\"))", "=IF(B2>=16,\"Very good\",IF(B2>=12,\"Good\",\"Fair\"))"],
        mustUse: "IF",
        probes: [{ B2: 16 }, { B2: 18 }, { B2: 11.5 }]
      },
      {
        task: ["Awa est « Admis » si sa note est d'au moins 10 ET qu'elle a 3 absences ou moins. Sinon, « Refusé ».", "Awa gets \"Pass\" if her grade is at least 10 AND she has 3 absences or fewer. Otherwise, \"Fail\"."],
        hint: ["ET(test1; test2) est vrai seulement si les deux tests sont vrais. Mettez-le comme premier argument de SI : SI(ET(B2>=10; C2<=3); …).", "AND(test1, test2) is true only when both tests are true. Use it as the first argument of IF: IF(AND(B2>=10, C2<=3), …)."],
        solution: ["=SI(ET(B2>=10;C2<=3);\"Admis\";\"Refusé\")", "=IF(AND(B2>=10,C2<=3),\"Pass\",\"Fail\")"],
        mustUse: "IF",
        probes: [{ C2: 4 }, { B2: 9.5 }, { B2: 10, C2: 3 }]
      },
      {
        task: ["Affichez « Convoqué » si la note d'Awa est sous 10 OU si elle a plus de 5 absences. Sinon, affichez « RAS ».", "Show \"Called in\" if Awa's grade is under 10 OR she has more than 5 absences. Otherwise, show \"OK\"."],
        hint: ["OU(test1; test2) est vrai dès qu'un des deux tests est vrai.", "OR(test1, test2) is true as soon as one of the tests is true."],
        solution: ["=SI(OU(B2<10;C2>5);\"Convoqué\";\"RAS\")", "=IF(OR(B2<10,C2>5),\"Called in\",\"OK\")"],
        mustUse: "IF",
        bonus: true,
        probes: [{ B2: 9.5 }, { C2: 6 }, { B2: 10, C2: 5 }]
      }
    ]
  },
  SUMIFS: {
    result: "E2",
    resultLabel: ["Résultat", "Result"],
    unit: "€",
    rows: [
      [["Ville", "City"], ["Produit", "Product"], ["Canal", "Channel"], ["Montant", "Amount"]],
      ["Dakar", ["Café", "Coffee"], ["Boutique", "Store"], 1250],
      ["Thiès", ["Thé", "Tea"], ["En ligne", "Online"], 840],
      ["Dakar", ["Thé", "Tea"], ["En ligne", "Online"], 1530],
      ["Saint-Louis", ["Café", "Coffee"], ["Boutique", "Store"], 610],
      ["Thiès", ["Café", "Coffee"], ["Boutique", "Store"], 920],
      ["Dakar", ["Chocolat", "Chocolate"], ["Boutique", "Store"], 480],
      ["Saint-Louis", ["Thé", "Tea"], ["En ligne", "Online"], 1100],
      ["Thiès", ["Chocolat", "Chocolate"], ["En ligne", "Online"], 700],
      ["Dakar", ["Café", "Coffee"], ["En ligne", "Online"], 980],
      ["Saint-Louis", ["Café", "Coffee"], ["En ligne", "Online"], 450]
    ],
    challenges: [
      {
        task: ["Calculez le total des ventes de café à Dakar.", "Work out the total coffee sales in Dakar."],
        hint: ["Attention, l'ordre change par rapport à SOMME.SI : la plage à additionner (D2:D11) vient en premier. Ensuite, une paire plage + critère par condition : A2:A11;\"Dakar\" puis B2:B11;\"Café\".", "Careful, the order differs from SUMIF: the range to add up (D2:D11) comes first. Then one range + criterion pair per condition: A2:A11,\"Dakar\" then B2:B11,\"Coffee\"."],
        solution: ["=SOMME.SI.ENS(D2:D11;A2:A11;\"Dakar\";B2:B11;\"Café\")", "=SUMIFS(D2:D11,A2:A11,\"Dakar\",B2:B11,\"Coffee\")"],
        mustUse: "SUMIFS"
      },
      {
        task: ["Additionnez les ventes en ligne de plus de 800 €.", "Add up the online sales above €800."],
        hint: ["Deux conditions : le canal (C2:C11) vaut \"En ligne\", et le montant lui-même (D2:D11) est \">800\". Une même colonne peut servir à la fois de plage à additionner et de plage testée.", "Two conditions: the channel (C2:C11) is \"Online\", and the amount itself (D2:D11) is \">800\". The same column can be both the range to add up and a tested range."],
        solution: ["=SOMME.SI.ENS(D2:D11;C2:C11;\"En ligne\";D2:D11;\">800\")", "=SUMIFS(D2:D11,C2:C11,\"Online\",D2:D11,\">800\")"],
        mustUse: "SUMIFS",
        probes: [{ D3: 800 }]
      },
      {
        task: ["Quel est le total des ventes de Dakar, chocolat exclu ?", "What is the total for Dakar, excluding chocolate?"],
        hint: ["« Différent de » s'écrit <> collé devant le texte : \"<>Chocolat\".", "\"Not equal to\" is written <> right before the text: \"<>Chocolate\"."],
        solution: ["=SOMME.SI.ENS(D2:D11;A2:A11;\"Dakar\";B2:B11;\"<>Chocolat\")", "=SUMIFS(D2:D11,A2:A11,\"Dakar\",B2:B11,\"<>Chocolate\")"],
        mustUse: "SUMIFS"
      },
      {
        task: ["Additionnez les ventes de café comprises entre 500 et 1 000 €, bornes comprises.", "Add up the coffee sales between €500 and €1,000, both included."],
        hint: ["Une fourchette, ce sont deux conditions sur la même colonne : D2:D11;\">=500\" et D2:D11;\"<=1000\". Le signe = dans >= et <= inclut les bornes.", "A range of values means two conditions on the same column: D2:D11,\">=500\" and D2:D11,\"<=1000\". The = in >= and <= includes the bounds."],
        solution: ["=SOMME.SI.ENS(D2:D11;B2:B11;\"Café\";D2:D11;\">=500\";D2:D11;\"<=1000\")", "=SUMIFS(D2:D11,B2:B11,\"Coffee\",D2:D11,\">=500\",D2:D11,\"<=1000\")"],
        mustUse: "SUMIFS",
        probes: [{ D5: 500 }, { D6: 1000 }]
      },
      {
        task: ["Total des ventes de café à Dakar OU à Thiès.", "Total coffee sales in Dakar OR in Thiès."],
        hint: ["Toutes les conditions de SOMME.SI.ENS doivent être vraies en même temps (c'est un ET). Pour un OU, additionnez deux SOMME.SI.ENS : une pour Dakar, une pour Thiès.", "Every SUMIFS condition must be true at the same time (it's an AND). For an OR, add two SUMIFS together: one for Dakar, one for Thiès."],
        solution: ["=SOMME.SI.ENS(D2:D11;A2:A11;\"Dakar\";B2:B11;\"Café\")+SOMME.SI.ENS(D2:D11;A2:A11;\"Thiès\";B2:B11;\"Café\")", "=SUMIFS(D2:D11,A2:A11,\"Dakar\",B2:B11,\"Coffee\")+SUMIFS(D2:D11,A2:A11,\"Thiès\",B2:B11,\"Coffee\")"],
        mustUse: "SUMIFS",
        bonus: true,
        probes: [{ A3: "Thiès", B3: ["Café", "Coffee"] }]
      }
    ]
  },
  VLOOKUP: {
    result: "G2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Code", "Code"], ["Produit", "Product"], ["Prix (€)", "Price (€)"], ["Stock", "Stock"], null, ["Code cherché", "Code to find"]],
      ["P-101", ["Cahier", "Notebook"], 1.5, 120, null, "P-104"],
      ["P-102", ["Stylo bleu", "Blue pen"], 0.8, 300],
      ["P-103", ["Classeur", "Binder"], 3.2, 45],
      ["P-104", ["Calculatrice", "Calculator"], 12.9, 18],
      ["P-105", ["Agrafeuse", "Stapler"], 6.5, 0],
      ["P-106", ["Règle", "Ruler"], 1.2, 75],
      ["P-107", ["Surligneur", "Highlighter"], 1.1, 160],
      ["P-108", ["Clé USB", "USB stick"], 9.9, 32]
    ],
    challenges: [
      {
        task: ["Affichez le prix du produit dont le code est en F2.", "Show the price of the product whose code is in F2."],
        hint: ["RECHERCHEV(F2; A2:D9; 3; FAUX) : on cherche F2 dans la première colonne du tableau, et on renvoie la 3e colonne (le prix). FAUX demande une correspondance exacte : sans lui, un code absent renverrait le prix d'un code voisin.", "VLOOKUP(F2, A2:D9, 3, FALSE): look for F2 in the table's first column, and return the 3rd column (the price). FALSE asks for an exact match: without it, a missing code would return a nearby code's price."],
        solution: ["=RECHERCHEV(F2;A2:D9;3;FAUX)", "=VLOOKUP(F2,A2:D9,3,FALSE)"],
        mustUse: "VLOOKUP",
        probes: [{ F2: "P-102" }, { F2: "P-109" }]
      },
      {
        task: ["Affichez maintenant le stock de ce produit.", "Now show this product's stock."],
        hint: ["Même formule, seul le numéro de colonne change : le stock est la 4e colonne du tableau A2:D9.", "Same formula, only the column number changes: stock is the 4th column of the table A2:D9."],
        solution: ["=RECHERCHEV(F2;A2:D9;4;FAUX)", "=VLOOKUP(F2,A2:D9,4,FALSE)"],
        mustUse: "VLOOKUP",
        probes: [{ F2: "P-105" }, { F2: "P-109" }]
      },
      {
        task: ["Affichez le nom du produit.", "Show the product's name."],
        hint: ["Le numéro de colonne se compte depuis la première colonne du tableau (A = 1), pas depuis la colonne A de la feuille.", "The column number counts from the table's first column (A = 1), not from the sheet's column A."],
        solution: ["=RECHERCHEV(F2;A2:D9;2;FAUX)", "=VLOOKUP(F2,A2:D9,2,FALSE)"],
        mustUse: "VLOOKUP",
        probes: [{ F2: "P-108" }, { F2: "P-109" }]
      },
      {
        task: ["Affichez le nom du produit, ou « Inconnu » si le code n'existe pas (au lieu de #N/A).", "Show the product's name, or \"Unknown\" if the code doesn't exist (instead of #N/A)."],
        hint: ["Entourez votre RECHERCHEV de SIERREUR(…; \"Inconnu\") : si la recherche échoue, c'est « Inconnu » qui s'affiche. Essayez de taper P-110 en F2.", "Wrap your VLOOKUP in IFERROR(…, \"Unknown\"): if the lookup fails, \"Unknown\" shows instead. Try typing P-110 in F2."],
        solution: ["=SIERREUR(RECHERCHEV(F2;A2:D9;2;FAUX);\"Inconnu\")", "=IFERROR(VLOOKUP(F2,A2:D9,2,FALSE),\"Unknown\")"],
        mustUse: "VLOOKUP",
        probes: [{ F2: "P-110" }, { F2: "P-101" }]
      }
    ]
  },
  XLOOKUP: {
    result: "G2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Matricule", "Staff ID"], ["Nom", "Name"], ["Service", "Department"], ["Poste tél.", "Phone ext."], null, ["Nom cherché", "Name to find"]],
      ["1001", "Awa Ndiaye", ["Formation", "Training"], 214, null, "Kofi Mensah"],
      ["1002", "Kofi Mensah", ["Finances", "Finance"], 108],
      ["1003", "Mariam Traoré", ["Communication", "Communications"], 305],
      ["1004", "Ibrahima Sow", ["Formation", "Training"], 217],
      ["1005", "Aïcha Koné", ["Direction", "Management"], 101],
      ["1006", "Yao Kouassi", ["Finances", "Finance"], 112],
      ["1007", "Fatou Diallo", ["Communication", "Communications"], 309]
    ],
    challenges: [
      {
        task: ["Affichez le poste téléphonique de la personne dont le nom est en F2.", "Show the phone extension of the person whose name is in F2."],
        hint: ["RECHERCHEX(ce qu'on cherche; où on le cherche; ce qu'on renvoie) : RECHERCHEX(F2; B2:B8; D2:D8). Pas de numéro de colonne à compter, et la correspondance est exacte par défaut.", "XLOOKUP(what to find, where to look, what to return): XLOOKUP(F2, B2:B8, D2:D8). No column number to count, and the match is exact by default."],
        solution: ["=RECHERCHEX(F2;B2:B8;D2:D8)", "=XLOOKUP(F2,B2:B8,D2:D8)"],
        mustUse: "XLOOKUP",
        probes: [{ F2: "Aïcha Koné" }, { F2: "Jean Dupont" }]
      },
      {
        task: ["Affichez son matricule, qui se trouve à gauche du nom.", "Show their staff ID, which sits to the left of the name."],
        hint: ["RECHERCHEV ne sait pas renvoyer une colonne située à gauche. RECHERCHEX, si : il suffit de donner A2:A8 comme tableau renvoyé.", "VLOOKUP can't return a column to the left. XLOOKUP can: just give A2:A8 as the return array."],
        solution: ["=RECHERCHEX(F2;B2:B8;A2:A8)", "=XLOOKUP(F2,B2:B8,A2:A8)"],
        mustUse: "XLOOKUP",
        probes: [{ F2: "Fatou Diallo" }]
      },
      {
        task: ["Affichez son service, ou « Introuvable » si le nom n'est pas dans la liste.", "Show their department, or \"Not found\" if the name isn't in the list."],
        hint: ["Pas besoin de SIERREUR : le 4e argument de RECHERCHEX est justement la valeur à afficher si rien n'est trouvé.", "No need for IFERROR: XLOOKUP's 4th argument is precisely the value to show when nothing is found."],
        solution: ["=RECHERCHEX(F2;B2:B8;C2:C8;\"Introuvable\")", "=XLOOKUP(F2,B2:B8,C2:C8,\"Not found\")"],
        mustUse: "XLOOKUP",
        probes: [{ F2: "Jean Dupont" }, { F2: "Yao Kouassi" }]
      },
      {
        task: ["Qui est la dernière personne du service Formation dans la liste ?", "Who is the last person from the Training department in the list?"],
        hint: ["On cherche \"Formation\" dans C2:C8 et on renvoie B2:B8. Le 6e argument, le mode de recherche, vaut -1 pour partir du bas. Les arguments 4 et 5 peuvent rester vides : RECHERCHEX(…; …; …; ; ; -1).", "Look for \"Training\" in C2:C8 and return B2:B8. The 6th argument, the search mode, is -1 to start from the bottom. Arguments 4 and 5 can stay empty: XLOOKUP(…, …, …, , , -1)."],
        solution: ["=RECHERCHEX(\"Formation\";C2:C8;B2:B8;;;-1)", "=XLOOKUP(\"Training\",C2:C8,B2:B8,,,-1)"],
        mustUse: "XLOOKUP"
      },
      {
        task: ["Affichez le poste de la première personne dont le nom commence par « Ya ».", "Show the extension of the first person whose name starts with \"Ya\"."],
        hint: ["Avec le mode de correspondance 2 (5e argument), RECHERCHEX accepte les jokers : \"Ya*\" veut dire « commence par Ya ».", "With match mode 2 (5th argument), XLOOKUP accepts wildcards: \"Ya*\" means \"starts with Ya\"."],
        solution: ["=RECHERCHEX(\"Ya*\";B2:B8;D2:D8;;2)", "=XLOOKUP(\"Ya*\",B2:B8,D2:D8,,2)"],
        mustUse: "XLOOKUP",
        bonus: true
      }
    ]
  },
  MATCH: {
    result: "E2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Participant", "Participant"], ["Score", "Score"], null, ["Nom cherché", "Name to find"]],
      ["Awa", 78, null, "Kofi"],
      ["Moussa", 64],
      ["Komi", 91],
      ["Fatou", 85],
      ["Kofi", 72],
      ["Mariama", 95],
      ["Yao", 58],
      ["Aïcha", 81]
    ],
    challenges: [
      {
        task: ["À quelle position se trouve, dans la liste, la personne dont le nom est en D2 ?", "At what position in the list is the person whose name is in D2?"],
        hint: ["EQUIV(D2; A2:A9; 0) renvoie un numéro : 1 pour la première ligne de la plage, 2 pour la deuxième… Le 0 final demande une correspondance exacte. Sans lui, EQUIV suppose une liste triée et peut renvoyer une mauvaise position.", "MATCH(D2, A2:A9, 0) returns a number: 1 for the range's first row, 2 for the second… The final 0 asks for an exact match. Without it, MATCH assumes a sorted list and can return a wrong position."],
        solution: ["=EQUIV(D2;A2:A9;0)", "=MATCH(D2,A2:A9,0)"],
        mustUse: "MATCH",
        probes: [{ D2: "Yao" }, { D2: "Jean" }]
      },
      {
        task: ["À quelle position se trouve le meilleur score ?", "At what position is the best score?"],
        hint: ["La valeur cherchée peut être un calcul : MAX(B2:B9) donne le meilleur score, et EQUIV dit où il se trouve.", "The value to find can be a calculation: MAX(B2:B9) gives the best score, and MATCH tells where it is."],
        solution: ["=EQUIV(MAX(B2:B9);B2:B9;0)", "=MATCH(MAX(B2:B9),B2:B9,0)"],
        mustUse: "MATCH",
        probes: [{ B4: 99 }]
      },
      {
        task: ["À quelle position se trouve le premier prénom qui commence par « K » ?", "At what position is the first name starting with \"K\"?"],
        hint: ["En correspondance exacte (0), EQUIV accepte les jokers : \"K*\" veut dire « commence par K ».", "With an exact match (0), MATCH accepts wildcards: \"K*\" means \"starts with K\"."],
        solution: ["=EQUIV(\"K*\";A2:A9;0)", "=MATCH(\"K*\",A2:A9,0)"],
        mustUse: "MATCH",
        probes: [{ A4: "Ibrahima" }]
      },
      {
        task: ["Le nom en D2 est-il dans la liste ? Affichez « Oui » ou « Non ».", "Is the name in D2 in the list? Show \"Yes\" or \"No\"."],
        hint: ["Si le nom est trouvé, EQUIV renvoie un nombre ; sinon, l'erreur #N/A. ESTNUM(…) transforme ça en VRAI ou FAUX, et SI affiche le texte.", "If the name is found, MATCH returns a number; otherwise, the #N/A error. ISNUMBER(…) turns that into TRUE or FALSE, and IF shows the text."],
        solution: ["=SI(ESTNUM(EQUIV(D2;A2:A9;0));\"Oui\";\"Non\")", "=IF(ISNUMBER(MATCH(D2,A2:A9,0)),\"Yes\",\"No\")"],
        mustUse: "MATCH",
        bonus: true,
        probes: [{ D2: "Jean" }, { D2: "Awa" }]
      }
    ]
  },
  INDEX: {
    result: "G2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Produit", "Product"], ["Janv.", "Jan"], ["Févr.", "Feb"], ["Mars", "Mar"], ["Produit ?", "Product?"], ["Mois ?", "Month?"]],
      [["Café", "Coffee"], 120, 135, 150, ["Thé", "Tea"], ["Févr.", "Feb"]],
      [["Thé", "Tea"], 80, 95, 70],
      [["Chocolat", "Chocolate"], 60, 55, 90],
      [["Jus", "Juice"], 40, 70, 85],
      [["Eau", "Water"], 200, 180, 210],
      [["Biscuits", "Biscuits"], 75, 60, 65]
    ],
    challenges: [
      {
        task: ["Affichez la 3e valeur de la colonne de janvier (B2:B7).", "Show the 3rd value in the January column (B2:B7)."],
        hint: ["INDEX(plage; n) renvoie la n-ième cellule de la plage : INDEX(B2:B7; 3). On compte depuis le haut de la plage, pas depuis la ligne 1 de la feuille.", "INDEX(range, n) returns the range's n-th cell: INDEX(B2:B7, 3). Count from the top of the range, not from the sheet's row 1."],
        solution: ["=INDEX(B2:B7;3)", "=INDEX(B2:B7,3)"],
        mustUse: "INDEX"
      },
      {
        task: ["Affichez les ventes de mars du 4e produit de la liste.", "Show March sales for the 4th product in the list."],
        hint: ["Sur un tableau, INDEX prend une ligne puis une colonne : INDEX(B2:D7; 4; 3). Mars est la 3e colonne du tableau B2:D7.", "On a table, INDEX takes a row then a column: INDEX(B2:D7, 4, 3). March is the 3rd column of the table B2:D7."],
        solution: ["=INDEX(B2:D7;4;3)", "=INDEX(B2:D7,4,3)"],
        mustUse: "INDEX"
      },
      {
        task: ["Affichez les ventes de février du produit dont le nom est en E2.", "Show February sales for the product whose name is in E2."],
        hint: ["EQUIV(E2; A2:A7; 0) donne la position du produit. Il suffit de la donner à INDEX comme numéro de ligne : INDEX(C2:C7; EQUIV(…)).", "MATCH(E2, A2:A7, 0) gives the product's position. Just pass it to INDEX as the row number: INDEX(C2:C7, MATCH(…))."],
        solution: ["=INDEX(C2:C7;EQUIV(E2;A2:A7;0))", "=INDEX(C2:C7,MATCH(E2,A2:A7,0))"],
        mustUse: ["INDEX", "MATCH"],
        probes: [{ E2: ["Eau", "Water"] }, { E2: ["Pain", "Bread"] }]
      },
      {
        task: ["Affichez les ventes du produit en E2, pour le mois en F2.", "Show sales of the product in E2, for the month in F2."],
        hint: ["Deux EQUIV : un pour la ligne (le produit, dans A2:A7), un pour la colonne (le mois, dans les titres B1:D1). INDEX(B2:D7; EQUIV(…); EQUIV(…)).", "Two MATCHes: one for the row (the product, in A2:A7), one for the column (the month, in the headers B1:D1). INDEX(B2:D7, MATCH(…), MATCH(…))."],
        solution: ["=INDEX(B2:D7;EQUIV(E2;A2:A7;0);EQUIV(F2;B1:D1;0))", "=INDEX(B2:D7,MATCH(E2,A2:A7,0),MATCH(F2,B1:D1,0))"],
        mustUse: ["INDEX", "MATCH"],
        probes: [{ F2: ["Mars", "Mar"] }, { E2: ["Eau", "Water"], F2: ["Janv.", "Jan"] }]
      },
      {
        task: ["Quel produit a le plus vendu en mars ?", "Which product sold the most in March?"],
        hint: ["EQUIV(MAX(D2:D7); D2:D7; 0) trouve la ligne du maximum, et INDEX(A2:A7; …) renvoie le nom qui est sur cette ligne, même s'il est à gauche.", "MATCH(MAX(D2:D7), D2:D7, 0) finds the row of the maximum, and INDEX(A2:A7, …) returns the name on that row, even though it sits to the left."],
        solution: ["=INDEX(A2:A7;EQUIV(MAX(D2:D7);D2:D7;0))", "=INDEX(A2:A7,MATCH(MAX(D2:D7),D2:D7,0))"],
        mustUse: ["INDEX", "MATCH"],
        bonus: true,
        probes: [{ D3: 300 }]
      }
    ]
  },
  COUNTIFS: {
    result: "G2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Ville", "City"], ["Atelier", "Workshop"], ["Âge", "Age"], ["Certificat", "Certificate"], null, ["Âge minimum", "Minimum age"]],
      ["Dakar", "Excel", 24, ["Oui", "Yes"], null, 30],
      ["Thiès", "Word", 31, ["Non", "No"]],
      ["Dakar", "Word", 45, ["Oui", "Yes"]],
      ["Ziguinchor", "Excel", 19, ["Oui", "Yes"]],
      ["Dakar", "Excel", 38, ["Non", "No"]],
      ["Thiès", "Excel", 27, ["Oui", "Yes"]],
      ["Ziguinchor", "Word", 52, ["Non", "No"]],
      ["Dakar", "Excel", 30, ["Oui", "Yes"]],
      ["Thiès", "Excel", 41, ["Non", "No"]],
      ["Ziguinchor", "Excel", 23, ["Oui", "Yes"]]
    ],
    challenges: [
      {
        task: ["Combien de participants de Dakar ont suivi l'atelier Excel ?", "How many participants from Dakar took the Excel workshop?"],
        hint: ["NB.SI.ENS prend des paires plage + critère, autant qu'il faut : A2:A11;\"Dakar\" pour la ville, puis B2:B11;\"Excel\" pour l'atelier. Une ligne n'est comptée que si toutes les conditions sont vraies.", "COUNTIFS takes range + criterion pairs, as many as you need: A2:A11,\"Dakar\" for the city, then B2:B11,\"Excel\" for the workshop. A row only counts if every condition is true."],
        solution: ["=NB.SI.ENS(A2:A11;\"Dakar\";B2:B11;\"Excel\")", "=COUNTIFS(A2:A11,\"Dakar\",B2:B11,\"Excel\")"],
        mustUse: "COUNTIFS",
        probes: [{ B4: "Excel" }]
      },
      {
        task: ["Combien de participants de l'atelier Excel ont obtenu leur certificat ?", "How many Excel workshop participants earned their certificate?"],
        hint: ["Deux conditions : l'atelier (B2:B11) vaut \"Excel\", et le certificat (D2:D11) vaut \"Oui\".", "Two conditions: the workshop (B2:B11) is \"Excel\", and the certificate (D2:D11) is \"Yes\"."],
        solution: ["=NB.SI.ENS(B2:B11;\"Excel\";D2:D11;\"Oui\")", "=COUNTIFS(B2:B11,\"Excel\",D2:D11,\"Yes\")"],
        mustUse: "COUNTIFS"
      },
      {
        task: ["Combien de participants de l'atelier Excel ont moins de 30 ans ?", "How many Excel workshop participants are under 30?"],
        hint: ["Pour l'âge, le critère est une comparaison entre guillemets : \"<30\". Attention, \"<=30\" compterait aussi la personne qui a tout juste 30 ans.", "For the age, the criterion is a comparison in quotes: \"<30\". Careful, \"<=30\" would also count the person who is exactly 30."],
        solution: ["=NB.SI.ENS(B2:B11;\"Excel\";C2:C11;\"<30\")", "=COUNTIFS(B2:B11,\"Excel\",C2:C11,\"<30\")"],
        mustUse: "COUNTIFS"
      },
      {
        task: ["Combien de participants ont au moins l'âge indiqué en F2 ?", "How many participants are at least the age shown in F2?"],
        hint: ["Le piège classique : \">=F2\" cherche le texte « F2 », pas la valeur de la cellule. Il faut coller l'opérateur à la cellule avec & : \">=\"&F2.", "The classic trap: \">=F2\" looks for the text \"F2\", not the cell's value. Glue the operator to the cell with &: \">=\"&F2."],
        solution: ["=NB.SI.ENS(C2:C11;\">=\"&F2)", "=COUNTIFS(C2:C11,\">=\"&F2)"],
        mustUse: "COUNTIFS",
        probes: [{ F2: 40 }, { F2: 20 }]
      },
      {
        task: ["Combien de participants certifiés viennent d'une autre ville que Dakar ?", "How many certified participants come from a city other than Dakar?"],
        hint: ["« Différent de » s'écrit <> collé devant le texte : \"<>Dakar\". Ajoutez la condition sur le certificat.", "\"Not equal to\" is written <> right before the text: \"<>Dakar\". Add the certificate condition."],
        solution: ["=NB.SI.ENS(A2:A11;\"<>Dakar\";D2:D11;\"Oui\")", "=COUNTIFS(A2:A11,\"<>Dakar\",D2:D11,\"Yes\")"],
        mustUse: "COUNTIFS",
        bonus: true,
        probes: [{ A2: "Thiès" }]
      }
    ]
  },
  AVERAGEIF: {
    result: "E2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Participant", "Participant"], ["Session", "Session"], ["Note /20", "Score /20"]],
      ["Aminata", ["Matin", "Morning"], 14],
      ["Ibrahima", ["Après-midi", "Afternoon"], 9],
      ["Fatou", ["Matin", "Morning"], 16],
      ["Cheikh", ["Après-midi", "Afternoon"], 0],
      ["Mariama", ["Matin", "Morning"], 11],
      ["Ousmane", ["Après-midi", "Afternoon"], 12],
      ["Khady", ["Matin", "Morning"], 7],
      ["Babacar", ["Après-midi", "Afternoon"], 15]
    ],
    challenges: [
      {
        task: ["Quelle est la note moyenne de la session du matin ?", "What is the average score of the morning session?"],
        hint: ["Même ordre que SOMME.SI : la plage testée (B2:B9), le critère \"Matin\", puis la plage à moyenner (C2:C9).", "Same order as SUMIF: the tested range (B2:B9), the criterion \"Morning\", then the range to average (C2:C9)."],
        solution: ["=MOYENNE.SI(B2:B9;\"Matin\";C2:C9)", "=AVERAGEIF(B2:B9,\"Morning\",C2:C9)"],
        mustUse: "AVERAGEIF"
      },
      {
        task: ["Quelle est la moyenne des participants admis, c'est-à-dire ceux qui ont au moins 10 ?", "What is the average of the participants who passed, meaning those with at least 10?"],
        hint: ["Quand on teste les notes elles-mêmes, deux arguments suffisent : MOYENNE.SI(C2:C9;\">=10\"). La plage testée est aussi celle qu'on moyenne.", "When you test the scores themselves, two arguments are enough: AVERAGEIF(C2:C9,\">=10\"). The tested range is also the one averaged."],
        solution: ["=MOYENNE.SI(C2:C9;\">=10\")", "=AVERAGEIF(C2:C9,\">=10\")"],
        mustUse: "AVERAGEIF",
        probes: [{ C3: 10 }]
      },
      {
        task: ["Cheikh était absent et a reçu 0, ce qui fait baisser la moyenne. Calculez la moyenne de toute la classe sans compter les 0.", "Cheikh was absent and got 0, which drags the average down. Work out the whole class's average without counting the zeros."],
        hint: ["MOYENNE(C2:C9) compte le 0 de Cheikh. Avec MOYENNE.SI, gardez seulement les notes différentes de zéro : \"<>0\".", "AVERAGE(C2:C9) counts Cheikh's 0. With AVERAGEIF, keep only the scores that aren't zero: \"<>0\"."],
        solution: ["=MOYENNE.SI(C2:C9;\"<>0\")", "=AVERAGEIF(C2:C9,\"<>0\")"],
        mustUse: "AVERAGEIF",
        probes: [{ C7: 0 }]
      },
      {
        task: ["Moyenne de la session du soir. Il n'y en a pas encore : affichez « Aucune note » au lieu de #DIV/0!.", "Average of the evening session. There isn't one yet: show \"No scores\" instead of #DIV/0!."],
        hint: ["Sans aucune note à moyenner, MOYENNE.SI divise par zéro. Entourez-la de SIERREUR(…;\"Aucune note\").", "With no score to average, AVERAGEIF divides by zero. Wrap it in IFERROR(…,\"No scores\")."],
        solution: ["=SIERREUR(MOYENNE.SI(B2:B9;\"Soir\";C2:C9);\"Aucune note\")", "=IFERROR(AVERAGEIF(B2:B9,\"Evening\",C2:C9),\"No scores\")"],
        mustUse: ["AVERAGEIF", "IFERROR"],
        bonus: true,
        probes: [{ B2: ["Soir", "Evening"] }]
      }
    ]
  },
  IFERROR: {
    result: "F2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Vendeur", "Seller"], ["Ventes (€)", "Sales (€)"], ["Objectif (€)", "Target (€)"], null, ["Nom cherché", "Name to find"]],
      ["Aminata", 1200, 1000, null, "Fatou"],
      ["Ibrahima", 900, 1200],
      ["Fatou", 1500, 1200],
      ["Cheikh", 600, 800],
      ["Ousmane", 1100, null],
      ["Mariama", 950, 1000]
    ],
    challenges: [
      {
        task: ["Calculez le taux d'atteinte d'Ousmane (ventes ÷ objectif). Son objectif n'est pas encore fixé : affichez 0 au lieu de #DIV/0!.", "Work out Ousmane's achievement rate (sales ÷ target). His target isn't set yet: show 0 instead of #DIV/0!."],
        hint: ["Tapez d'abord =B6/C6 pour voir l'erreur. Puis entourez le calcul : SIERREUR(B6/C6;0). Si le calcul marche, SIERREUR renvoie son résultat ; sinon, elle renvoie 0.", "First type =B6/C6 to see the error. Then wrap the calculation: IFERROR(B6/C6,0). If the calculation works, IFERROR returns its result; otherwise it returns 0."],
        solution: ["=SIERREUR(B6/C6;0)", "=IFERROR(B6/C6,0)"],
        mustUse: "IFERROR",
        probes: [{ C6: 1000 }]
      },
      {
        task: ["Même calcul, mais affichez le texte « À fixer » quand l'objectif manque.", "Same calculation, but show the text \"To be set\" when the target is missing."],
        hint: ["Le 2e argument de SIERREUR peut être un texte, entre guillemets : \"À fixer\".", "IFERROR's 2nd argument can be text, in quotes: \"To be set\"."],
        solution: ["=SIERREUR(B6/C6;\"À fixer\")", "=IFERROR(B6/C6,\"To be set\")"],
        mustUse: "IFERROR",
        probes: [{ C6: 1000 }]
      },
      {
        task: ["Affichez les ventes de la personne dont le nom est en E2, ou « Inconnu » si ce nom n'est pas dans la liste.", "Show the sales of the person whose name is in E2, or \"Unknown\" if that name isn't in the list."],
        hint: ["RECHERCHEV(E2;A2:C7;2;FAUX) trouve les ventes, mais renvoie #N/A pour un nom absent. Entourez-la de SIERREUR(…;\"Inconnu\"). Essayez de taper Moussa en E2.", "VLOOKUP(E2,A2:C7,2,FALSE) finds the sales, but returns #N/A for a missing name. Wrap it in IFERROR(…,\"Unknown\"). Try typing Moussa in E2."],
        solution: ["=SIERREUR(RECHERCHEV(E2;A2:C7;2;FAUX);\"Inconnu\")", "=IFERROR(VLOOKUP(E2,A2:C7,2,FALSE),\"Unknown\")"],
        mustUse: ["IFERROR", "VLOOKUP"],
        probes: [{ E2: "Moussa" }, { E2: "Cheikh" }]
      },
      {
        task: ["Calculez le taux d'atteinte de la personne en E2. Affichez 0 si le nom est introuvable OU si son objectif manque.", "Work out the achievement rate of the person in E2. Show 0 if the name can't be found OR if their target is missing."],
        hint: ["Divisez deux RECHERCHEV (colonne 2 par colonne 3), puis entourez le tout d'un seul SIERREUR : il attrape aussi bien le #N/A que le #DIV/0!.", "Divide two VLOOKUPs (column 2 by column 3), then wrap the whole thing in a single IFERROR: it catches #N/A and #DIV/0! alike."],
        solution: ["=SIERREUR(RECHERCHEV(E2;A2:C7;2;FAUX)/RECHERCHEV(E2;A2:C7;3;FAUX);0)", "=IFERROR(VLOOKUP(E2,A2:C7,2,FALSE)/VLOOKUP(E2,A2:C7,3,FALSE),0)"],
        mustUse: ["IFERROR", "VLOOKUP"],
        bonus: true,
        probes: [{ E2: "Ousmane" }, { E2: "Moussa" }, { E2: "Cheikh" }]
      }
    ]
  },
  TRIM: {
    result: "C2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Nom saisi", "Name as typed"]],
      ["   Awa Diop"],
      ["Moussa   Ndiaye "],
      ["Fatou  Sall"],
      ["Cheikh\u00A0\u00A0Ba"]
    ],
    challenges: [
      {
        task: ["Le nom en A2 a des espaces en trop au début. Affichez-le propre.", "The name in A2 has extra spaces at the start. Show it clean."],
        hint: ["SUPPRESPACE(A2) retire les espaces au début et à la fin, et réduit les espaces en double à une seule.", "TRIM(A2) removes the spaces at the start and end, and cuts double spaces down to one."],
        solution: ["=SUPPRESPACE(A2)", "=TRIM(A2)"],
        mustUse: "TRIM",
        probes: [{ A2: "Ibrahima   Faye  " }]
      },
      {
        task: ["Combien d'espaces en trop le nom en A3 contient-il ?", "How many extra spaces does the name in A3 contain?"],
        hint: ["NBCAR compte les caractères. Comparez la longueur du nom tel quel et celle du nom nettoyé : NBCAR(A3)-NBCAR(SUPPRESPACE(A3)).", "LEN counts the characters. Compare the length of the name as it is and of the cleaned name: LEN(A3)-LEN(TRIM(A3))."],
        solution: ["=NBCAR(A3)-NBCAR(SUPPRESPACE(A3))", "=LEN(A3)-LEN(TRIM(A3))"],
        mustUse: ["TRIM", "LEN"],
        probes: [{ A3: "  Awa Ba" }]
      },
      {
        task: ["Le nom en A4 est-il propre ? Affichez « OK » ou « À nettoyer ».", "Is the name in A4 clean? Show \"OK\" or \"Needs cleaning\"."],
        hint: ["Un nom est propre s'il ne change pas quand on le nettoie : SI(A4=SUPPRESPACE(A4);\"OK\";\"À nettoyer\").", "A name is clean if cleaning it changes nothing: IF(A4=TRIM(A4),\"OK\",\"Needs cleaning\")."],
        solution: ["=SI(A4=SUPPRESPACE(A4);\"OK\";\"À nettoyer\")", "=IF(A4=TRIM(A4),\"OK\",\"Needs cleaning\")"],
        mustUse: ["TRIM", "IF"],
        probes: [{ A4: "Fatou Sall" }]
      },
      {
        task: ["A5 vient d'une page web : SUPPRESPACE n'y change rien ! Ses espaces sont des espaces insécables (CAR(160)). Affichez « Cheikh Ba » propre.", "A5 comes from a web page: TRIM does nothing to it! Its spaces are non-breaking spaces (CHAR(160)). Show a clean \"Cheikh Ba\"."],
        hint: ["SUPPRESPACE ne connaît que l'espace ordinaire. Remplacez d'abord les espaces insécables par des espaces ordinaires avec SUBSTITUE(A5;CAR(160);\" \"), puis nettoyez le résultat avec SUPPRESPACE.", "TRIM only knows the ordinary space. First replace the non-breaking spaces with ordinary ones using SUBSTITUTE(A5,CHAR(160),\" \"), then clean the result with TRIM."],
        solution: ["=SUPPRESPACE(SUBSTITUE(A5;CAR(160);\" \"))", "=TRIM(SUBSTITUTE(A5,CHAR(160),\" \"))"],
        mustUse: ["TRIM", "SUBSTITUTE"],
        bonus: true,
        probes: [{ A5: "Awa\u00A0\u00A0Diop\u00A0" }]
      }
    ]
  },
  PROPER: {
    result: "D2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Prénom", "First name"], ["Nom", "Last name"]],
      ["aminata", "DIOP"],
      ["JEAN-PIERRE", "mendy"],
      ["fatou ", "  sall"],
      ["ibrahima", "N'DIAYE"]
    ],
    challenges: [
      {
        task: ["Mettez le prénom en A2 au bon format : une majuscule au début, le reste en minuscules.", "Put the first name in A2 in the right format: a capital letter first, the rest in lowercase."],
        hint: ["NOMPROPRE(A2) met une majuscule au début de chaque mot et des minuscules partout ailleurs.", "PROPER(A2) capitalizes the start of each word and puts lowercase everywhere else."],
        solution: ["=NOMPROPRE(A2)", "=PROPER(A2)"],
        mustUse: "PROPER",
        probes: [{ A2: "mOUSSA" }]
      },
      {
        task: ["Réunissez le prénom et le nom de la ligne 2, au bon format : « Aminata Diop ».", "Put the first and last names of row 2 together, in the right format: \"Aminata Diop\"."],
        hint: ["Collez les deux avec une espace au milieu, A2&\" \"&B2, puis passez le tout dans NOMPROPRE.", "Join the two with a space in between, A2&\" \"&B2, then run the whole thing through PROPER."],
        solution: ["=NOMPROPRE(A2&\" \"&B2)", "=PROPER(A2&\" \"&B2)"],
        mustUse: "PROPER",
        probes: [{ A2: "JEAN-PIERRE", B2: "mendy" }]
      },
      {
        task: ["Pour un badge : le prénom au bon format, puis le NOM en majuscules, « Aminata DIOP ».", "For a name badge: the first name in the right format, then the LAST NAME in capitals, \"Aminata DIOP\"."],
        hint: ["Deux fonctions, une par morceau : NOMPROPRE(A2) pour le prénom, MAJUSCULE(B2) pour le nom, reliés par &\" \"&.", "Two functions, one per piece: PROPER(A2) for the first name, UPPER(B2) for the last name, joined with &\" \"&."],
        solution: ["=NOMPROPRE(A2)&\" \"&MAJUSCULE(B2)", "=PROPER(A2)&\" \"&UPPER(B2)"],
        mustUse: ["PROPER", "UPPER"],
        probes: [{ B2: "ndiaye" }]
      },
      {
        task: ["La ligne 4 a des espaces en trop. Affichez « Fatou Sall », propre et au bon format.", "Row 4 has extra spaces. Show \"Fatou Sall\", clean and in the right format."],
        hint: ["Réunissez A4 et B4, retirez les espaces en trop avec SUPPRESPACE, puis appliquez NOMPROPRE.", "Join A4 and B4, remove the extra spaces with TRIM, then apply PROPER."],
        solution: ["=NOMPROPRE(SUPPRESPACE(A4&\" \"&B4))", "=PROPER(TRIM(A4&\" \"&B4))"],
        mustUse: ["PROPER", "TRIM"],
        bonus: true,
        probes: [{ A4: " awa ", B4: "BA" }]
      }
    ]
  },
  LEFT: {
    result: "C2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Code dossier", "File code"]],
      ["DKR-0142"],
      ["THS-0087"],
      ["ZIG-1203"],
      ["SL-0310"]
    ],
    challenges: [
      {
        task: ["Les 3 premières lettres du code en A2 indiquent la ville. Affichez-les.", "The first 3 letters of the code in A2 give the city. Show them."],
        hint: ["GAUCHE(A2;3) prend les 3 premiers caractères en partant de la gauche.", "LEFT(A2,3) takes the first 3 characters, starting from the left."],
        solution: ["=GAUCHE(A2;3)", "=LEFT(A2,3)"],
        mustUse: "LEFT",
        probes: [{ A2: "THS-0087" }]
      },
      {
        task: ["Affichez maintenant les 4 chiffres à la fin du code en A2.", "Now show the 4 digits at the end of the code in A2."],
        hint: ["DROITE marche comme GAUCHE, mais part de la fin : DROITE(A2;4).", "RIGHT works like LEFT, but starts from the end: RIGHT(A2,4)."],
        solution: ["=DROITE(A2;4)", "=RIGHT(A2,4)"],
        mustUse: "RIGHT",
        probes: [{ A2: "ZIG-1203" }]
      },
      {
        task: ["Le préfixe n'a pas toujours 3 lettres (regardez A5). Affichez tout ce qui est avant le tiret, pour le code en A2.", "The prefix doesn't always have 3 letters (look at A5). Show everything before the dash, for the code in A2."],
        hint: ["TROUVE(\"-\";A2) donne la position du tiret (4 pour DKR-0142). Le préfixe a donc une lettre de moins : GAUCHE(A2;TROUVE(\"-\";A2)-1).", "FIND(\"-\",A2) gives the dash's position (4 for DKR-0142). So the prefix has one letter less: LEFT(A2,FIND(\"-\",A2)-1)."],
        solution: ["=GAUCHE(A2;TROUVE(\"-\";A2)-1)", "=LEFT(A2,FIND(\"-\",A2)-1)"],
        mustUse: ["LEFT", "FIND"],
        probes: [{ A2: "SL-0310" }]
      },
      {
        task: ["Les 4 chiffres de la fin sont du texte (« 0142 »). Transformez-les en vrai nombre : 142.", "The last 4 digits are text (\"0142\"). Turn them into a real number: 142."],
        hint: ["GAUCHE et DROITE renvoient toujours du texte. CNUM le transforme en nombre : CNUM(DROITE(A2;4)).", "LEFT and RIGHT always return text. VALUE turns it into a number: VALUE(RIGHT(A2,4))."],
        solution: ["=CNUM(DROITE(A2;4))", "=VALUE(RIGHT(A2,4))"],
        mustUse: "RIGHT",
        bonus: true,
        probes: [{ A2: "ZIG-1203" }]
      }
    ]
  },
  MID: {
    result: "D2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Matricule", "ID number"], ["E-mail", "Email"]],
      ["2026DKR0142", "awa.diop@exemple.sn"],
      ["2025THS0087", "moussa.ndiaye@mail.com"],
      ["2026ZIG1203", "f.sall@ecole.edu.sn"]
    ],
    challenges: [
      {
        task: ["Le code ville est au milieu du matricule en A2, du 5e au 7e caractère. Affichez-le.", "The city code sits in the middle of the ID number in A2, from the 5th to the 7th character. Show it."],
        hint: ["STXT(texte; départ; nombre) : on part du 5e caractère et on en prend 3, STXT(A2;5;3).", "MID(text, start, count): start at the 5th character and take 3, MID(A2,5,3)."],
        solution: ["=STXT(A2;5;3)", "=MID(A2,5,3)"],
        mustUse: "MID",
        probes: [{ A2: "2025THS0087" }]
      },
      {
        task: ["Affichez le domaine de l'e-mail en B2 : tout ce qui suit le @.", "Show the domain of the email in B2: everything after the @."],
        hint: ["Le domaine commence juste après le @, donc à TROUVE(\"@\";B2)+1. Pour le nombre de caractères, un grand nombre comme 100 suffit : STXT s'arrête à la fin du texte.", "The domain starts right after the @, so at FIND(\"@\",B2)+1. For the number of characters, a large number like 100 will do: MID stops at the end of the text."],
        solution: ["=STXT(B2;TROUVE(\"@\";B2)+1;100)", "=MID(B2,FIND(\"@\",B2)+1,100)"],
        mustUse: ["MID", "FIND"],
        probes: [{ B2: "f.sall@ecole.edu.sn" }]
      },
      {
        task: ["Affichez le nom de famille caché dans l'e-mail en B2 : entre le point et le @.", "Show the last name hidden in the email in B2: between the dot and the @."],
        hint: ["Le nom commence après le point : TROUVE(\".\";B2)+1. Sa longueur, c'est l'écart entre le @ et le point, moins 1 : TROUVE(\"@\";B2)-TROUVE(\".\";B2)-1.", "The name starts after the dot: FIND(\".\",B2)+1. Its length is the gap between the @ and the dot, minus 1: FIND(\"@\",B2)-FIND(\".\",B2)-1."],
        solution: ["=STXT(B2;TROUVE(\".\";B2)+1;TROUVE(\"@\";B2)-TROUVE(\".\";B2)-1)", "=MID(B2,FIND(\".\",B2)+1,FIND(\"@\",B2)-FIND(\".\",B2)-1)"],
        mustUse: ["MID", "FIND"],
        probes: [{ B2: "moussa.ndiaye@mail.com" }, { B2: "f.sall@ecole.edu.sn" }]
      },
      {
        task: ["Même nom de famille, mais avec TEXTE.APRES et TEXTE.AVANT (Excel 2024 et Microsoft 365) : plus besoin de compter.", "Same last name, but with TEXTAFTER and TEXTBEFORE (Excel 2024 and Microsoft 365): no more counting."],
        hint: ["TEXTE.APRES(B2;\".\") garde ce qui suit le premier point. Dans ce résultat, TEXTE.AVANT(…;\"@\") garde ce qui précède le @.", "TEXTAFTER(B2,\".\") keeps what follows the first dot. In that result, TEXTBEFORE(…,\"@\") keeps what comes before the @."],
        solution: ["=TEXTE.AVANT(TEXTE.APRES(B2;\".\");\"@\")", "=TEXTBEFORE(TEXTAFTER(B2,\".\"),\"@\")"],
        mustUse: ["TEXTAFTER", "TEXTBEFORE"],
        bonus: true,
        probes: [{ B2: "moussa.ndiaye@mail.com" }]
      }
    ]
  },
  SUBSTITUTE: {
    result: "D2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Téléphone", "Phone"], ["Montant saisi", "Amount as typed"]],
      ["77 123 45 67", "1250 FCFA"],
      ["+221 76-555-12-34", "300 FCFA"],
      ["70.987.65.43", "15000 FCFA"]
    ],
    challenges: [
      {
        task: ["Retirez toutes les espaces du numéro en A2.", "Remove every space from the number in A2."],
        hint: ["SUBSTITUE(texte; ancien; nouveau) : on remplace \" \" par \"\" (rien du tout), SUBSTITUE(A2;\" \";\"\").", "SUBSTITUTE(text, old, new): replace \" \" with \"\" (nothing at all), SUBSTITUTE(A2,\" \",\"\")."],
        solution: ["=SUBSTITUE(A2;\" \";\"\")", "=SUBSTITUTE(A2,\" \",\"\")"],
        mustUse: "SUBSTITUTE",
        probes: [{ A2: "76 555 12 34" }]
      },
      {
        task: ["Le numéro en A3 utilise des tirets : remplacez-les par des espaces.", "The number in A3 uses dashes: replace them with spaces."],
        hint: ["Même fonction : l'ancien texte est \"-\", le nouveau \" \".", "Same function: the old text is \"-\", the new one \" \"."],
        solution: ["=SUBSTITUE(A3;\"-\";\" \")", "=SUBSTITUTE(A3,\"-\",\" \")"],
        mustUse: "SUBSTITUTE",
        probes: [{ A3: "70-987-65-43" }]
      },
      {
        task: ["Combien d'espaces le numéro en A2 contient-il ?", "How many spaces does the number in A2 contain?"],
        hint: ["L'astuce classique : la longueur du texte, moins sa longueur une fois les espaces retirées. NBCAR(A2)-NBCAR(SUBSTITUE(A2;\" \";\"\")).", "The classic trick: the text's length, minus its length once the spaces are removed. LEN(A2)-LEN(SUBSTITUTE(A2,\" \",\"\"))."],
        solution: ["=NBCAR(A2)-NBCAR(SUBSTITUE(A2;\" \";\"\"))", "=LEN(A2)-LEN(SUBSTITUTE(A2,\" \",\"\"))"],
        mustUse: ["SUBSTITUTE", "LEN"],
        probes: [{ A2: "77 1234567" }]
      },
      {
        task: ["Le montant en B2 est du texte (« 1250 FCFA ») : impossible de l'additionner. Transformez-le en vrai nombre.", "The amount in B2 is text (\"1250 FCFA\"): it can't be added up. Turn it into a real number."],
        hint: ["Retirez d'abord \" FCFA\" (avec l'espace devant) grâce à SUBSTITUE, puis transformez le reste en nombre avec CNUM.", "First remove \" FCFA\" (with the space in front) using SUBSTITUTE, then turn the rest into a number with VALUE."],
        solution: ["=CNUM(SUBSTITUE(B2;\" FCFA\";\"\"))", "=VALUE(SUBSTITUTE(B2,\" FCFA\",\"\"))"],
        mustUse: "SUBSTITUTE",
        bonus: true,
        probes: [{ B2: "300 FCFA" }]
      }
    ]
  },
  IFNA: {
    result: "G2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Code", "Code"], ["Produit", "Product"], ["Prix (€)", "Price (€)"], null, ["Code cherché", "Code to find"], ["Quantité", "Quantity"]],
      ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-104", 3],
      ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
      ["P-103", ["Classeur", "Binder"], 3.2],
      ["P-104", ["Calculatrice", "Calculator"], 12.5],
      ["P-105", ["Agrafeuse", "Stapler"], ["à définir", "to be set"]],
      ["P-106", ["Règle", "Ruler"], 1.2]
    ],
    challenges: [
      {
        task: ["Affichez le prix du code en E2, ou « Inconnu » si ce code n'existe pas.", "Show the price of the code in E2, or \"Unknown\" if that code doesn't exist."],
        hint: ["SI.NON.DISP s'utilise comme SIERREUR : SI.NON.DISP(RECHERCHEV(E2;A2:C7;3;FAUX);\"Inconnu\"). Essayez P-999 en E2.", "IFNA is used like IFERROR: IFNA(VLOOKUP(E2,A2:C7,3,FALSE),\"Unknown\"). Try P-999 in E2."],
        solution: ["=SI.NON.DISP(RECHERCHEV(E2;A2:C7;3;FAUX);\"Inconnu\")", "=IFNA(VLOOKUP(E2,A2:C7,3,FALSE),\"Unknown\")"],
        mustUse: ["IFNA", "VLOOKUP"],
        probes: [{ E2: "P-999" }, { E2: "P-102" }]
      },
      {
        task: ["Calculez le montant : le prix du code en E2 × la quantité en F2. Un code inconnu donne 0… mais une vraie erreur doit rester visible.", "Work out the amount: the price of the code in E2 × the quantity in F2. An unknown code gives 0… but a real error must stay visible."],
        hint: ["SI.NON.DISP(RECHERCHEV(E2;A2:C7;3;FAUX)*F2;0). Tapez P-105 en E2 : son prix est du texte, le calcul donne #VALEUR!. C'est une vraie erreur à corriger, et SI.NON.DISP la laisse voir, alors que SIERREUR l'aurait cachée derrière un 0.", "IFNA(VLOOKUP(E2,A2:C7,3,FALSE)*F2,0). Type P-105 in E2: its price is text, so the calculation gives #VALUE!. That's a real error to fix, and IFNA lets it show, whereas IFERROR would have hidden it behind a 0."],
        solution: ["=SI.NON.DISP(RECHERCHEV(E2;A2:C7;3;FAUX)*F2;0)", "=IFNA(VLOOKUP(E2,A2:C7,3,FALSE)*F2,0)"],
        mustUse: ["IFNA", "VLOOKUP"],
        probes: [{ E2: "P-999" }, { E2: "P-105" }, { F2: 10 }]
      },
      {
        task: ["Affichez le nom du produit, ou laissez la cellule vide si le code est inconnu.", "Show the product's name, or leave the cell empty if the code is unknown."],
        hint: ["Deux guillemets collés, \"\", forment un texte vide : la cellule a l'air vide.", "Two quotes side by side, \"\", make an empty text: the cell looks empty."],
        solution: ["=SI.NON.DISP(RECHERCHEV(E2;A2:C7;2;FAUX);\"\")", "=IFNA(VLOOKUP(E2,A2:C7,2,FALSE),\"\")"],
        mustUse: ["IFNA", "VLOOKUP"],
        probes: [{ E2: "P-999" }, { E2: "P-106" }]
      },
      {
        task: ["Le prix du code en E2, ou « Inconnu », mais avec RECHERCHEX : plus besoin de SI.NON.DISP.", "The price of the code in E2, or \"Unknown\", but with XLOOKUP: no need for IFNA anymore."],
        hint: ["Le 4e argument de RECHERCHEX dit quoi afficher si la valeur est introuvable : RECHERCHEX(E2;A2:A7;C2:C7;\"Inconnu\").", "XLOOKUP's 4th argument says what to show if the value can't be found: XLOOKUP(E2,A2:A7,C2:C7,\"Unknown\")."],
        solution: ["=RECHERCHEX(E2;A2:A7;C2:C7;\"Inconnu\")", "=XLOOKUP(E2,A2:A7,C2:C7,\"Unknown\")"],
        mustUse: "XLOOKUP",
        bonus: true,
        probes: [{ E2: "P-999" }]
      }
    ]
  },
  ISNUMBER: {
    result: "D2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Montant saisi", "Amount as typed"], ["Commentaire", "Comment"]],
      [1200, ["Livraison urgente", "Urgent delivery"]],
      ["850 €", "RAS"],
      [null, ["Client à rappeler", "Call the client back"]],
      [950, ["Urgent : stock bas", "Urgent: low stock"]],
      ["1500 FCFA", null]
    ],
    challenges: [
      {
        task: ["Le montant en A2 est-il un vrai nombre ? Affichez « Nombre » ou « Texte ».", "Is the amount in A2 a real number? Show \"Number\" or \"Text\"."],
        hint: ["ESTNUM(A2) renvoie VRAI si A2 contient un nombre. Placez-la dans un SI : SI(ESTNUM(A2);\"Nombre\";\"Texte\").", "ISNUMBER(A2) returns TRUE if A2 holds a number. Put it inside an IF: IF(ISNUMBER(A2),\"Number\",\"Text\")."],
        solution: ["=SI(ESTNUM(A2);\"Nombre\";\"Texte\")", "=IF(ISNUMBER(A2),\"Number\",\"Text\")"],
        mustUse: ["ISNUMBER", "IF"],
        probes: [{ A2: "1200 FCFA" }]
      },
      {
        task: ["Calculez la TVA à 18 % du montant en A3, seulement si c'est un nombre. Sinon, affichez « À corriger ».", "Work out 18% VAT on the amount in A3, only if it's a number. Otherwise, show \"To fix\"."],
        hint: ["On vérifie avant de calculer, au lieu de cacher l'erreur après : SI(ESTNUM(A3);A3*0,18;\"À corriger\").", "Check before calculating, instead of hiding the error afterwards: IF(ISNUMBER(A3),A3*0.18,\"To fix\")."],
        solution: ["=SI(ESTNUM(A3);A3*0,18;\"À corriger\")", "=IF(ISNUMBER(A3),A3*0.18,\"To fix\")"],
        mustUse: "ISNUMBER",
        probes: [{ A3: 1000 }]
      },
      {
        task: ["Le commentaire en B2 contient-il le mot « urgent » ? Affichez « Oui » ou « Non ».", "Does the comment in B2 contain the word \"urgent\"? Show \"Yes\" or \"No\"."],
        hint: ["CHERCHE(\"urgent\";B2) donne la position du mot s'il est là, et #VALEUR! sinon. ESTNUM transforme ça en VRAI ou FAUX : SI(ESTNUM(CHERCHE(\"urgent\";B2));\"Oui\";\"Non\").", "SEARCH(\"urgent\",B2) gives the word's position if it's there, and #VALUE! otherwise. ISNUMBER turns that into TRUE or FALSE: IF(ISNUMBER(SEARCH(\"urgent\",B2)),\"Yes\",\"No\")."],
        solution: ["=SI(ESTNUM(CHERCHE(\"urgent\";B2));\"Oui\";\"Non\")", "=IF(ISNUMBER(SEARCH(\"urgent\",B2)),\"Yes\",\"No\")"],
        mustUse: ["ISNUMBER", "SEARCH"],
        probes: [{ B2: "RAS" }, { B2: "URGENT : rappeler" }]
      },
      {
        task: ["Que contient A4 ? Affichez « Vide », « Nombre » ou « Texte ».", "What's in A4? Show \"Empty\", \"Number\" or \"Text\"."],
        hint: ["Testez d'abord le vide avec ESTVIDE, puis le nombre avec ESTNUM, dans deux SI imbriqués.", "Test for empty first with ISBLANK, then for a number with ISNUMBER, in two nested IFs."],
        solution: ["=SI(ESTVIDE(A4);\"Vide\";SI(ESTNUM(A4);\"Nombre\";\"Texte\"))", "=IF(ISBLANK(A4),\"Empty\",IF(ISNUMBER(A4),\"Number\",\"Text\"))"],
        mustUse: ["ISBLANK", "ISNUMBER"],
        bonus: true,
        probes: [{ A4: 950 }, { A4: "abc" }]
      }
    ]
  },
  DATE: {
    result: "F2",
    resultLabel: ["Résultat", "Result"],
    dates: "E",
    rows: [
      [["Élève", "Student"], ["Jour naiss.", "Birth day"], ["Mois naiss.", "Birth month"], ["Année naiss.", "Birth year"], ["Inscrit le", "Enrolled on"]],
      ["Aminata Diop", 14, 3, 2008, "2026-09-02"],
      ["Moussa Ndiaye", 5, 11, 2009, "2026-09-15"],
      ["Fatou Sall", 28, 2, 2008, "2026-10-12"],
      ["Ibrahima Sow", 9, 7, 2009, "2026-11-20"]
    ],
    challenges: [
      {
        task: ["Le jour, le mois et l'année de naissance sont dans trois colonnes. Assemblez la date de naissance d'Aminata (ligne 2) en une vraie date.", "The birth day, month and year are in three columns. Put Aminata's birth date (row 2) together as a real date."],
        hint: ["DATE prend les morceaux dans l'ordre année, mois, jour : DATE(D2;C2;B2).", "DATE takes the parts in the order year, month, day: DATE(D2,C2,B2)."],
        solution: ["=DATE(D2;C2;B2)", "=DATE(D2,C2,B2)"],
        mustUse: "DATE",
        date: true,
        probes: [{ B2: 20, C2: 1, D2: 2009 }]
      },
      {
        task: ["En quel mois Aminata s'est-elle inscrite ? Donnez le numéro du mois de la date E2.", "Which month did Aminata enrol in? Give the month number of the date in E2."],
        hint: ["MOIS(E2) renvoie le mois d'une date, de 1 à 12. ANNEE et JOUR font de même pour l'année et le jour.", "MONTH(E2) returns a date's month, from 1 to 12. YEAR and DAY do the same for the year and the day."],
        solution: ["=MOIS(E2)", "=MONTH(E2)"],
        mustUse: "MONTH",
        probes: [{ E2: "2026-01-15" }]
      },
      {
        task: ["La période d'essai dure 3 mois. Calculez sa date de fin pour Ibrahima (ligne 5) : le même jour, 3 mois après son inscription.", "The trial period lasts 3 months. Work out when it ends for Ibrahima (row 5): the same day, 3 months after enrolling."],
        hint: ["Démontez la date, ajoutez 3 au mois, remontez-la : DATE(ANNEE(E5);MOIS(E5)+3;JOUR(E5)). Un mois 14 passe tout seul en février de l'année suivante.", "Take the date apart, add 3 to the month, put it back together: DATE(YEAR(E5),MONTH(E5)+3,DAY(E5)). A 14th month rolls over to February of the next year on its own."],
        solution: ["=DATE(ANNEE(E5);MOIS(E5)+3;JOUR(E5))", "=DATE(YEAR(E5),MONTH(E5)+3,DAY(E5))"],
        mustUse: ["DATE", "MONTH"],
        date: true,
        probes: [{ E5: "2026-09-02" }]
      },
      {
        task: ["Les factures partent le 1er du mois d'inscription. Quelle est cette date pour Fatou (ligne 4) ?", "Invoices go out on the 1st of the month of enrolment. What's that date for Fatou (row 4)?"],
        hint: ["Gardez l'année et le mois de E4, et mettez 1 comme jour : DATE(ANNEE(E4);MOIS(E4);1).", "Keep the year and month of E4, and use 1 as the day: DATE(YEAR(E4),MONTH(E4),1)."],
        solution: ["=DATE(ANNEE(E4);MOIS(E4);1)", "=DATE(YEAR(E4),MONTH(E4),1)"],
        mustUse: "DATE",
        bonus: true,
        date: true,
        probes: [{ E4: "2027-01-25" }]
      }
    ]
  },
  DATEDIF: {
    result: "E2",
    resultLabel: ["Résultat", "Result"],
    dates: "BCD",
    rows: [
      [["Employé", "Employee"], ["Né(e) le", "Born on"], ["Embauché(e) le", "Hired on"], ["Départ prévu", "Leaves on"]],
      ["Aminata Diop", "1990-05-14", "2015-09-01", "2027-08-31"],
      ["Moussa Ndiaye", "1985-11-30", "2019-02-15", "2027-02-14"],
      ["Awa Fall", "1998-01-08", "2023-06-01", "2026-12-31"],
      ["Cheikh Ba", "2001-07-22", "2024-10-07", "2027-10-06"]
    ],
    challenges: [
      {
        task: ["Combien d'années complètes Aminata aura-t-elle passées dans l'entreprise, de son embauche (C2) à son départ (D2) ?", "How many full years will Aminata have spent at the company, from being hired (C2) to leaving (D2)?"],
        hint: ["DATEDIF(début;fin;\"Y\") compte les années complètes. La date de début vient toujours en premier.", "DATEDIF(start,end,\"Y\") counts full years. The start date always comes first."],
        solution: ["=DATEDIF(C2;D2;\"Y\")", "=DATEDIF(C2,D2,\"Y\")"],
        mustUse: "DATEDIF",
        probes: [{ D2: "2027-09-01" }]
      },
      {
        task: ["Le contrat d'Awa (ligne 4) dure combien de mois complets ?", "How many full months does Awa's contract (row 4) last?"],
        hint: ["Même fonction, autre unité : \"M\" compte les mois complets.", "Same function, another unit: \"M\" counts full months."],
        solution: ["=DATEDIF(C4;D4;\"M\")", "=DATEDIF(C4,D4,\"M\")"],
        mustUse: "DATEDIF",
        probes: [{ C4: "2023-06-30", D4: "2023-12-29" }]
      },
      {
        task: ["Quel âge a Aminata aujourd'hui ? Comptez les années complètes depuis sa naissance (B2).", "How old is Aminata today? Count the full years since she was born (B2)."],
        hint: ["La date de fin est celle du jour : AUJOURDHUI(). DATEDIF(B2;AUJOURDHUI();\"Y\") reste juste demain, et l'an prochain.", "The end date is today's: TODAY(). DATEDIF(B2,TODAY(),\"Y\") stays right tomorrow, and next year."],
        solution: ["=DATEDIF(B2;AUJOURDHUI();\"Y\")", "=DATEDIF(B2,TODAY(),\"Y\")"],
        mustUse: ["DATEDIF", "TODAY"],
        probes: [{ B2: "1990-01-01" }, { B2: "1990-12-31" }]
      },
      {
        task: ["Affichez l'ancienneté de Moussa (ligne 3) à son départ sous la forme « 7 ans et 11 mois ».", "Show Moussa's length of service (row 3) when he leaves, as \"7 years and 11 months\"."],
        hint: ["\"Y\" donne les années, \"YM\" les mois qui restent après les années entières. Collez le tout avec & : DATEDIF(C3;D3;\"Y\")&\" ans et \"&DATEDIF(C3;D3;\"YM\")&\" mois\".", "\"Y\" gives the years, \"YM\" the months left over after the whole years. Join it all with &: DATEDIF(C3,D3,\"Y\")&\" years and \"&DATEDIF(C3,D3,\"YM\")&\" months\"."],
        solution: ["=DATEDIF(C3;D3;\"Y\")&\" ans et \"&DATEDIF(C3;D3;\"YM\")&\" mois\"", "=DATEDIF(C3,D3,\"Y\")&\" years and \"&DATEDIF(C3,D3,\"YM\")&\" months\""],
        mustUse: "DATEDIF",
        bonus: true,
        probes: [{ D3: "2027-05-20" }]
      }
    ]
  },
  EOMONTH: {
    result: "D2",
    resultLabel: ["Résultat", "Result"],
    dates: "B",
    rows: [
      [["Facture", "Invoice"], ["Émise le", "Issued on"], ["Montant (FCFA)", "Amount (CFA)"]],
      ["F-101", "2026-11-17", 250000],
      ["F-102", "2026-12-05", 180000],
      ["F-103", "2027-01-31", 95000],
      ["F-104", "2026-02-10", 320000]
    ],
    challenges: [
      {
        task: ["Quel est le dernier jour du mois de la facture F-101 (B2) ?", "What's the last day of the month of invoice F-101 (B2)?"],
        hint: ["FIN.MOIS(B2;0) : 0 mois de décalage, on reste dans le mois de la date. Février, mois de 30 ou 31 jours : elle s'en occupe.", "EOMONTH(B2,0): an offset of 0 months, you stay in the date's month. February, 30- or 31-day months: it handles them."],
        solution: ["=FIN.MOIS(B2;0)", "=EOMONTH(B2,0)"],
        mustUse: "EOMONTH",
        date: true,
        probes: [{ B2: "2026-02-10" }]
      },
      {
        task: ["F-102 (B3) se paie « fin de mois suivant ». Quelle est son échéance ?", "F-102 (B3) is due \"end of next month\". What's its due date?"],
        hint: ["Le 2e argument décale de mois entiers : 1 donne la fin du mois suivant.", "The 2nd argument shifts by whole months: 1 gives the end of the next month."],
        solution: ["=FIN.MOIS(B3;1)", "=EOMONTH(B3,1)"],
        mustUse: "EOMONTH",
        date: true,
        probes: [{ B3: "2027-01-20" }]
      },
      {
        task: ["Combien de jours reste-t-il dans le mois après l'émission de F-101 (B2) ?", "How many days are left in the month after F-101 (B2) was issued?"],
        hint: ["Une date est un nombre de jours : on peut soustraire deux dates. Fin du mois moins B2.", "A date is a number of days: you can subtract one date from another. Month end minus B2."],
        solution: ["=FIN.MOIS(B2;0)-B2", "=EOMONTH(B2,0)-B2"],
        mustUse: "EOMONTH",
        probes: [{ B2: "2026-02-10" }]
      },
      {
        task: ["Une relance part un mois jour pour jour après l'émission de F-103 (B4). À quelle date ?", "A reminder goes out one month to the day after F-103 (B4) was issued. On what date?"],
        hint: ["MOIS.DECALER(B4;1) garde le jour du mois. Le 31 janvier n'a pas de 31 février : Excel prend le dernier jour de février.", "EDATE(B4,1) keeps the day of the month. 31 January has no 31 February: Excel takes the last day of February."],
        solution: ["=MOIS.DECALER(B4;1)", "=EDATE(B4,1)"],
        mustUse: "EDATE",
        bonus: true,
        date: true,
        probes: [{ B4: "2026-11-17" }]
      }
    ]
  },
  NETWORKDAYS: {
    result: "D2",
    resultLabel: ["Résultat", "Result"],
    dates: "BCE",
    rows: [
      [["Tâche", "Task"], ["Début", "Start"], ["Fin", "End"], null, ["Jours fériés", "Holidays"]],
      [["Collecte des données", "Data collection"], "2026-12-01", "2026-12-18", null, "2026-12-25"],
      [["Formation", "Training"], "2026-12-14", "2027-01-08", null, "2027-01-01"],
      [["Rapport", "Report"], "2027-01-11", "2027-01-29"]
    ],
    challenges: [
      {
        task: ["Combien de jours ouvrés dure la collecte des données, du début (B2) à la fin (C2) ?", "How many working days does the data collection last, from start (B2) to end (C2)?"],
        hint: ["NB.JOURS.OUVRES(B2;C2) compte les jours du lundi au vendredi, les deux dates comprises.", "NETWORKDAYS(B2,C2) counts the days from Monday to Friday, both dates included."],
        solution: ["=NB.JOURS.OUVRES(B2;C2)", "=NETWORKDAYS(B2,C2)"],
        mustUse: "NETWORKDAYS",
        probes: [{ C2: "2026-12-21" }]
      },
      {
        task: ["Même question pour la formation (ligne 3), sans compter les jours fériés de E2:E3.", "Same question for the training (row 3), leaving out the holidays in E2:E3."],
        hint: ["Le 3e argument liste les jours fériés : NB.JOURS.OUVRES(B3;C3;E2:E3).", "The 3rd argument lists the holidays: NETWORKDAYS(B3,C3,E2:E3)."],
        solution: ["=NB.JOURS.OUVRES(B3;C3;E2:E3)", "=NETWORKDAYS(B3,C3,E2:E3)"],
        mustUse: "NETWORKDAYS",
        probes: [{ E2: "2026-12-26" }]
      },
      {
        task: ["La remise du rapport est prévue 15 jours ouvrés après son début (B4), jours fériés exclus. À quelle date ?", "The report is due 15 working days after it starts (B4), holidays excluded. On what date?"],
        hint: ["L'inverse : SERIE.JOUR.OUVRE part d'une date et avance de N jours ouvrés. SERIE.JOUR.OUVRE(B4;15;E2:E3).", "The reverse: WORKDAY starts from a date and moves forward N working days. WORKDAY(B4,15,E2:E3)."],
        solution: ["=SERIE.JOUR.OUVRE(B4;15;E2:E3)", "=WORKDAY(B4,15,E2:E3)"],
        mustUse: "WORKDAY",
        date: true,
        probes: [{ B4: "2026-12-21" }]
      },
      {
        task: ["Combien de jours de week-end tombent pendant la collecte des données (B2 à C2) ?", "How many weekend days fall during the data collection (B2 to C2)?"],
        hint: ["Tous les jours (C2-B2+1), moins les jours ouvrés.", "All the days (C2-B2+1), minus the working days."],
        solution: ["=C2-B2+1-NB.JOURS.OUVRES(B2;C2)", "=C2-B2+1-NETWORKDAYS(B2,C2)"],
        mustUse: "NETWORKDAYS",
        bonus: true,
        probes: [{ C2: "2026-12-20" }]
      }
    ]
  },
  "NETWORKDAYS.INTL": {
    result: "E2",
    resultLabel: ["Résultat", "Result"],
    dates: "CDF",
    rows: [
      [["Équipe", "Team"], ["Jours de repos", "Days off"], ["Début", "Start"], ["Fin", "End"], null, ["Jours fériés", "Holidays"]],
      [["Équipe partenaire", "Partner team"], ["Vendredi et samedi", "Friday and Saturday"], "2026-12-01", "2026-12-18", null, "2026-12-25"],
      [["Boutique", "Shop"], ["Dimanche", "Sunday"], "2026-12-01", "2026-12-31", null, "2027-01-01"],
      [["Temps partiel", "Part-time"], ["Jeudi au dimanche", "Thursday to Sunday"], "2026-12-01", "2026-12-31"],
      [["Projet partenaire", "Partner project"], ["Vendredi et samedi", "Friday and Saturday"], "2027-01-06"]
    ],
    challenges: [
      {
        task: ["L'équipe partenaire se repose le vendredi et le samedi. Combien de jours travaille-t-elle du début (C2) à la fin (D2) ?", "The partner team rests on Friday and Saturday. How many days does it work from start (C2) to end (D2)?"],
        hint: ["Le 3e argument choisit le week-end. Les codes vont de 1 (samedi-dimanche) à 7 (vendredi-samedi) : NB.JOURS.OUVRES.INTL(C2;D2;7).", "The 3rd argument picks the weekend. Codes run from 1 (Saturday-Sunday) to 7 (Friday-Saturday): NETWORKDAYS.INTL(C2,D2,7)."],
        solution: ["=NB.JOURS.OUVRES.INTL(C2;D2;7)", "=NETWORKDAYS.INTL(C2,D2,7)"],
        mustUse: "NETWORKDAYS.INTL",
        probes: [{ C2: "2026-12-07" }]
      },
      {
        task: ["La boutique (ligne 3) ne ferme que le dimanche. Combien de jours ouvre-t-elle, sans compter les jours fériés de F2:F3 ?", "The shop (row 3) only closes on Sunday. How many days does it open, leaving out the holidays in F2:F3?"],
        hint: ["Pour un seul jour de repos, les codes vont de 11 (dimanche) à 17 (samedi). Les jours fériés viennent en 4e argument : NB.JOURS.OUVRES.INTL(C3;D3;11;F2:F3).", "For a single day off, codes run from 11 (Sunday) to 17 (Saturday). Holidays come as the 4th argument: NETWORKDAYS.INTL(C3,D3,11,F2:F3)."],
        solution: ["=NB.JOURS.OUVRES.INTL(C3;D3;11;F2:F3)", "=NETWORKDAYS.INTL(C3,D3,11,F2:F3)"],
        mustUse: "NETWORKDAYS.INTL",
        probes: [{ F2: "2026-12-27" }]
      },
      {
        task: ["Le temps partiel (ligne 4) travaille du lundi au mercredi. Combien de jours de travail compte-t-il ?", "The part-timer (row 4) works Monday to Wednesday. How many working days are there?"],
        hint: ["Aucun code ne prévoit 4 jours de repos : écrivez un masque de 7 chiffres, du lundi au dimanche, 1 pour un jour de repos. Entre guillemets : \"0001111\".", "No code covers 4 days off: write a 7-digit mask, Monday to Sunday, 1 for a day off. In quotes: \"0001111\"."],
        solution: ["=NB.JOURS.OUVRES.INTL(C4;D4;\"0001111\")", "=NETWORKDAYS.INTL(C4,D4,\"0001111\")"],
        mustUse: "NETWORKDAYS.INTL",
        probes: [{ D4: "2026-12-15" }]
      },
      {
        task: ["Le projet partenaire (ligne 5) démarre le 06/01/2027 et demande 7 jours ouvrés, avec un repos le vendredi et le samedi. Quelle est la date de remise ?", "The partner project (row 5) starts on 01/06/2027 and takes 7 working days, with Friday and Saturday off. What's the due date?"],
        hint: ["SERIE.JOUR.OUVRE.INTL avance de N jours ouvrés avec le week-end de votre choix : SERIE.JOUR.OUVRE.INTL(C5;7;7). Remarquez le jour obtenu : un dimanche, jour travaillé pour cette équipe.", "WORKDAY.INTL moves forward N working days with the weekend of your choice: WORKDAY.INTL(C5,7,7). Notice the day you get: a Sunday, a working day for this team."],
        solution: ["=SERIE.JOUR.OUVRE.INTL(C5;7;7)", "=WORKDAY.INTL(C5,7,7)"],
        mustUse: "WORKDAY.INTL",
        bonus: true,
        date: true,
        probes: [{ C5: "2027-01-04" }]
      }
    ]
  }
};
