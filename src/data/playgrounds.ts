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
  }
};
