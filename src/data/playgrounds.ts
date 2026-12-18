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
  }
};
