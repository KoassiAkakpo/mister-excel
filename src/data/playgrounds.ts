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
  }
};
