/* Généré depuis l'ancien site statique, puis maintenu à la main. */
import type { FnSheet } from "./types";

/* Fiches rédigées à la main, par nom anglais. */
export const CURATED: Record<string, FnSheet> = {
  SUM: {
    desc: ["Additionne toutes les valeurs d'une plage en une seule formule.", "Adds up all the values of a range in a single formula."],
    args: [
      {
        name: ["nombre1", "number1"],
        role: ["Première valeur ou plage à additionner.", "First value or range to add."],
        required: true
      },
      {
        name: ["nombre2…", "number2…"],
        role: ["Valeurs ou plages supplémentaires (255 max).", "Additional values or ranges (255 max)."]
      }
    ],
    examples: [
      {
        title: ["Total d'une colonne", "Total of a column"],
        formula: ["=SOMME(B2:B7)", "=SUM(B2:B7)"],
        explanation: ["Additionne toutes les ventes, de B2 à B7.", "Adds up every sale, from B2 to B7."],
        grid: {
          rows: [
            [["Produit", "Product"], ["Ventes", "Sales"], null, ["Total", "Total"]],
            [["Café", "Coffee"], 1250],
            [["Thé", "Tea"], 840],
            [["Jus", "Juice"], 620],
            [["Eau", "Water"], 310],
            [["Chocolat", "Chocolate"], 980],
            [["Biscuits", "Biscuits"], 450]
          ],
          at: "D2",
          result: [
            [4450]
          ],
          fmt: {
            B: "eur",
            D: "eur"
          },
          note: ["Toute la colonne en une formule", "The whole column in one formula"],
          noteAt: "D4"
        }
      },
      {
        title: ["Additionner deux plages", "Adding two ranges"],
        formula: ["=SOMME(B2:B4;C2:C4)", "=SUM(B2:B4,C2:C4)"],
        explanation: ["Chaque plage est un argument, séparé par un point-virgule. SOMME les additionne toutes.", "Each range is an argument, separated by a comma. SUM adds them all up."],
        grid: {
          rows: [
            [["Mois", "Month"], ["Boutique", "Shop"], ["En ligne", "Online"], null, ["Total T1", "Q1 total"]],
            [["Janv.", "Jan"], 1200, 800],
            [["Févr.", "Feb"], 1350, 950],
            [["Mars", "Mar"], 1100, 1020]
          ],
          at: "E2",
          result: [
            [6420]
          ],
          fmt: {
            B: "eur",
            C: "eur",
            E: "eur"
          }
        }
      }
    ],
    advanced: {
      title: ["Somme sous condition dynamique", "Dynamic conditional sum"],
      formula: ["=SOMME(FILTRE(B2:B7;A2:A7=\"Dakar\"))", "=SUM(FILTER(B2:B7,A2:A7=\"Dakar\"))"],
      explanation: ["FILTRE ne garde que les ventes de Dakar, puis SOMME les totalise. Pratique quand la condition est plus complexe qu'un simple critère.", "FILTER keeps only the Dakar sales, then SUM adds them up. Handy when the condition is more complex than a simple criterion."],
      grid: {
        rows: [
          [["Ville", "City"], ["Ventes", "Sales"], null, ["Total Dakar", "Dakar total"]],
          ["Dakar", 1200],
          ["Thiès", 800],
          ["Dakar", 950],
          ["Saint-Louis", 600],
          ["Dakar", 400],
          ["Thiès", 700]
        ],
        at: "D2",
        result: [
          [2550]
        ],
        fmt: {
          B: "eur",
          D: "eur"
        },
        note: ["Seulement les 3 lignes de Dakar", "Only the 3 Dakar rows"],
        noteAt: "D4"
      }
    },
    tips: [
      ["SOMME ignore le texte et les cellules vides.", "SUM ignores text and empty cells."],
      ["Utilisez SOMME plutôt que A1+A2+… : elle reste juste si vous insérez des lignes.", "Prefer SUM over A1+A2+…: it stays correct when you insert rows."]
    ],
    pitfalls: [
      ["=A1+A10 oublie les lignes insérées entre les deux ; SOMME(A1:A10) les inclut.", "=A1+A10 misses rows inserted in between; SUM(A1:A10) includes them."]
    ]
  },
  IF: {
    desc: ["Renvoie un résultat différent selon qu'une condition est vraie ou fausse.", "Returns one result if a condition is true, another if it is false."],
    args: [
      {
        name: ["test_logique", "logical_test"],
        role: ["Condition à évaluer (VRAI/FAUX).", "Condition to evaluate (TRUE/FALSE)."],
        required: true
      },
      {
        name: ["valeur_si_vrai", "value_if_true"],
        role: ["Résultat si la condition est vraie.", "Result if the condition is true."],
        required: true
      },
      {
        name: ["valeur_si_faux", "value_if_false"],
        role: ["Résultat si la condition est fausse.", "Result if the condition is false."]
      }
    ],
    examples: [
      {
        title: ["Admis ou refusé", "Pass or fail"],
        formula: ["=SI(B2>=10;\"Admis\";\"Refusé\")", "=IF(B2>=10,\"Pass\",\"Fail\")"],
        explanation: ["Si la note est d'au moins 10, SI affiche « Admis », sinon « Refusé ». La formule est recopiée vers le bas.", "If the grade is at least 10, IF shows \"Pass\", otherwise \"Fail\". The formula is copied down."],
        grid: {
          rows: [
            [["Élève", "Student"], ["Note", "Grade"], ["Résultat", "Result"]],
            ["Awa", 12],
            ["Kofi", 8.5, ["Refusé", "Fail"]],
            ["Mariam", 17, ["Admis", "Pass"]],
            ["Ibrahima", 9, ["Refusé", "Fail"]],
            ["Fatou", 10, ["Admis", "Pass"]]
          ],
          at: "C2",
          result: [
            [["Admis", "Pass"]]
          ],
          note: ["10 pile : admis aussi, grâce au >=", "Exactly 10: a pass too, thanks to >="],
          noteAt: "E6"
        }
      }
    ],
    advanced: {
      title: ["Plusieurs cas avec SI.CONDITIONS", "Several cases with IFS"],
      formula: ["=SI.CONDITIONS(B2>=16;\"Très bien\";B2>=12;\"Bien\";B2>=10;\"Passable\";VRAI;\"Refusé\")", "=IFS(B2>=16,\"Very good\",B2>=12,\"Good\",B2>=10,\"Fair\",TRUE,\"Fail\")"],
      explanation: ["Les conditions sont testées dans l'ordre et la première vraie l'emporte. Le VRAI final joue le rôle de « sinon ».", "Conditions are tested in order and the first true one wins. The final TRUE acts as \"otherwise\"."],
      grid: {
        rows: [
          [["Élève", "Student"], ["Note", "Grade"], ["Mention", "Honours"]],
          ["Awa", 12],
          ["Kofi", 8.5, ["Refusé", "Fail"]],
          ["Mariam", 17, ["Très bien", "Very good"]],
          ["Ibrahima", 9, ["Refusé", "Fail"]],
          ["Fatou", 10, ["Passable", "Fair"]]
        ],
        at: "C2",
        result: [
          [["Bien", "Good"]]
        ]
      }
    },
    tips: [
      ["Combinez avec ET / OU pour tester plusieurs conditions : =SI(ET(A1>0;B1>0);…)", "Combine with AND / OR for several conditions: =IF(AND(A1>0,B1>0),…)"]
    ],
    pitfalls: [
      ["Oublier les guillemets autour du texte : =SI(A1>=10;Admis;…) renvoie #NOM?.", "Forgetting quotes around text: =IF(A1>=10,Pass,…) returns #NAME?."]
    ]
  },
  XLOOKUP: {
    desc: ["Trouve une valeur et récupère l'information qui lui correspond, sans les limites de RECHERCHEV.", "Finds a value and returns the matching information, without VLOOKUP's limits."],
    args: [
      {
        name: ["valeur_cherchée", "lookup_value"],
        role: ["Valeur à rechercher.", "Value to look up."],
        required: true
      },
      {
        name: ["tableau_recherche", "lookup_array"],
        role: ["Plage où chercher (colonne ou ligne).", "Range to search (column or row)."],
        required: true
      },
      {
        name: ["tableau_renvoyé", "return_array"],
        role: ["Plage contenant le résultat.", "Range holding the result."],
        required: true
      },
      {
        name: ["si_non_trouvé", "if_not_found"],
        role: ["Texte affiché si la valeur est absente.", "Text shown when the value is not found."]
      },
      {
        name: ["mode_correspondance", "match_mode"],
        role: ["0 = exacte, -1 = plus petit, 1 = plus grand, 2 = joker.", "0 = exact, -1 = next smaller, 1 = next larger, 2 = wildcard."]
      },
      {
        name: ["mode_recherche", "search_mode"],
        role: ["1 = du premier au dernier (par défaut), -1 = du dernier au premier.", "1 = first to last (default), -1 = last to first."]
      }
    ],
    examples: [
      {
        title: ["Le prix d'un produit", "A product's price"],
        formula: ["=RECHERCHEX(E2;A2:A7;C2:C7;\"Introuvable\")", "=XLOOKUP(E2,A2:A7,C2:C7,\"Not found\")"],
        explanation: ["Cherche le code de E2 dans la colonne A et renvoie le prix de la même ligne. Si le code n'existe pas, on lit « Introuvable ».", "Looks for E2's code in column A and returns the price on the same row. If the code doesn't exist, it says \"Not found\"."],
        grid: {
          rows: [
            [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Code cherché", "Code"], ["Prix", "Price"]],
            ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-104"],
            ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
            ["P-103", ["Classeur", "Binder"], 3.2],
            ["P-104", ["Calculatrice", "Calculator"], 12.9],
            ["P-105", ["Agrafeuse", "Stapler"], 6.5],
            ["P-106", ["Règle", "Ruler"], 1.2]
          ],
          at: "F2",
          result: [
            [12.9]
          ],
          fmt: {
            C: "eur2",
            F: "eur2"
          }
        }
      }
    ],
    advanced: {
      title: ["La dernière occurrence", "The last match"],
      formula: ["=RECHERCHEX(D2;A2:A7;B2:B7;;0;-1)", "=XLOOKUP(D2,A2:A7,B2:B7,,0,-1)"],
      explanation: ["Le 6e argument à -1 fait chercher depuis le bas : on obtient le dernier versement de Kofi, pas le premier. Le 4e argument est laissé vide et le 5e, 0, demande une correspondance exacte.", "The 6th argument set to -1 searches from the bottom: you get Kofi's last payment, not the first. The 4th argument is left empty and the 5th, 0, asks for an exact match."],
      grid: {
        rows: [
          [["Nom", "Name"], ["Montant", "Amount"], null, ["Nom cherché", "Name"], ["Dernier versement", "Last payment"]],
          ["Awa", 50, null, "Kofi"],
          ["Kofi", 30],
          ["Mariam", 40],
          ["Kofi", 45],
          ["Awa", 20],
          ["Kofi", 60]
        ],
        at: "E2",
        result: [
          [60]
        ],
        fmt: {
          B: "eur",
          F: "eur"
        },
        note: ["Le premier versement de Kofi était 30 €", "Kofi's first payment was €30"],
        noteAt: "D5"
      }
    },
    tips: [
      ["RECHERCHEX peut renvoyer plusieurs colonnes d'un coup : =RECHERCHEX(E2;A2:A10;B2:D10)", "XLOOKUP can return several columns at once: =XLOOKUP(E2,A2:A10,B2:D10)"]
    ],
    pitfalls: [
      ["RECHERCHEV ne voit que vers la droite ; RECHERCHEX cherche dans toutes les directions.", "VLOOKUP only searches rightwards; XLOOKUP searches in any direction."]
    ]
  },
  SUMIF: {
    desc: ["Additionne uniquement les valeurs qui répondent à un critère.", "Adds up only the values that meet a criterion."],
    args: [
      {
        name: ["plage", "range"],
        role: ["Plage testée par le critère.", "Range tested by the criterion."],
        required: true
      },
      {
        name: ["critère", "criteria"],
        role: ["Condition (ex. \"Paris\", \">500\").", "Condition (e.g. \"Paris\", \">500\")."],
        required: true
      },
      {
        name: ["somme_plage", "sum_range"],
        role: ["Plage à additionner (sinon = plage).", "Range to sum (defaults to range)."]
      }
    ],
    examples: [
      {
        title: ["Le total d'une ville", "One city's total"],
        formula: ["=SOMME.SI(A2:A7;\"Dakar\";B2:B7)", "=SUMIF(A2:A7,\"Dakar\",B2:B7)"],
        explanation: ["Additionne la colonne B, mais seulement sur les lignes où la colonne A vaut « Dakar ».", "Adds up column B, but only on the rows where column A is \"Dakar\"."],
        grid: {
          rows: [
            [["Ville", "City"], ["Ventes", "Sales"], null, ["Total Dakar", "Dakar total"]],
            ["Dakar", 1200],
            ["Thiès", 800],
            ["Dakar", 950],
            ["Saint-Louis", 600],
            ["Dakar", 400],
            ["Thiès", 700]
          ],
          at: "D2",
          result: [
            [2550]
          ],
          fmt: {
            B: "eur",
            D: "eur"
          },
          note: ["1 200 + 950 + 400", "1,200 + 950 + 400"],
          noteAt: "D4"
        }
      }
    ],
    advanced: {
      title: ["Le critère dans une cellule", "The criterion in a cell"],
      formula: ["=SOMME.SI(A2:A7;D2;B2:B7)", "=SUMIF(A2:A7,D2,B2:B7)"],
      explanation: ["Le critère n'est plus écrit dans la formule : il vient de D2. Tapez une autre ville en D2, le total suit.", "The criterion is no longer written in the formula: it comes from D2. Type another city in D2 and the total follows."],
      grid: {
        rows: [
          [["Ville", "City"], ["Ventes", "Sales"], null, ["Ville", "City"], ["Total", "Total"]],
          ["Dakar", 1200, null, "Thiès"],
          ["Thiès", 800],
          ["Dakar", 950],
          ["Saint-Louis", 600],
          ["Dakar", 400],
          ["Thiès", 700]
        ],
        at: "E2",
        result: [
          [1500]
        ],
        fmt: {
          B: "eur",
          E: "eur"
        },
        note: ["Changez D2, le total suit", "Change D2, the total follows"],
        noteAt: "D4"
      }
    },
    tips: [
      ["Pour plusieurs critères, passez à SOMME.SI.ENS.", "For several criteria, switch to SUMIFS."]
    ],
    pitfalls: [
      ["Attention aux espaces cachés dans les critères texte (« Paris » ≠ « Paris »).", "Watch out for hidden spaces in text criteria (\"Paris\" ≠ \"Paris \")."]
    ]
  },
  COUNTIF: {
    desc: ["Compte les cellules qui répondent à un critère précis.", "Counts the cells that match a given criterion."],
    args: [
      {
        name: ["plage", "range"],
        role: ["Plage à tester.", "Range to test."],
        required: true
      },
      {
        name: ["critère", "criteria"],
        role: ["Condition (ex. \">50\", \"*Paris*\").", "Condition (e.g. \">50\", \"*Paris*\")."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Les commandes de plus de 50 €", "Orders over €50"],
        formula: ["=NB.SI(B2:B7;\">50\")", "=COUNTIF(B2:B7,\">50\")"],
        explanation: ["Compte les montants strictement supérieurs à 50. Le critère s'écrit entre guillemets, avec son symbole.", "Counts the amounts strictly above 50. The criterion goes in quotes, with its symbol."],
        grid: {
          rows: [
            [["Commande", "Order"], ["Montant", "Amount"], null, ["Plus de 50 €", "Over €50"]],
            ["C-1001", 35],
            ["C-1002", 72],
            ["C-1003", 18],
            ["C-1004", 120],
            ["C-1005", 55],
            ["C-1006", 49]
          ],
          at: "D2",
          result: [
            [3]
          ],
          fmt: {
            B: "eur"
          },
          note: ["72, 120 et 55", "72, 120 and 55"],
          noteAt: "D4"
        }
      }
    ],
    advanced: {
      title: ["Repérer les doublons", "Spotting duplicates"],
      formula: ["=NB.SI($A$2:$A$7;A2)", "=COUNTIF($A$2:$A$7,A2)"],
      explanation: ["Pour chaque ligne, NB.SI compte combien de fois le nom apparaît dans toute la liste. Plus de 1, c'est un doublon. Les $ figent la liste quand on recopie vers le bas.", "For each row, COUNTIF counts how many times the name appears in the whole list. More than 1 means a duplicate. The $ signs lock the list when you copy down."],
      grid: {
        rows: [
          [["Nom", "Name"], ["Fois", "Times"]],
          ["Awa"],
          ["Kofi", 2],
          ["Awa", 3],
          ["Mariam", 1],
          ["Kofi", 2],
          ["Awa", 3]
        ],
        at: "B2",
        result: [
          [3]
        ],
        note: ["Mariam est la seule à n'apparaître qu'une fois", "Mariam is the only one who appears just once"],
        noteAt: "D3"
      }
    },
    tips: [
      ["Le joker * cherche « contient » : \"*Paris*\" trouve Paris, Paris 8e…", "The * wildcard means \"contains\": \"*Paris*\" finds Paris, Paris 8th…"]
    ],
    pitfalls: [
      ["NB.SI compte du texte dans les nombres selon les paramètres régionaux ; vérifiez le type des données.", "COUNTIF may count text-vs-number differently by locale; check data types."]
    ]
  },
  SUMIFS: {
    desc: ["Additionne selon plusieurs critères simultanés.", "Adds up values matching several criteria at once."],
    args: [
      {
        name: ["somme_plage", "sum_range"],
        role: ["Plage à additionner.", "Range to sum."],
        required: true
      },
      {
        name: ["plage_critère1", "criteria_range1"],
        role: ["Première plage de test.", "First test range."],
        required: true
      },
      {
        name: ["critère1", "criteria1"],
        role: ["Premier critère.", "First criterion."],
        required: true
      },
      {
        name: ["plage_critère2…", "criteria_range2…"],
        role: ["Paires plage/critère supplémentaires.", "Further range/criterion pairs."]
      }
    ],
    examples: [
      {
        title: ["Deux conditions à la fois", "Two conditions at once"],
        formula: ["=SOMME.SI.ENS(B2:B7;A2:A7;\"Dakar\";B2:B7;\">500\")", "=SUMIFS(B2:B7,A2:A7,\"Dakar\",B2:B7,\">500\")"],
        explanation: ["Additionne les ventes de Dakar ET supérieures à 500 €. La plage à additionner vient en premier.", "Adds up the sales that are in Dakar AND above €500. The range to add comes first."],
        grid: {
          rows: [
            [["Ville", "City"], ["Ventes", "Sales"], null, ["Dakar > 500 €", "Dakar > €500"]],
            ["Dakar", 1200],
            ["Thiès", 800],
            ["Dakar", 450],
            ["Saint-Louis", 600],
            ["Dakar", 950],
            ["Dakar", 300]
          ],
          at: "D2",
          result: [
            [2150]
          ],
          fmt: {
            B: "eur",
            D: "eur"
          },
          note: ["1 200 + 950", "1,200 + 950"],
          noteAt: "D4"
        }
      }
    ],
    advanced: {
      title: ["Un tableau de synthèse", "A summary table"],
      formula: ["=SOMME.SI.ENS($C$2:$C$9;$A$2:$A$9;$E2;$B$2:$B$9;F$1)", "=SUMIFS($C$2:$C$9,$A$2:$A$9,$E2,$B$2:$B$9,F$1)"],
      explanation: ["$E2 suit la ville de chaque ligne, F$1 le produit de chaque colonne. Une seule formule, recopiée dans les six cases.", "$E2 follows each row's city, F$1 each column's product. One formula, copied into all six cells."],
      grid: {
        rows: [
          [["Ville", "City"], ["Produit", "Product"], ["Ventes", "Sales"], null, ["Ville", "City"], ["Café", "Coffee"], ["Thé", "Tea"]],
          ["Dakar", ["Café", "Coffee"], 1200, null, "Dakar", null, 500],
          ["Dakar", ["Thé", "Tea"], 500, null, "Thiès", 1100, 650],
          ["Thiès", ["Café", "Coffee"], 800, null, "Saint-Louis", 600, 400],
          ["Thiès", ["Thé", "Tea"], 650, null],
          ["Saint-Louis", ["Café", "Coffee"], 600, null],
          ["Dakar", ["Café", "Coffee"], 950, null],
          ["Saint-Louis", ["Thé", "Tea"], 400, null],
          ["Thiès", ["Café", "Coffee"], 300, null]
        ],
        at: "F2",
        result: [
          [2150]
        ],
        fmt: {
          C: "eur",
          F: "eur",
          G: "eur"
        },
        copied: "F2:G4",
        note: ["Une formule, six résultats", "One formula, six results"],
        noteAt: "E6"
      }
    },
    tips: [
      ["L'ordre des arguments s'inverse par rapport à SOMME.SI : la plage sommée vient en premier.", "Argument order flips vs SUMIF: the summed range comes first."]
    ],
    pitfalls: [
      ["Mélanger des tailles de plages différentes renvoie #VALEUR!.", "Mismatched range sizes return #VALUE!."]
    ]
  },
  COUNTIFS: {
    desc: ["Compte les lignes qui satisfont tous vos critères à la fois.", "Counts rows that satisfy all your criteria at once."],
    args: [
      {
        name: ["plage1", "range1"],
        role: ["Première plage de test.", "First test range."],
        required: true
      },
      {
        name: ["critère1", "criteria1"],
        role: ["Premier critère.", "First criterion."],
        required: true
      },
      {
        name: ["plage2…", "range2…"],
        role: ["Paires plage/critère supplémentaires.", "Further range/criterion pairs."]
      }
    ],
    examples: [
      {
        title: ["Les actifs de Dakar", "Active members in Dakar"],
        formula: ["=NB.SI.ENS(B2:B8;\"Dakar\";C2:C8;\"Actif\")", "=COUNTIFS(B2:B8,\"Dakar\",C2:C8,\"Active\")"],
        explanation: ["Compte les lignes qui remplissent les deux conditions à la fois : la ville est Dakar ET le statut est « Actif ».", "Counts the rows that meet both conditions at once: the city is Dakar AND the status is \"Active\"."],
        grid: {
          rows: [
            [["Nom", "Name"], ["Ville", "City"], ["Statut", "Status"], null, ["Actifs à Dakar", "Active in Dakar"]],
            ["Awa", "Dakar", ["Actif", "Active"]],
            ["Kofi", "Thiès", ["Actif", "Active"]],
            ["Mariam", "Dakar", ["Inactif", "Inactive"]],
            ["Ibrahima", "Dakar", ["Actif", "Active"]],
            ["Fatou", "Saint-Louis", ["Actif", "Active"]],
            ["Yao", "Dakar", ["Actif", "Active"]],
            ["Aminata", "Thiès", ["Inactif", "Inactive"]]
          ],
          at: "E2",
          result: [
            [3]
          ],
          note: ["Awa, Ibrahima et Yao", "Awa, Ibrahima and Yao"],
          noteAt: "E4"
        }
      }
    ],
    advanced: {
      title: ["Un tableau de comptage recopiable", "A copyable count table"],
      formula: ["=NB.SI.ENS($B$2:$B$8;$E2;$C$2:$C$8;F$1)", "=COUNTIFS($B$2:$B$8,$E2,$C$2:$C$8,F$1)"],
      explanation: ["Les $ figent les plages, $E2 suit la ville de chaque ligne et F$1 le statut de chaque colonne. Une seule formule, recopiée dans les six cases.", "The $ signs lock the ranges, $E2 follows each row's city and F$1 each column's status. One formula, copied into all six cells."],
      grid: {
        rows: [
          [["Nom", "Name"], ["Ville", "City"], ["Statut", "Status"], null, ["Ville", "City"], ["Actif", "Active"], ["Inactif", "Inactive"]],
          ["Awa", "Dakar", ["Actif", "Active"], null, "Dakar", null, 1],
          ["Kofi", "Thiès", ["Actif", "Active"], null, "Thiès", 1, 1],
          ["Mariam", "Dakar", ["Inactif", "Inactive"], null, "Saint-Louis", 1, 0],
          ["Ibrahima", "Dakar", ["Actif", "Active"], null],
          ["Fatou", "Saint-Louis", ["Actif", "Active"], null],
          ["Yao", "Dakar", ["Actif", "Active"], null],
          ["Aminata", "Thiès", ["Inactif", "Inactive"], null]
        ],
        at: "F2",
        copied: "F2:G4",
        result: [
          [3]
        ],
        note: ["Une formule, six résultats", "One formula, six results"],
        noteAt: "E6"
      }
    },
    tips: [
      ["Associez-le à SOMME.SI.ENS pour des mini-rapports sans tableau croisé dynamique.", "Pair it with SUMIFS for mini-reports without pivot tables."]
    ],
    pitfalls: [
      ["NB.SI.ENS exige toutes les conditions (ET logique) ; pour OU, additionnez plusieurs NB.SI.", "COUNTIFS requires ALL conditions (AND logic); for OR, add several COUNTIFs."]
    ]
  },
  AVERAGE: {
    desc: ["Calcule la moyenne arithmétique d'une plage.", "Computes the arithmetic mean of a range."],
    args: [
      {
        name: ["nombre1", "number1"],
        role: ["Première valeur ou plage.", "First value or range."],
        required: true
      },
      {
        name: ["nombre2…", "number2…"],
        role: ["Valeurs supplémentaires.", "More values."]
      }
    ],
    examples: [
      {
        title: ["Moyenne des notes", "Average grade"],
        formula: ["=MOYENNE(B2:B7)", "=AVERAGE(B2:B7)"],
        explanation: ["Additionne les six notes puis divise par six.", "Adds up the six grades, then divides by six."],
        grid: {
          rows: [
            [["Élève", "Student"], ["Note", "Grade"], null, ["Moyenne", "Average"]],
            ["Awa", 12],
            ["Kofi", 8.5],
            ["Mariam", 17],
            ["Ibrahima", 9],
            ["Fatou", 10],
            ["Yao", 14]
          ],
          at: "D2",
          result: [
            [11.75]
          ],
          fmt: {
            D: "dec2"
          }
        }
      }
    ],
    advanced: {
      title: ["Moyenne pondérée", "Weighted average"],
      formula: ["=SOMMEPROD(B2:B5;C2:C5)/SOMME(C2:C5)", "=SUMPRODUCT(B2:B5,C2:C5)/SUM(C2:C5)"],
      explanation: ["SOMMEPROD multiplie chaque note par son coefficient et additionne le tout. On divise ensuite par la somme des coefficients.", "SUMPRODUCT multiplies each grade by its weight and adds it all up. You then divide by the sum of the weights."],
      grid: {
        rows: [
          [["Matière", "Subject"], ["Note", "Grade"], ["Coef.", "Weight"], null, ["Moyenne pondérée", "Weighted average"]],
          [["Maths", "Maths"], 14, 3],
          [["Français", "French"], 11, 2],
          [["Anglais", "English"], 16, 1],
          [["Histoire", "History"], 9, 2]
        ],
        at: "E2",
        result: [
          [12.25]
        ],
        fmt: {
          E: "dec2"
        },
        note: ["La moyenne simple serait 12,5", "The plain average would be 12.5"],
        noteAt: "E4"
      }
    },
    tips: [
      ["MOYENNE.SI / MOYENNE.SI.ENS filtrent avant de moyenner.", "AVERAGEIF / AVERAGEIFS filter before averaging."]
    ],
    pitfalls: [
      ["MOYENNE inclut les zéros ; diviser par NB évite le piège si les vides doivent être exclus… en fait MOYENNE ignore déjà les vides.", "AVERAGE includes zeros; it already ignores empty cells."]
    ]
  },
  VLOOKUP: {
    desc: ["Cherche une valeur dans la première colonne d'un tableau et renvoie la colonne choisie.", "Looks up a value in a table's first column and returns another column."],
    args: [
      {
        name: ["valeur_cherchée", "lookup_value"],
        role: ["Valeur recherchée.", "Value to look up."],
        required: true
      },
      {
        name: ["table_matrice", "table_array"],
        role: ["Tableau de recherche complet.", "The whole lookup table."],
        required: true
      },
      {
        name: ["no_index_col", "col_index_num"],
        role: ["Numéro de colonne à renvoyer (1 = première).", "Column number to return (1 = first)."],
        required: true
      },
      {
        name: ["valeur_proche", "range_lookup"],
        role: ["FAUX = correspondance exacte.", "FALSE = exact match."]
      }
    ],
    examples: [
      {
        title: ["Le prix à partir du code", "The price from the code"],
        formula: ["=RECHERCHEV(E2;A2:C7;3;FAUX)", "=VLOOKUP(E2,A2:C7,3,FALSE)"],
        explanation: ["Cherche le code de E2 dans la 1re colonne du tableau A2:C7 et renvoie la 3e colonne, le prix. FAUX demande une correspondance exacte.", "Looks for E2's code in the 1st column of table A2:C7 and returns the 3rd column, the price. FALSE asks for an exact match."],
        grid: {
          rows: [
            [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Code cherché", "Code"], ["Prix", "Price"]],
            ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-104"],
            ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
            ["P-103", ["Classeur", "Binder"], 3.2],
            ["P-104", ["Calculatrice", "Calculator"], 12.9],
            ["P-105", ["Agrafeuse", "Stapler"], 6.5],
            ["P-106", ["Règle", "Ruler"], 1.2]
          ],
          at: "F2",
          result: [
            [12.9]
          ],
          fmt: {
            C: "eur2",
            F: "eur2"
          },
          note: ["Colonne 3 du tableau : le prix", "Column 3 of the table: the price"],
          noteAt: "E4"
        }
      }
    ],
    advanced: {
      title: ["La même chose avec RECHERCHEX", "The same with XLOOKUP"],
      formula: ["=RECHERCHEX(E2;A2:A7;C2:C7)", "=XLOOKUP(E2,A2:A7,C2:C7)"],
      explanation: ["Même résultat, sans numéro de colonne à compter ni FAUX à ne pas oublier. Si on insère une colonne dans le tableau, la formule tient toujours.", "Same result, with no column number to count and no FALSE to remember. If you insert a column in the table, the formula still works."],
      grid: {
        rows: [
          [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Code cherché", "Code"], ["Prix", "Price"]],
          ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-104"],
          ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
          ["P-103", ["Classeur", "Binder"], 3.2],
          ["P-104", ["Calculatrice", "Calculator"], 12.9],
          ["P-105", ["Agrafeuse", "Stapler"], 6.5],
          ["P-106", ["Règle", "Ruler"], 1.2]
        ],
        at: "F2",
        result: [
          [12.9]
        ],
        fmt: {
          C: "eur2",
          F: "eur2"
        }
      }
    },
    tips: [
      ["Préférez RECHERCHEX pour tout nouveau classeur ; RECHERCHEV reste partout compatible.", "Prefer XLOOKUP in new workbooks; VLOOKUP stays universally compatible."]
    ],
    pitfalls: [
      ["Insérer une colonne décale les prix : le « 2 » renvoie alors la mauvaise colonne.", "Inserting a column shifts prices: the \"2\" then returns the wrong column."]
    ]
  },
  INDEX: {
    desc: ["Renvoie la valeur d'une cellule selon son numéro de ligne et de colonne.", "Returns the value at a given row and column number."],
    args: [
      {
        name: ["référence", "reference"],
        role: ["Plage ou tableau.", "Range or table."],
        required: true
      },
      {
        name: ["no_ligne", "row_num"],
        role: ["Numéro de ligne (dans la plage).", "Row number (within the range)."],
        required: true
      },
      {
        name: ["no_colonne", "column_num"],
        role: ["Numéro de colonne.", "Column number."]
      }
    ],
    examples: [
      {
        title: ["Une cellule par sa position", "A cell by its position"],
        formula: ["=INDEX(A2:C7;3;2)", "=INDEX(A2:C7,3,2)"],
        explanation: ["3e ligne et 2e colonne du tableau A2:C7 : on compte à partir du tableau, pas de la feuille.", "3rd row and 2nd column of table A2:C7: you count from the table, not the sheet."],
        grid: {
          rows: [
            [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Résultat", "Result"]],
            ["P-101", ["Cahier", "Notebook"], 1.5],
            ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
            ["P-103", ["Classeur", "Binder"], 3.2],
            ["P-104", ["Calculatrice", "Calculator"], 12.9],
            ["P-105", ["Agrafeuse", "Stapler"], 6.5],
            ["P-106", ["Règle", "Ruler"], 1.2]
          ],
          at: "E2",
          result: [
            [["Classeur", "Binder"]]
          ],
          fmt: {
            C: "eur2"
          },
          note: ["Ligne 3 du tableau = ligne 4 de la feuille", "Table row 3 = sheet row 4"],
          noteAt: "E4"
        }
      }
    ],
    advanced: {
      title: ["INDEX + EQUIV", "INDEX + MATCH"],
      formula: ["=INDEX(C2:C7;EQUIV(E2;B2:B7;0))", "=INDEX(C2:C7,MATCH(E2,B2:B7,0))"],
      explanation: ["EQUIV trouve la ligne du produit cherché, INDEX renvoie le prix de cette ligne. Ça marche dans tous les sens, même pour chercher à gauche.", "MATCH finds the row of the product you're looking for, INDEX returns that row's price. It works in any direction, even looking to the left."],
      grid: {
        rows: [
          [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Produit cherché", "Product"], ["Prix", "Price"]],
          ["P-101", ["Cahier", "Notebook"], 1.5, null, ["Classeur", "Binder"]],
          ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
          ["P-103", ["Classeur", "Binder"], 3.2],
          ["P-104", ["Calculatrice", "Calculator"], 12.9],
          ["P-105", ["Agrafeuse", "Stapler"], 6.5],
          ["P-106", ["Règle", "Ruler"], 1.2]
        ],
        at: "F2",
        result: [
          [3.2]
        ],
        fmt: {
          C: "eur2",
          F: "eur2"
        }
      }
    },
    tips: [
      ["INDEX(Plage;0) renvoie toute une colonne — parfait dans les tableaux dynamiques.", "INDEX(range,0) returns a whole column — great in dynamic arrays."]
    ],
    pitfalls: [
      ["INDEX compte à partir du début de la plage donnée, pas de la feuille.", "INDEX counts from the start of the given range, not the sheet."]
    ]
  },
  MATCH: {
    desc: ["Trouve la position (le numéro) d'une valeur dans une plage.", "Finds the position (number) of a value in a range."],
    args: [
      {
        name: ["valeur_cherchée", "lookup_value"],
        role: ["Valeur à trouver.", "Value to find."],
        required: true
      },
      {
        name: ["plage", "lookup_array"],
        role: ["Plage de recherche.", "Search range."],
        required: true
      },
      {
        name: ["type", "match_type"],
        role: ["0 = exacte ; 1 = plus grand inférieur ; -1 = plus petit supérieur.", "0 = exact; 1 = largest ≤; -1 = smallest ≥."]
      }
    ],
    examples: [
      {
        title: ["La position d'un code", "A code's position"],
        formula: ["=EQUIV(E2;A2:A7;0)", "=MATCH(E2,A2:A7,0)"],
        explanation: ["EQUIV ne renvoie pas une valeur mais une position : P-104 est le 4e élément de la liste. Le 0 demande une correspondance exacte.", "MATCH doesn't return a value but a position: P-104 is the 4th item in the list. The 0 asks for an exact match."],
        grid: {
          rows: [
            [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Code cherché", "Code"], ["Position", "Position"]],
            ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-104"],
            ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
            ["P-103", ["Classeur", "Binder"], 3.2],
            ["P-104", ["Calculatrice", "Calculator"], 12.9],
            ["P-105", ["Agrafeuse", "Stapler"], 6.5],
            ["P-106", ["Règle", "Ruler"], 1.2]
          ],
          at: "F2",
          result: [
            [4]
          ],
          fmt: {
            C: "eur2"
          },
          note: ["4e de la liste, ligne 5 de la feuille", "4th in the list, sheet row 5"],
          noteAt: "E4"
        }
      }
    ],
    advanced: {
      title: ["La dernière position avec EQUIVX", "The last position with XMATCH"],
      formula: ["=EQUIVX(D2;A2:A7;0;-1)", "=XMATCH(D2,A2:A7,0,-1)"],
      explanation: ["EQUIVX accepte un mode de recherche : -1 part du bas de la liste. Le dernier versement de Kofi est le 6e.", "XMATCH takes a search mode: -1 starts from the bottom of the list. Kofi's last payment is the 6th."],
      grid: {
        rows: [
          [["Nom", "Name"], ["Montant", "Amount"], null, ["Nom cherché", "Name"], ["Dernière position", "Last position"]],
          ["Awa", 50, null, "Kofi"],
          ["Kofi", 30],
          ["Mariam", 40],
          ["Kofi", 45],
          ["Awa", 20],
          ["Kofi", 60]
        ],
        at: "E2",
        result: [
          [6]
        ],
        fmt: {
          B: "eur"
        },
        note: ["EQUIV tout court donnerait 2", "Plain MATCH would give 2"],
        noteAt: "D5"
      }
    },
    tips: [
      ["EQUIVX (XMATCH) remplace EQUIV dans les classeurs récents.", "XMATCH replaces MATCH in recent workbooks."]
    ],
    pitfalls: [
      ["Type 1 exige des données triées croissant, sinon résultat faux sans erreur.", "Type 1 needs ascending data, otherwise a silent wrong answer."]
    ]
  },
  IFERROR: {
    desc: ["Renvoie une valeur de remplacement quand une formule échoue.", "Returns a fallback value when a formula fails."],
    args: [
      {
        name: ["valeur", "value"],
        role: ["Formule à protéger.", "Formula to protect."],
        required: true
      },
      {
        name: ["valeur_si_erreur", "value_if_error"],
        role: ["Résultat si erreur (#DIV/0!, #N/A…).", "Result on error (#DIV/0!, #N/A…)."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Une division protégée", "A protected division"],
        formula: ["=SIERREUR(B3/C3;0)", "=IFERROR(B3/C3,0)"],
        explanation: ["Le thé n'a pas de quantité : la division donnerait #DIV/0!. SIERREUR affiche 0 à la place. La formule est recopiée sur toute la colonne.", "Tea has no quantity: the division would give #DIV/0!. IFERROR shows 0 instead. The formula is copied down the whole column."],
        grid: {
          rows: [
            [["Produit", "Product"], ["Montant", "Amount"], ["Quantité", "Quantity"], ["Prix unitaire", "Unit price"]],
            [["Café", "Coffee"], 90, 20, 4.5],
            [["Thé", "Tea"], 60, 0],
            [["Jus", "Juice"], 60, 24, 2.5],
            [["Eau", "Water"], 30, 30, 1]
          ],
          at: "D3",
          result: [
            [0]
          ],
          fmt: {
            B: "eur",
            D: "eur2"
          },
          note: ["Sans SIERREUR : #DIV/0!", "Without IFERROR: #DIV/0!"],
          noteAt: "F3"
        }
      }
    ],
    advanced: {
      title: ["Une recherche sans #N/A", "A lookup without #N/A"],
      formula: ["=SIERREUR(RECHERCHEV(E2;A2:C7;3;FAUX);\"Code inconnu\")", "=IFERROR(VLOOKUP(E2,A2:C7,3,FALSE),\"Unknown code\")"],
      explanation: ["Le code P-109 n'existe pas : au lieu de #N/A, on affiche un message clair. RECHERCHEX a son propre argument pour ça, sans SIERREUR.", "Code P-109 doesn't exist: instead of #N/A, a clear message shows. XLOOKUP has its own argument for this, no IFERROR needed."],
      grid: {
        rows: [
          [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Code cherché", "Code"], ["Prix", "Price"]],
          ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-109"],
          ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
          ["P-103", ["Classeur", "Binder"], 3.2],
          ["P-104", ["Calculatrice", "Calculator"], 12.9],
          ["P-105", ["Agrafeuse", "Stapler"], 6.5],
          ["P-106", ["Règle", "Ruler"], 1.2]
        ],
        at: "F2",
        result: [
          [["Code inconnu", "Unknown code"]]
        ],
        fmt: {
          C: "eur2"
        }
      }
    },
    tips: [
      ["SI.NON.DISP ne capture que #N/A ; SIERREUR capture tout.", "IFNA catches only #N/A; IFERROR catches everything."]
    ],
    pitfalls: [
      ["SIERREUR partout masque les vraies erreurs de conception : réservez-le aux cas limites.", "Blanket IFERROR hides real design bugs: reserve it for edge cases."]
    ]
  },
  CONCAT: {
    desc: ["Réunit plusieurs textes (et plages) dans une seule cellule.", "Joins several texts (and ranges) into one cell."],
    args: [
      {
        name: ["texte1", "text1"],
        role: ["Premier texte ou plage.", "First text or range."],
        required: true
      },
      {
        name: ["texte2…", "text2…"],
        role: ["Textes supplémentaires.", "More texts."]
      }
    ],
    examples: [
      {
        title: ["Le nom complet", "Full name"],
        formula: ["=CONCAT(A2;\" \";B2)", "=CONCAT(A2,\" \",B2)"],
        explanation: ["Assemble le prénom, une espace et le nom. La formule est recopiée vers le bas.", "Joins the first name, a space and the last name. The formula is copied down."],
        grid: {
          rows: [
            [["Prénom", "First name"], ["Nom", "Last name"], ["Nom complet", "Full name"]],
            ["Awa", "Diallo"],
            ["Kofi", "Mensah", "Kofi Mensah"],
            ["Mariam", "Traoré", "Mariam Traoré"],
            ["Yao", "Kouassi", "Yao Kouassi"]
          ],
          at: "C2",
          result: [
            ["Awa Diallo"]
          ]
        }
      }
    ],
    advanced: {
      title: ["Avec un séparateur : JOINDRE.TEXTE", "With a separator: TEXTJOIN"],
      formula: ["=JOINDRE.TEXTE(\", \";VRAI;A2:A6)", "=TEXTJOIN(\", \",TRUE,A2:A6)"],
      explanation: ["JOINDRE.TEXTE place le séparateur entre chaque valeur, et VRAI ignore les cellules vides. Avec CONCAT, il faudrait tout écrire à la main.", "TEXTJOIN puts the separator between each value, and TRUE skips empty cells. With CONCAT, you'd have to write it all by hand."],
      grid: {
        rows: [
          [["Prénom", "First name"], null, ["Liste", "List"]],
          ["Awa"],
          ["Kofi"],
          [null],
          ["Mariam"],
          ["Yao"]
        ],
        at: "C2",
        result: [
          ["Awa, Kofi, Mariam, Yao"]
        ],
        note: ["La cellule vide est ignorée", "The empty cell is skipped"],
        noteAt: "C4"
      }
    },
    tips: [
      ["CONCAT accepte des plages entières là où CONCATENER demandait cellule par cellule.", "CONCAT accepts whole ranges where CONCATENATE needed cell by cell."]
    ],
    pitfalls: [
      ["Oublier l'espace « \" \" » colle les mots : « JeanDupont ».", "Forgetting the \" \" space glues words together: \"JeanDupont\"."]
    ]
  },
  TEXTJOIN: {
    desc: ["Assemble des textes avec un séparateur, en ignorant les vides si demandé.", "Joins texts with a separator, optionally skipping empties."],
    args: [
      {
        name: ["délimiteur", "delimiter"],
        role: ["Texte de séparation (ex. \", \").", "Separator text (e.g. \", \")."],
        required: true
      },
      {
        name: ["ignorer_vide", "ignore_empty"],
        role: ["VRAI = saute les cellules vides.", "TRUE = skip empty cells."],
        required: true
      },
      {
        name: ["texte…", "text…"],
        role: ["Plages ou textes à joindre.", "Ranges or texts to join."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Une liste de prénoms", "A list of first names"],
        formula: ["=JOINDRE.TEXTE(\", \";VRAI;A2:A5)", "=TEXTJOIN(\", \",TRUE,A2:A5)"],
        explanation: ["Quatre cellules, une seule ligne de texte, avec une virgule et une espace entre chaque prénom.", "Four cells, a single line of text, with a comma and a space between each name."],
        grid: {
          rows: [
            [["Prénom", "First name"], null, ["Liste", "List"]],
            ["Awa"],
            ["Kofi"],
            ["Mariam"],
            ["Yao"]
          ],
          at: "C2",
          result: [
            ["Awa, Kofi, Mariam, Yao"]
          ]
        }
      }
    ],
    advanced: {
      title: ["Seulement les actifs", "Active members only"],
      formula: ["=JOINDRE.TEXTE(\", \";VRAI;FILTRE(A2:A6;B2:B6=\"Actif\"))", "=TEXTJOIN(\", \",TRUE,FILTER(A2:A6,B2:B6=\"Active\"))"],
      explanation: ["FILTRE garde les prénoms dont le statut est « Actif », puis JOINDRE.TEXTE les réunit.", "FILTER keeps the names whose status is \"Active\", then TEXTJOIN puts them together."],
      grid: {
        rows: [
          [["Prénom", "First name"], ["Statut", "Status"], null, ["Actifs", "Active"]],
          ["Awa", ["Actif", "Active"]],
          ["Kofi", ["Inactif", "Inactive"]],
          ["Mariam", ["Actif", "Active"]],
          ["Yao", ["Actif", "Active"]],
          ["Fatou", ["Inactif", "Inactive"]]
        ],
        at: "D2",
        result: [
          ["Awa, Mariam, Yao"]
        ]
      }
    },
    tips: [
      ["Le séparateur peut être un saut de ligne : CAR(10).", "The separator can be a line break: CHAR(10)."]
    ],
    pitfalls: [
      ["JOINDRE.TEXTE exige Excel 2019+ ou Microsoft 365.", "TEXTJOIN needs Excel 2019+ or Microsoft 365."]
    ]
  },
  TODAY: {
    desc: ["Affiche la date du jour, toujours à jour.", "Displays today's date, always current."],
    args: [],
    examples: [
      {
        title: ["La date du jour", "Today's date"],
        formula: ["=AUJOURDHUI()", "=TODAY()"],
        explanation: ["Pas d'argument : la date se met à jour à chaque recalcul du fichier. Ici, le fichier a été ouvert le 19 décembre 2026.", "No argument: the date updates every time the workbook recalculates. Here, the file was opened on 19 December 2026."],
        grid: {
          rows: [
            [["Aujourd'hui", "Today"]]
          ],
          at: "A2",
          result: [
            ["2026-12-19"]
          ],
          fmt: {
            A: "date"
          },
          note: ["Demain, elle affichera le 20", "Tomorrow, it will show the 20th"],
          noteAt: "C2"
        }
      }
    ],
    advanced: {
      title: ["Repérer les échéances dépassées", "Spotting overdue dates"],
      formula: ["=SI(AUJOURDHUI()>B2;\"À relancer\";\"OK\")", "=IF(TODAY()>B2,\"Chase up\",\"OK\")"],
      explanation: ["Chaque échéance est comparée à la date du jour. La formule est recopiée vers le bas, et le statut change tout seul avec le temps.", "Each due date is compared with today's date. The formula is copied down, and the status changes on its own over time."],
      grid: {
        rows: [
          [["Facture", "Invoice"], ["Échéance", "Due date"], ["Statut", "Status"]],
          ["F-01", "2026-12-10"],
          ["F-02", "2027-01-05", "OK"],
          ["F-03", "2026-12-18", ["À relancer", "Chase up"]],
          ["F-04", "2026-12-31", "OK"]
        ],
        at: "C2",
        result: [
          [["À relancer", "Chase up"]]
        ],
        fmt: {
          B: "date"
        },
        note: ["Calculé le 19/12/2026", "Worked out on 12/19/2026"],
        noteAt: "E2"
      }
    },
    tips: [
      ["MAINTENANT() ajoute l'heure courante.", "NOW() also adds the current time."]
    ],
    pitfalls: [
      ["AUJOURDHUI() est volatile : la valeur change à chaque recalcul, ne la figez pas dans un historique.", "TODAY() is volatile: it changes on each recalculation — don't freeze it into history."]
    ]
  },
  NOW: {
    desc: ["Affiche la date et l'heure courantes.", "Displays the current date and time."],
    args: [],
    examples: [
      {
        title: ["La date et l'heure", "Date and time"],
        formula: ["=MAINTENANT()", "=NOW()"],
        explanation: ["Comme AUJOURDHUI, mais avec l'heure. La valeur change à chaque recalcul : pour figer un horodatage, utilisez Ctrl+; puis Ctrl+:.", "Like TODAY, but with the time. The value changes at every recalculation: to freeze a timestamp, use Ctrl+; then Ctrl+Shift+:."],
        grid: {
          rows: [
            [["Maintenant", "Now"]]
          ],
          at: "A2",
          result: [
            ["2026-12-19T14:35"]
          ],
          fmt: {
            A: "datetime"
          }
        }
      }
    ],
    advanced: {
      title: ["Le temps écoulé", "Time elapsed"],
      formula: ["=MAINTENANT()-B2", "=NOW()-B2"],
      explanation: ["Une date et heure moins une autre donne une durée en jours. Avec le format [h]:mm, Excel l'affiche en heures, même au-delà de 24.", "One date and time minus another gives a duration in days. With the [h]:mm format, Excel shows it in hours, even beyond 24."],
      grid: {
        rows: [
          [["Ticket", "Ticket"], ["Ouvert le", "Opened"], ["Écoulé", "Elapsed"]],
          ["T-301", "2026-12-19T09:20"],
          ["T-298", "2026-12-18T16:05", 0.9375],
          ["T-290", "2026-12-17T11:50", 2.1145833333333335]
        ],
        at: "C2",
        result: [
          [0.21875]
        ],
        fmt: {
          B: "datetime",
          C: "duration"
        },
        note: ["Calculé le 19/12/2026 à 14:35", "Worked out on 12/19/2026 at 14:35"],
        noteAt: "E2"
      }
    },
    tips: [
      ["MAINTENANT() se recalcule souvent : parfait pour un journal d'actions.", "NOW() recalculates often: perfect for an activity log."]
    ],
    pitfalls: [
      ["Ne l'utilisez pas comme clé de tri stable : elle bouge à chaque recalcul.", "Don't use it as a stable sort key: it moves at every recalculation."]
    ]
  },
  ROUND: {
    desc: ["Arrondit un nombre au nombre de décimales indiqué.", "Rounds a number to the specified decimals."],
    args: [
      {
        name: ["nombre", "number"],
        role: ["Valeur à arrondir.", "Value to round."],
        required: true
      },
      {
        name: ["no_chiffres", "num_digits"],
        role: ["Décimales (négatif = dizaines, centaines…).", "Decimals (negative = tens, hundreds…)."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Deux décimales", "Two decimal places"],
        formula: ["=ARRONDI(A2;2)", "=ROUND(A2,2)"],
        explanation: ["Garde deux chiffres après la virgule, en arrondissant au plus proche. La formule est recopiée vers le bas.", "Keeps two digits after the decimal point, rounding to the nearest. The formula is copied down."],
        grid: {
          rows: [
            [["Valeur", "Value"], ["Arrondi", "Rounded"]],
            [12.3456],
            [7.891, 7.89],
            [9.999, 10]
          ],
          at: "B2",
          result: [
            [12.35]
          ],
          note: ["12,3456 devient 12,35", "12.3456 becomes 12.35"],
          noteAt: "D2"
        }
      }
    ],
    advanced: {
      title: ["Arrondir une moyenne", "Rounding an average"],
      formula: ["=ARRONDI(MOYENNE(B2:B7);1)", "=ROUND(AVERAGE(B2:B7),1)"],
      explanation: ["On calcule la moyenne, puis on l'arrondit à une décimale, en une seule formule. Contrairement au format d'affichage, ARRONDI change vraiment la valeur.", "Compute the average, then round it to one decimal, in a single formula. Unlike display formatting, ROUND really changes the value."],
      grid: {
        rows: [
          [["Élève", "Student"], ["Note", "Grade"], null, ["Moyenne", "Average"]],
          ["Awa", 12],
          ["Kofi", 8.5],
          ["Mariam", 17],
          ["Ibrahima", 9],
          ["Fatou", 10],
          ["Yao", 14]
        ],
        at: "D2",
        result: [
          [11.8]
        ],
        note: ["11,75 devient 11,8", "11.75 becomes 11.8"],
        noteAt: "D4"
      }
    },
    tips: [
      ["ARRONDI.INF / ARRONDI.SUP forcent la direction.", "ROUNDDOWN / ROUNDUP force the direction."]
    ],
    pitfalls: [
      ["L'affichage à 2 décimales n'arrondit pas la valeur ; utilisez ARRONDI pour les calculs.", "Number formatting doesn't round the value; use ROUND for calculations."]
    ]
  },
  MAX: {
    desc: ["Renvoie la plus grande valeur d'une plage.", "Returns the largest value in a range."],
    args: [
      {
        name: ["nombre1", "number1"],
        role: ["Première valeur ou plage.", "First value or range."],
        required: true
      },
      {
        name: ["nombre2…", "number2…"],
        role: ["Autres valeurs.", "More values."]
      }
    ],
    examples: [
      {
        title: ["La meilleure vente", "The best sale"],
        formula: ["=MAX(B2:B7)", "=MAX(B2:B7)"],
        explanation: ["Le montant le plus élevé de la colonne.", "The highest amount in the column."],
        grid: {
          rows: [
            [["Produit", "Product"], ["Ventes", "Sales"], null, ["Meilleure vente", "Best sale"]],
            [["Café", "Coffee"], 1250],
            [["Thé", "Tea"], 840],
            [["Jus", "Juice"], 620],
            [["Eau", "Water"], 310],
            [["Chocolat", "Chocolate"], 980],
            [["Biscuits", "Biscuits"], 450]
          ],
          at: "D2",
          result: [
            [1250]
          ],
          fmt: {
            B: "eur",
            D: "eur"
          }
        }
      }
    ],
    advanced: {
      title: ["Le record d'une ville", "One city's record"],
      formula: ["=MAX.SI(B2:B7;A2:A7;\"Thiès\")", "=MAXIFS(B2:B7,A2:A7,\"Thiès\")"],
      explanation: ["MAX.SI ne regarde que les lignes de Thiès. Attention, la plage des valeurs vient en premier, comme dans SOMME.SI.ENS.", "MAXIFS only looks at the Thiès rows. Watch out: the values range comes first, as in SUMIFS."],
      grid: {
        rows: [
          [["Ville", "City"], ["Ventes", "Sales"], null, ["Record de Thiès", "Thiès record"]],
          ["Dakar", 1200],
          ["Thiès", 800],
          ["Dakar", 950],
          ["Saint-Louis", 600],
          ["Dakar", 400],
          ["Thiès", 700]
        ],
        at: "D2",
        result: [
          [800]
        ],
        fmt: {
          B: "eur",
          D: "eur"
        },
        note: ["Le record général (1 200 €) est à Dakar", "The overall record (€1,200) is in Dakar"],
        noteAt: "D4"
      }
    },
    tips: [
      ["GRANDE.VALEUR(plage;2) donne la 2e plus grande valeur.", "LARGE(range,2) gives the 2nd largest value."]
    ],
    pitfalls: [
      ["MAX ignore le texte ; MAXA inclut les cellules texte comme 0… et le logique.", "MAX ignores text; MAXA counts text as 0… and logicals."]
    ]
  },
  MIN: {
    desc: ["Renvoie la plus petite valeur d'une plage.", "Returns the smallest value in a range."],
    args: [
      {
        name: ["nombre1", "number1"],
        role: ["Première valeur ou plage.", "First value or range."],
        required: true
      },
      {
        name: ["nombre2…", "number2…"],
        role: ["Autres valeurs.", "More values."]
      }
    ],
    examples: [
      {
        title: ["Le plus petit montant", "The smallest amount"],
        formula: ["=MIN(B2:B7)", "=MIN(B2:B7)"],
        explanation: ["La valeur la plus basse de la colonne.", "The lowest value in the column."],
        grid: {
          rows: [
            [["Produit", "Product"], ["Ventes", "Sales"], null, ["Plus petite vente", "Smallest sale"]],
            [["Café", "Coffee"], 1250],
            [["Thé", "Tea"], 840],
            [["Jus", "Juice"], 620],
            [["Eau", "Water"], 310],
            [["Chocolat", "Chocolate"], 980],
            [["Biscuits", "Biscuits"], 450]
          ],
          at: "D2",
          result: [
            [310]
          ],
          fmt: {
            B: "eur",
            D: "eur"
          }
        }
      }
    ],
    advanced: {
      title: ["Le minimum sans les zéros", "The minimum without zeros"],
      formula: ["=MIN.SI(B2:B7;B2:B7;\">0\")", "=MINIFS(B2:B7,B2:B7,\">0\")"],
      explanation: ["Les articles en rupture ont un stock de 0, ce qui fausse le minimum. MIN.SI ne garde que les valeurs supérieures à 0.", "Out-of-stock items have 0 in stock, which skews the minimum. MINIFS only keeps values above 0."],
      grid: {
        rows: [
          [["Article", "Item"], ["Stock", "Stock"], null, ["Plus petit stock", "Lowest stock"]],
          [["Cahier", "Notebook"], 120],
          [["Stylo bleu", "Blue pen"], 0],
          [["Classeur", "Binder"], 45],
          [["Calculatrice", "Calculator"], 18],
          [["Agrafeuse", "Stapler"], 0],
          [["Règle", "Ruler"], 75]
        ],
        at: "D2",
        result: [
          [18]
        ],
        note: ["MIN tout court donnerait 0", "Plain MIN would give 0"],
        noteAt: "D4"
      }
    },
    tips: [
      ["PETITE.VALEUR(plage;1) équivaut à MIN.", "SMALL(range,1) equals MIN."]
    ],
    pitfalls: [
      ["MIN sur une plage vide renvoie 0, pas un vide.", "MIN of an empty range returns 0, not blank."]
    ]
  },
  OFFSET: {
    desc: ["Renvoie une plage décalée par rapport à une cellule de départ (dynamique).", "Returns a range offset from a starting cell (dynamic)."],
    args: [
      {
        name: ["référence", "reference"],
        role: ["Cellule d'origine.", "Starting cell."],
        required: true
      },
      {
        name: ["lignes", "rows"],
        role: ["Décalage vertical (+ bas, − haut).", "Vertical offset (+ down, − up)."],
        required: true
      },
      {
        name: ["colonnes", "cols"],
        role: ["Décalage horizontal.", "Horizontal offset."],
        required: true
      },
      {
        name: ["hauteur", "height"],
        role: ["Hauteur de la plage renvoyée.", "Height of the returned range."]
      },
      {
        name: ["largeur", "width"],
        role: ["Largeur de la plage renvoyée.", "Width of the returned range."]
      }
    ],
    examples: [
      {
        title: ["La dernière valeur d'une liste", "The last value in a list"],
        formula: ["=DECALER(B1;NB(B2:B13);0)", "=OFFSET(B1,COUNT(B2:B13),0)"],
        explanation: ["NB compte les mois remplis (5), DECALER descend d'autant de lignes depuis B1. Ajoutez juin : le résultat suit.", "COUNT counts the filled months (5), OFFSET moves down that many rows from B1. Add June: the result follows."],
        grid: {
          rows: [
            [["Mois", "Month"], ["Ventes", "Sales"], null, ["Dernier mois", "Last month"]],
            [["Janv.", "Jan"], 1200],
            [["Févr.", "Feb"], 1350],
            [["Mars", "Mar"], 1100],
            [["Avr.", "Apr"], 1420],
            [["Mai", "May"], 1500]
          ],
          at: "D2",
          result: [
            [1500]
          ],
          fmt: {
            B: "eur",
            D: "eur"
          },
          note: ["5 lignes sous B1 : B6", "5 rows below B1: B6"],
          noteAt: "D4"
        }
      }
    ],
    advanced: {
      title: ["Une moyenne glissante", "A rolling average"],
      formula: ["=MOYENNE(DECALER(B6;-2;0;3;1))", "=AVERAGE(OFFSET(B6,-2,0,3,1))"],
      explanation: ["DECALER part de B6, remonte de 2 lignes et prend une plage de 3 lignes sur 1 colonne : les trois derniers mois.", "OFFSET starts at B6, goes up 2 rows and takes a range 3 rows high and 1 column wide: the last three months."],
      grid: {
        rows: [
          [["Mois", "Month"], ["Ventes", "Sales"], null, ["Moyenne 3 mois", "3-month average"]],
          [["Janv.", "Jan"], 1200],
          [["Févr.", "Feb"], 1350],
          [["Mars", "Mar"], 1100],
          [["Avr.", "Apr"], 1420],
          [["Mai", "May"], 1500]
        ],
        at: "D2",
        result: [
          [1340]
        ],
        fmt: {
          B: "eur",
          D: "eur"
        },
        note: ["Mars, avril et mai", "March, April and May"],
        noteAt: "D4"
      }
    },
    tips: [
      ["DECALER est volatile : Excel recalcule tout à chaque changement.", "OFFSET is volatile: Excel recalculates everything on each change."]
    ],
    pitfalls: [
      ["Préférez INDEX:INDEX ou les tableaux structurés pour les gros classeurs (performance).", "Prefer INDEX:INDEX or structured tables on large workbooks (performance)."]
    ]
  },
  INDIRECT: {
    desc: ["Transforme un texte en référence de cellule.", "Turns text into a cell reference."],
    args: [
      {
        name: ["réf_texte", "ref_text"],
        role: ["Texte de la référence (ex. \"B2\").", "Reference text (e.g. \"B2\")."],
        required: true
      },
      {
        name: ["a1", "a1"],
        role: ["VRAI = notation A1 ; FAUX = L1C1.", "TRUE = A1 notation; FALSE = R1C1."]
      }
    ],
    examples: [
      {
        title: ["Une adresse écrite dans une cellule", "An address written in a cell"],
        formula: ["=INDIRECT(D2)", "=INDIRECT(D2)"],
        explanation: ["D2 contient le texte « B4 ». INDIRECT le transforme en vraie référence et renvoie le contenu de B4.", "D2 holds the text \"B4\". INDIRECT turns it into a real reference and returns what's in B4."],
        grid: {
          rows: [
            [["Mois", "Month"], ["Ventes", "Sales"], null, ["Adresse", "Address"], ["Valeur", "Value"]],
            [["Janv.", "Jan"], 1200, null, "B4"],
            [["Févr.", "Feb"], 1350],
            [["Mars", "Mar"], 1100],
            [["Avr.", "Apr"], 1420],
            [["Mai", "May"], 1500]
          ],
          at: "E2",
          result: [
            [1100]
          ],
          fmt: {
            B: "eur",
            E: "eur"
          },
          note: ["Changez D2 : la valeur suit", "Change D2: the value follows"],
          noteAt: "D4"
        }
      }
    ],
    advanced: {
      title: ["Une plage qui s'ajuste", "A range that adjusts"],
      formula: ["=SOMME(INDIRECT(\"B2:B\"&D2))", "=SUM(INDIRECT(\"B2:B\"&D2))"],
      explanation: ["Le texte « B2:B » est complété par le numéro de ligne de D2, ce qui donne B2:B4. INDIRECT sert aussi à viser un autre onglet, par exemple =INDIRECT(\"'\"&A1&\"'!B2\").", "The text \"B2:B\" gets D2's row number, which gives B2:B4. INDIRECT can also point to another sheet, for example =INDIRECT(\"'\"&A1&\"'!B2\")."],
      grid: {
        rows: [
          [["Mois", "Month"], ["Ventes", "Sales"], null, ["Jusqu'à la ligne", "Up to row"], ["Total", "Total"]],
          [["Janv.", "Jan"], 1200, null, 4],
          [["Févr.", "Feb"], 1350],
          [["Mars", "Mar"], 1100],
          [["Avr.", "Apr"], 1420],
          [["Mai", "May"], 1500]
        ],
        at: "E2",
        result: [
          [3650]
        ],
        fmt: {
          B: "eur",
          E: "eur"
        },
        note: ["Janvier à mars", "January to March"],
        noteAt: "D4"
      }
    },
    tips: [
      ["INDIRECT + DECALER = navigation par menus déroulants.", "INDIRECT + OFFSET = dropdown-driven navigation."]
    ],
    pitfalls: [
      ["INDIRECT sur un classeur fermé renvoie #REF! : la cible doit être ouverte.", "INDIRECT to a closed workbook returns #REF!: the target must be open."]
    ]
  },
  UNIQUE: {
    desc: ["Extrait les valeurs distinctes d'une plage (tableau dynamique).", "Extracts the distinct values of a range (dynamic array)."],
    args: [
      {
        name: ["tableau", "array"],
        role: ["Plage source.", "Source range."],
        required: true
      },
      {
        name: ["par_colonne", "by_col"],
        role: ["VRAI = comparer les colonnes.", "TRUE = compare columns."]
      },
      {
        name: ["exactement_une_fois", "exactly_once"],
        role: ["VRAI = valeurs apparues une seule fois.", "TRUE = values appearing exactly once."]
      }
    ],
    examples: [
      {
        title: ["Villes distinctes", "Distinct cities"],
        formula: ["=UNIQUE(B2:B9)", "=UNIQUE(B2:B9)"],
        explanation: ["Chaque ville n'apparaît qu'une fois, dans l'ordre où elle se présente. Le résultat déborde sur autant de lignes que nécessaire.", "Each city shows up only once, in the order it first appears. The result spills over as many rows as needed."],
        grid: {
          rows: [
            [["Participant", "Participant"], ["Ville", "City"], null, ["Villes", "Cities"]],
            ["Awa", "Dakar"],
            ["Kofi", "Thiès"],
            ["Mariam", "Dakar"],
            ["Ibrahima", "Saint-Louis"],
            ["Fatou", "Ziguinchor"],
            ["Yao", "Thiès"],
            ["Aminata", "Dakar"],
            ["Moussa", "Kaolack"]
          ],
          at: "D2",
          result: [
            ["Dakar"],
            ["Thiès"],
            ["Saint-Louis"],
            ["Ziguinchor"],
            ["Kaolack"]
          ],
          note: ["8 inscriptions, 5 villes", "8 sign-ups, 5 cities"],
          noteAt: "D8"
        }
      }
    ],
    advanced: {
      title: ["Les valeurs présentes une seule fois", "Values that appear only once"],
      formula: ["=UNIQUE(B2:B9;;VRAI)", "=UNIQUE(B2:B9,,TRUE)"],
      explanation: ["Avec VRAI en 3e argument, UNIQUE ne garde que les villes qui n'apparaissent qu'une fois. Pour les compter, entourez la formule de NBVAL.", "With TRUE as the 3rd argument, UNIQUE keeps only the cities that appear exactly once. To count them, wrap the formula in COUNTA."],
      grid: {
        rows: [
          [["Participant", "Participant"], ["Ville", "City"], null, ["Une seule fois", "Only once"]],
          ["Awa", "Dakar"],
          ["Kofi", "Thiès"],
          ["Mariam", "Dakar"],
          ["Ibrahima", "Saint-Louis"],
          ["Fatou", "Ziguinchor"],
          ["Yao", "Thiès"],
          ["Aminata", "Dakar"],
          ["Moussa", "Kaolack"]
        ],
        at: "D2",
        result: [
          ["Saint-Louis"],
          ["Ziguinchor"],
          ["Kaolack"]
        ],
        note: ["Dakar et Thiès reviennent plusieurs fois : écartées", "Dakar and Thiès come up several times: left out"],
        noteAt: "D6"
      }
    },
    tips: [
      ["UNIQUE + TRIER donne la liste propre d'un coup.", "UNIQUE + SORT gives a clean list in one go."]
    ],
    pitfalls: [
      ["Nécessite les tableaux dynamiques (Microsoft 365 / Excel 2021+).", "Needs dynamic arrays (Microsoft 365 / Excel 2021+)."]
    ]
  },
  FILTER: {
    desc: ["Ne garde que les lignes qui satisfont une condition (tableau dynamique).", "Keeps only the rows matching a condition (dynamic array)."],
    args: [
      {
        name: ["tableau", "array"],
        role: ["Plage complète à filtrer.", "Full range to filter."],
        required: true
      },
      {
        name: ["inclure", "include"],
        role: ["Condition booléenne par ligne.", "Boolean per-row condition."],
        required: true
      },
      {
        name: ["si_vide", "if_empty"],
        role: ["Texte si aucun résultat.", "Text if no results."]
      }
    ],
    examples: [
      {
        title: ["Les personnes actives", "Active people"],
        formula: ["=FILTRE(A2:B8;C2:C8=\"Actif\")", "=FILTER(A2:B8,C2:C8=\"Active\")"],
        explanation: ["Garde les lignes dont le statut est « Actif ». La condition porte sur la colonne C, mais seuls le nom et le service sont renvoyés.", "Keeps the rows whose status is \"Active\". The condition is on column C, but only the name and department come back."],
        grid: {
          rows: [
            [["Nom", "Name"], ["Service", "Department"], ["Statut", "Status"], null, ["Nom", "Name"], ["Service", "Department"]],
            ["Awa Diallo", ["Finances", "Finance"], ["Actif", "Active"]],
            ["Kofi Mensah", ["Formation", "Training"], ["Inactif", "Inactive"]],
            ["Mariam Traoré", ["Formation", "Training"], ["Actif", "Active"]],
            ["Ibrahima Sow", ["Logistique", "Logistics"], ["Actif", "Active"]],
            ["Fatou Ndiaye", ["Finances", "Finance"], ["Inactif", "Inactive"]],
            ["Yao Kouassi", ["Logistique", "Logistics"], ["Actif", "Active"]],
            ["Aminata Bâ", ["Formation", "Training"], ["Inactif", "Inactive"]]
          ],
          at: "E2",
          result: [
            ["Awa Diallo", ["Finances", "Finance"]],
            ["Mariam Traoré", ["Formation", "Training"]],
            ["Ibrahima Sow", ["Logistique", "Logistics"]],
            ["Yao Kouassi", ["Logistique", "Logistics"]]
          ],
          note: ["4 personnes actives sur 7", "4 active people out of 7"],
          noteAt: "E7"
        }
      }
    ],
    advanced: {
      title: ["Filtrer, trier, puis tout réunir", "Filter, sort, then join it all"],
      formula: ["=JOINDRE.TEXTE(\", \";VRAI;TRIER(FILTRE(A2:A8;C2:C8=\"Actif\")))", "=TEXTJOIN(\", \",TRUE,SORT(FILTER(A2:A8,C2:C8=\"Active\")))"],
      explanation: ["FILTRE garde les noms actifs, TRIER les classe par ordre alphabétique, puis JOINDRE.TEXTE les réunit dans une seule cellule.", "FILTER keeps the active names, SORT puts them in alphabetical order, then TEXTJOIN puts them in a single cell."],
      grid: {
        rows: [
          [["Nom", "Name"], ["Service", "Department"], ["Statut", "Status"], null, ["Équipe active", "Active team"]],
          ["Awa Diallo", ["Finances", "Finance"], ["Actif", "Active"]],
          ["Kofi Mensah", ["Formation", "Training"], ["Inactif", "Inactive"]],
          ["Mariam Traoré", ["Formation", "Training"], ["Actif", "Active"]],
          ["Ibrahima Sow", ["Logistique", "Logistics"], ["Actif", "Active"]],
          ["Fatou Ndiaye", ["Finances", "Finance"], ["Inactif", "Inactive"]],
          ["Yao Kouassi", ["Logistique", "Logistics"], ["Actif", "Active"]],
          ["Aminata Bâ", ["Formation", "Training"], ["Inactif", "Inactive"]]
        ],
        at: "E2",
        result: [
          ["Awa Diallo, Ibrahima Sow, Mariam Traoré, Yao Kouassi"]
        ]
      }
    },
    tips: [
      ["Le 3e argument évite #CALC! quand rien ne correspond.", "The 3rd argument avoids #CALC! when nothing matches."]
    ],
    pitfalls: [
      ["FILTRE débordant (spill) écrase les cellules en dessous s'il n'y a pas de place.", "A spilling FILTER overwrites cells below if there's no room."]
    ]
  },
  SORT: {
    desc: ["Trie un tableau selon une colonne (tableau dynamique).", "Sorts a table by a column (dynamic array)."],
    args: [
      {
        name: ["tableau", "array"],
        role: ["Plage à trier.", "Range to sort."],
        required: true
      },
      {
        name: ["par_colonne", "sort_index"],
        role: ["Colonne de tri (1 = première, par défaut).", "Sort column (1 = first, the default)."]
      },
      {
        name: ["ordre", "sort_order"],
        role: ["1 = croissant, -1 = décroissant.", "1 = ascending, -1 = descending."]
      },
      {
        name: ["par_ligne", "by_col"],
        role: ["VRAI = trier par lignes.", "TRUE = sort by rows."]
      }
    ],
    examples: [
      {
        title: ["Villes triées", "Sorted cities"],
        formula: ["=TRIER(UNIQUE(B2:B9))", "=SORT(UNIQUE(B2:B9))"],
        explanation: ["UNIQUE retire les doublons, puis TRIER range les villes par ordre alphabétique.", "UNIQUE removes the duplicates, then SORT puts the cities in alphabetical order."],
        grid: {
          rows: [
            [["Participant", "Participant"], ["Ville", "City"], null, ["Villes triées", "Sorted cities"]],
            ["Awa", "Dakar"],
            ["Kofi", "Thiès"],
            ["Mariam", "Dakar"],
            ["Ibrahima", "Saint-Louis"],
            ["Fatou", "Ziguinchor"],
            ["Yao", "Thiès"],
            ["Aminata", "Dakar"],
            ["Moussa", "Kaolack"]
          ],
          at: "D2",
          result: [
            ["Dakar"],
            ["Kaolack"],
            ["Saint-Louis"],
            ["Thiès"],
            ["Ziguinchor"]
          ]
        }
      }
    ],
    advanced: {
      title: ["Top 3 des ventes", "Top 3 sales"],
      formula: ["=PRENDRE(TRIER(A2:C11;3;-1);3)", "=TAKE(SORT(A2:C11,3,-1),3)"],
      explanation: ["TRIER classe le tableau selon sa 3e colonne, les ventes, de la plus grande à la plus petite (-1). PRENDRE garde ensuite les 3 premières lignes.", "SORT orders the table by its 3rd column, the sales, from largest to smallest (-1). TAKE then keeps the first 3 rows."],
      grid: {
        rows: [
          [["Nom", "Name"], ["Ville", "City"], ["Ventes", "Sales"], null, ["Nom", "Name"], ["Ville", "City"], ["Ventes", "Sales"]],
          ["Awa", "Dakar", 8200],
          ["Kofi", "Thiès", 5600],
          ["Mariam", "Dakar", 12300],
          ["Ibrahima", "Saint-Louis", 9100],
          ["Fatou", "Thiès", 4300],
          ["Yao", "Dakar", 15800],
          ["Aminata", "Saint-Louis", 7400],
          ["Moussa", "Thiès", 10900],
          ["Khadija", "Dakar", 6700],
          ["Seydou", "Saint-Louis", 3900]
        ],
        at: "E2",
        result: [
          ["Yao", "Dakar", 15800],
          ["Mariam", "Dakar", 12300],
          ["Moussa", "Thiès", 10900]
        ],
        fmt: {
          C: "eur",
          G: "eur"
        },
        note: ["Les 3 meilleurs vendeurs", "The 3 best sellers"],
        noteAt: "E6"
      }
    },
    tips: [
      ["TRIERPAR trie une plage selon une autre.", "SORTBY sorts one range by another."]
    ],
    pitfalls: [
      ["TRIER ne modifie pas la source : c'est une vue, pas un tri destructif.", "SORT doesn't alter the source: it's a view, not a destructive sort."]
    ]
  },
  NETWORKDAYS: {
    desc: ["Compte les jours ouvrés entre deux dates, jours fériés exclus si fournis.", "Counts working days between two dates, optionally excluding holidays."],
    args: [
      {
        name: ["début", "start_date"],
        role: ["Date de début.", "Start date."],
        required: true
      },
      {
        name: ["fin", "end_date"],
        role: ["Date de fin.", "End date."],
        required: true
      },
      {
        name: ["fériés", "holidays"],
        role: ["Plage des jours fériés à exclure.", "Holiday range to exclude."]
      }
    ],
    examples: [
      {
        title: ["Les jours ouvrés d'un mois", "Working days in a month"],
        formula: ["=NB.JOURS.OUVRES(A2;B2)", "=NETWORKDAYS(A2,B2)"],
        explanation: ["Compte les jours du lundi au vendredi entre les deux dates, bornes comprises.", "Counts the days from Monday to Friday between the two dates, both included."],
        grid: {
          rows: [
            [["Début", "Start"], ["Fin", "End"], null, ["Jours ouvrés", "Working days"]],
            ["2026-12-01", "2026-12-31"]
          ],
          at: "D2",
          result: [
            [23]
          ],
          fmt: {
            A: "date",
            B: "date"
          },
          note: ["31 jours, moins 8 jours de week-end", "31 days, minus 8 weekend days"],
          noteAt: "D4"
        }
      }
    ],
    advanced: {
      title: ["Sans les jours fériés", "Without public holidays"],
      formula: ["=NB.JOURS.OUVRES(A2;B2;E2:E3)", "=NETWORKDAYS(A2,B2,E2:E3)"],
      explanation: ["Le 3e argument liste les jours fériés à retirer. Le 25 décembre et le 1er janvier tombent un vendredi : deux jours de moins.", "The 3rd argument lists the holidays to leave out. 25 December and 1 January fall on a Friday: two days fewer."],
      grid: {
        rows: [
          [["Début", "Start"], ["Fin", "End"], ["Jours ouvrés", "Working days"], null, ["Jours fériés", "Holidays"]],
          ["2026-12-01", "2027-01-15", null, null, "2026-12-25"],
          [null, null, null, null, "2027-01-01"]
        ],
        at: "C2",
        result: [
          [32]
        ],
        fmt: {
          A: "date",
          B: "date",
          E: "date"
        },
        note: ["34 sans les jours fériés", "34 without the holidays"],
        noteAt: "C4"
      }
    },
    tips: [
      ["NB.JOURS.OUVRES.INTL choisit quels jours sont le week-end.", "NETWORKDAYS.INTL picks which days are the weekend."]
    ],
    pitfalls: [
      ["Les fériés tombant un week-end ne comptent pas double.", "Holidays falling on weekends aren't double-counted."]
    ]
  },
  EOMONTH: {
    desc: ["Renvoie la date du dernier jour du mois décalé.", "Returns the last day of the offset month."],
    args: [
      {
        name: ["date", "start_date"],
        role: ["Date de départ.", "Start date."],
        required: true
      },
      {
        name: ["mois", "months"],
        role: ["Nombre de mois (+ futur, − passé).", "Months to offset (+ future, − past)."],
        required: true
      }
    ],
    examples: [
      {
        title: ["La fin du mois", "The end of the month"],
        formula: ["=FIN.MOIS(A2;0)", "=EOMONTH(A2,0)"],
        explanation: ["Avec 0, on reste dans le mois de la date : FIN.MOIS renvoie son dernier jour, même en février. La formule est recopiée vers le bas.", "With 0, you stay in the date's month: EOMONTH returns its last day, even in February. The formula is copied down."],
        grid: {
          rows: [
            [["Date", "Date"], ["Fin du mois", "Month end"]],
            ["2026-02-10"],
            ["2026-12-19", "2026-12-31"],
            ["2027-04-05", "2027-04-30"]
          ],
          at: "B2",
          result: [
            ["2026-02-28"]
          ],
          fmt: {
            A: "date",
            B: "date"
          }
        }
      }
    ],
    advanced: {
      title: ["Un échéancier mensuel", "A monthly schedule"],
      formula: ["=FIN.MOIS($A$2;C2)", "=EOMONTH($A$2,C2)"],
      explanation: ["$A$2 reste fixé sur la date de signature, C2 donne le nombre de mois à ajouter. Recopiée vers le bas, la formule donne une échéance par mois.", "$A$2 stays locked on the signing date, C2 gives the number of months to add. Copied down, the formula gives one due date per month."],
      grid: {
        rows: [
          [["Signature", "Signed"], null, ["Mois", "Month"], ["Échéance", "Due date"]],
          ["2027-01-15", null, 1],
          [null, null, 2, "2027-03-31"],
          [null, null, 3, "2027-04-30"],
          [null, null, 4, "2027-05-31"]
        ],
        at: "D2",
        result: [
          ["2027-02-28"]
        ],
        fmt: {
          A: "date",
          D: "date"
        }
      }
    },
    tips: [
      ["MOIS.DECALER conserve le jour (avec ajustements de fin de mois).", "EDATE keeps the day (with end-of-month adjustments)."]
    ],
    pitfalls: [
      ["FIN.MOIS(31/01;1) donne le 28/29 février : normal, pas un bug.", "EOMONTH(31 Jan,1) gives 28/29 Feb: correct, not a bug."]
    ]
  },
  LEFT: {
    desc: ["Extrait les premiers caractères d'un texte.", "Extracts the first characters of a text."],
    args: [
      {
        name: ["texte", "text"],
        role: ["Texte source.", "Source text."],
        required: true
      },
      {
        name: ["nb_caractères", "num_chars"],
        role: ["Nombre de caractères (défaut 1).", "Number of characters (default 1)."]
      }
    ],
    examples: [
      {
        title: ["Les 3 premières lettres", "The first 3 letters"],
        formula: ["=GAUCHE(A2;3)", "=LEFT(A2,3)"],
        explanation: ["Les trois premiers caractères du code donnent la ville. La formule est recopiée vers le bas.", "The code's first three characters give the city. The formula is copied down."],
        grid: {
          rows: [
            [["Code", "Code"], ["Ville", "City"]],
            ["DKR-2041-A"],
            ["THS-1187-B", "THS"],
            ["STL-0932-A", "STL"]
          ],
          at: "B2",
          result: [
            ["DKR"]
          ]
        }
      }
    ],
    advanced: {
      title: ["Une initiale et le nom", "An initial and the last name"],
      formula: ["=GAUCHE(A2;1)&\". \"&B2", "=LEFT(A2,1)&\". \"&B2"],
      explanation: ["GAUCHE prend la première lettre du prénom, puis l'opérateur & colle un point, une espace et le nom.", "LEFT takes the first letter of the first name, then the & operator adds a full stop, a space and the last name."],
      grid: {
        rows: [
          [["Prénom", "First name"], ["Nom", "Last name"], ["Signature", "Signature"]],
          ["Awa", "Diallo"],
          ["Kofi", "Mensah", "K. Mensah"],
          ["Mariam", "Traoré", "M. Traoré"],
          ["Yao", "Kouassi", "Y. Kouassi"]
        ],
        at: "C2",
        result: [
          ["A. Diallo"]
        ]
      }
    },
    tips: [
      ["GAUCHE sans 2e argument renvoie 1 caractère.", "LEFT without a 2nd argument returns 1 character."]
    ],
    pitfalls: [
      ["Si le texte est plus court, LEFT renvoie le texte entier (pas d'erreur).", "If the text is shorter, LEFT returns all of it (no error)."]
    ]
  },
  MID: {
    desc: ["Extrait un segment de texte à partir d'un rang donné.", "Extracts a substring starting at a given position."],
    args: [
      {
        name: ["texte", "text"],
        role: ["Texte source.", "Source text."],
        required: true
      },
      {
        name: ["premier_car", "start_num"],
        role: ["Position du 1er caractère.", "Position of the 1st character."],
        required: true
      },
      {
        name: ["nb_caractères", "num_chars"],
        role: ["Longueur à extraire.", "How many characters to extract."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Le milieu d'un code", "The middle of a code"],
        formula: ["=STXT(A2;5;4)", "=MID(A2,5,4)"],
        explanation: ["À partir du 5e caractère, on en prend 4 : le numéro, entre les deux tirets.", "Starting at the 5th character, take 4: the number, between the two dashes."],
        grid: {
          rows: [
            [["Code", "Code"], ["Numéro", "Number"]],
            ["DKR-2041-A"],
            ["THS-1187-B", "1187"],
            ["STL-0932-A", "0932"]
          ],
          at: "B2",
          result: [
            ["2041"]
          ]
        }
      }
    ],
    advanced: {
      title: ["Tout ce qui suit le tiret", "Everything after the dash"],
      formula: ["=STXT(A2;TROUVE(\"-\";A2)+1;99)", "=MID(A2,FIND(\"-\",A2)+1,99)"],
      explanation: ["TROUVE donne la position du tiret, STXT commence juste après. Le 99 veut dire « jusqu'au bout » : les libellés n'ont pas tous la même longueur.", "FIND gives the dash's position, MID starts just after it. The 99 means \"to the end\": the labels aren't all the same length."],
      grid: {
        rows: [
          [["Libellé", "Label"], ["Article", "Item"]],
          [["Réf-Cahier A4", "Ref-A4 notebook"]],
          [["Lot-Stylos bleus", "Pack-Blue pens"], ["Stylos bleus", "Blue pens"]],
          [["Kit-Classeur", "Kit-Binder"], ["Classeur", "Binder"]]
        ],
        at: "B2",
        result: [
          [["Cahier A4", "A4 notebook"]]
        ]
      }
    },
    tips: [
      ["TROUVE/CHERCHE donnent la position : parfaits partenaires de STXT.", "FIND/SEARCH give the position: perfect MID partners."]
    ],
    pitfalls: [
      ["STXT compte à partir de 1, pas de 0.", "MID counts from 1, not 0."]
    ]
  },
  PROPER: {
    desc: ["Met une majuscule au début de chaque mot.", "Capitalizes the first letter of every word."],
    args: [
      {
        name: ["texte", "text"],
        role: ["Texte à convertir.", "Text to convert."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Des noms bien écrits", "Properly written names"],
        formula: ["=NOMPROPRE(A2)", "=PROPER(A2)"],
        explanation: ["Une majuscule au début de chaque mot, des minuscules ailleurs. La formule est recopiée vers le bas.", "A capital at the start of each word, lower case elsewhere. The formula is copied down."],
        grid: {
          rows: [
            [["Saisie", "Entry"], ["Corrigé", "Fixed"]],
            ["awa diallo"],
            ["KOFI MENSAH", "Kofi Mensah"],
            ["mariam TRAORÉ", "Mariam Traoré"]
          ],
          at: "B2",
          result: [
            ["Awa Diallo"]
          ]
        }
      }
    ],
    advanced: {
      title: ["Nettoyer en deux temps", "Cleaning in two steps"],
      formula: ["=NOMPROPRE(SUPPRESPACE(A2))", "=PROPER(TRIM(A2))"],
      explanation: ["SUPPRESPACE retire les espaces au début, à la fin et en double, puis NOMPROPRE remet les majuscules.", "TRIM removes spaces at the start, at the end and doubled ones, then PROPER fixes the capitals."],
      grid: {
        rows: [
          [["Saisie", "Entry"], ["Corrigé", "Fixed"]],
          ["  awa   diallo "],
          [" KOFI  mensah", "Kofi Mensah"]
        ],
        at: "B2",
        result: [
          ["Awa Diallo"]
        ],
        note: ["Espaces en trop et majuscules corrigés", "Extra spaces and capitals fixed"],
        noteAt: "B5"
      }
    },
    tips: [
      ["NOMPROPRE force aussi la majuscule après un tiret.", "PROPER also capitalizes after a hyphen."]
    ],
    pitfalls: [
      ["« McDONALD » devient « Mcdonald » : corrigez les cas particuliers à la main.", "\"McDONALD\" becomes \"Mcdonald\": fix special cases by hand."]
    ]
  },
  DATE: {
    desc: ["Construit une date à partir d'année, mois et jour.", "Builds a date from year, month and day."],
    args: [
      {
        name: ["année", "year"],
        role: ["Année (0-1899 → +1900).", "Year (0-1899 → +1900)."],
        required: true
      },
      {
        name: ["mois", "month"],
        role: ["Mois (1-12, déborde proprement).", "Month (1-12, overflows neatly)."],
        required: true
      },
      {
        name: ["jour", "day"],
        role: ["Jour du mois.", "Day of the month."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Assembler une date", "Building a date"],
        formula: ["=DATE(A2;B2;C2)", "=DATE(A2,B2,C2)"],
        explanation: ["L'année, le mois et le jour sont dans trois cellules : DATE en fait une vraie date, qu'Excel sait trier et calculer.", "The year, month and day are in three cells: DATE turns them into a real date that Excel can sort and calculate."],
        grid: {
          rows: [
            [["Année", "Year"], ["Mois", "Month"], ["Jour", "Day"], ["Date", "Date"]],
            [2026, 12, 18]
          ],
          at: "D2",
          result: [
            ["2026-12-18"]
          ],
          fmt: {
            D: "date"
          }
        }
      }
    ],
    advanced: {
      title: ["Le 1er du mois suivant", "The 1st of next month"],
      formula: ["=DATE(ANNEE(A2);MOIS(A2)+1;1)", "=DATE(YEAR(A2),MONTH(A2)+1,1)"],
      explanation: ["On reprend l'année et le mois de la date, on ajoute 1 au mois et on fixe le jour à 1. Un mois 13 passe tout seul en janvier de l'année suivante.", "Take the date's year and month, add 1 to the month and set the day to 1. A 13th month rolls over to January of the next year on its own."],
      grid: {
        rows: [
          [["Date", "Date"], ["1er du mois suivant", "1st of next month"]],
          ["2026-12-18"],
          ["2027-03-31", "2027-04-01"],
          ["2027-06-05", "2027-07-01"]
        ],
        at: "B2",
        result: [
          ["2027-01-01"]
        ],
        fmt: {
          A: "date",
          B: "date"
        },
        note: ["Décembre + 1 = janvier 2027", "December + 1 = January 2027"],
        noteAt: "D2"
      }
    },
    tips: [
      ["DATE(2026;13;1) = 1er janvier 2027 : Excel déborde les mois.", "DATE(2026,13,1) = 1 Jan 2027: Excel overflows months."]
    ],
    pitfalls: [
      ["Les dates Excel sont des nombres : formatez-les en date pour les lire.", "Excel dates are numbers: format them as dates to read them."]
    ]
  },
  LET: {
    desc: ["Nomme des sous-résultats pour éviter les répétitions et rendre la formule lisible.", "Names intermediate results to avoid repetition and keep formulas readable."],
    args: [
      {
        name: ["nom1; valeur1", "name1; value1"],
        role: ["Première paire nom/valeur.", "First name/value pair."],
        required: true
      },
      {
        name: ["nom2; valeur2…", "name2; value2…"],
        role: ["Paires supplémentaires.", "Further pairs."]
      },
      {
        name: ["calcul", "calculation"],
        role: ["Formule finale utilisant les noms.", "Final formula using the names."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Nommer un calcul", "Naming a calculation"],
        formula: ["=LET(total;SOMME(B2:B5);total*1,2)", "=LET(total,SUM(B2:B5),total*1.2)"],
        explanation: ["LET calcule la somme une seule fois et l'appelle « total ». La dernière partie utilise ce nom : total × 1,2.", "LET works out the sum once and calls it \"total\". The last part uses that name: total × 1.2."],
        grid: {
          rows: [
            [["Poste", "Item"], ["Montant HT", "Amount excl. VAT"], null, ["Total TTC", "Total incl. VAT"]],
            [["Formation", "Training"], 100],
            [["Fournitures", "Supplies"], 250],
            [["Transport", "Transport"], 80],
            [["Repas", "Meals"], 170]
          ],
          at: "D2",
          result: [
            [720]
          ],
          fmt: {
            B: "eur",
            D: "eur"
          },
          note: ["600 € × 1,2", "€600 × 1.2"],
          noteAt: "D4"
        }
      }
    ],
    advanced: {
      title: ["Une recherche qui se lit", "A lookup you can read"],
      formula: ["=LET(code;E2;RECHERCHEX(code;A2:A7;C2:C7))", "=LET(code,E2,XLOOKUP(code,A2:A7,C2:C7))"],
      explanation: ["Le nom « code » dit à quoi sert E2. Dans une longue formule, ça évite de se demander ce que contient chaque cellule.", "The name \"code\" says what E2 is for. In a long formula, it saves you wondering what each cell holds."],
      grid: {
        rows: [
          [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Code cherché", "Code"], ["Prix", "Price"]],
          ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-104"],
          ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
          ["P-103", ["Classeur", "Binder"], 3.2],
          ["P-104", ["Calculatrice", "Calculator"], 12.9],
          ["P-105", ["Agrafeuse", "Stapler"], 6.5],
          ["P-106", ["Règle", "Ruler"], 1.2]
        ],
        at: "F2",
        result: [
          [12.9]
        ],
        fmt: {
          C: "eur2",
          F: "eur2"
        }
      }
    },
    tips: [
      ["LET accélère sans STXT partout : chaque nom est calculé une fois.", "LET speeds things up: each name is computed once."]
    ],
    pitfalls: [
      ["Les noms ne doivent pas ressembler à des références (A1, R1C1…).", "Names must not look like references (A1, R1C1…)."]
    ]
  },
  LAMBDA: {
    desc: ["Crée votre propre fonction réutilisable dans une cellule.", "Creates your own reusable function inside a cell."],
    args: [
      {
        name: ["param1…", "param1…"],
        role: ["Paramètres de votre fonction.", "Your function's parameters."],
        required: true
      },
      {
        name: ["calcul", "calculation"],
        role: ["Formule utilisant les paramètres.", "Formula using the parameters."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Une fonction à usage unique", "A one-off function"],
        formula: ["=LAMBDA(x;x*1,2)(A2)", "=LAMBDA(x,x*1.2)(A2)"],
        explanation: ["LAMBDA définit le calcul (x × 1,2), et les parenthèses qui suivent lui donnent sa valeur : A2.", "LAMBDA defines the calculation (x × 1.2), and the brackets that follow give it its value: A2."],
        grid: {
          rows: [
            [["Montant HT", "Excl. VAT"], ["TTC", "Incl. VAT"]],
            [100]
          ],
          at: "B2",
          result: [
            [120]
          ],
          fmt: {
            A: "eur",
            B: "eur"
          },
          check: false
        }
      }
    ],
    advanced: {
      title: ["Votre propre fonction TTC", "Your own VAT function"],
      formula: ["=LAMBDA(montant;taux;montant*(1+taux))(A2;B2)", "=LAMBDA(amount,rate,amount*(1+rate))(A2,B2)"],
      explanation: ["Enregistrez la partie LAMBDA(…) dans le Gestionnaire de noms sous le nom TTC : vous pourrez écrire =TTC(A2;B2) dans tout le classeur.", "Save the LAMBDA(…) part in the Name Manager as VAT: you can then write =VAT(A2,B2) anywhere in the workbook."],
      grid: {
        rows: [
          [["Montant HT", "Excl. VAT"], ["Taux", "Rate"], ["TTC", "Incl. VAT"]],
          [100, 0.2],
          [250, 0.1, 275],
          [80, 0.055, 84.4]
        ],
        at: "C2",
        result: [
          [120]
        ],
        fmt: {
          A: "eur",
          B: "pct",
          C: "eur2"
        },
        check: false
      }
    },
    tips: [
      ["Nommez-la TVA puis =TVA(A2;0,2) : votre fonction devient native.", "Name it VAT then =VAT(A2,0.2): your function becomes native."]
    ],
    pitfalls: [
      ["LAMBDA exige Microsoft 365 / Excel 2024+.", "LAMBDA needs Microsoft 365 / Excel 2024+."]
    ]
  },
  SEQUENCE: {
    desc: ["Génère une suite de nombres (tableau dynamique).", "Generates a sequence of numbers (dynamic array)."],
    args: [
      {
        name: ["lignes", "rows"],
        role: ["Nombre de lignes.", "Number of rows."],
        required: true
      },
      {
        name: ["colonnes", "cols"],
        role: ["Nombre de colonnes (défaut 1).", "Number of columns (default 1)."]
      },
      {
        name: ["début", "start"],
        role: ["Premier nombre (défaut 1).", "First number (default 1)."]
      },
      {
        name: ["pas", "step"],
        role: ["Pas d'incrément (défaut 1).", "Step increment (default 1)."]
      }
    ],
    examples: [
      {
        title: ["Une suite de 1 à 5", "A series from 1 to 5"],
        formula: ["=SEQUENCE(5)", "=SEQUENCE(5)"],
        explanation: ["Une seule formule remplit cinq cellules vers le bas : 1, 2, 3, 4, 5.", "A single formula fills five cells downwards: 1, 2, 3, 4, 5."],
        grid: {
          rows: [
            [["N°", "No."]]
          ],
          at: "A2",
          result: [
            [1],
            [2],
            [3],
            [4],
            [5]
          ],
          note: ["Une formule, cinq cellules", "One formula, five cells"],
          noteAt: "C3"
        }
      }
    ],
    advanced: {
      title: ["Les 7 jours d'une semaine", "The 7 days of a week"],
      formula: ["=SEQUENCE(7;1;A2;1)", "=SEQUENCE(7,1,A2,1)"],
      explanation: ["7 lignes, 1 colonne, en partant de la date de A2 et en ajoutant 1 jour à chaque ligne.", "7 rows, 1 column, starting from A2's date and adding 1 day on each row."],
      grid: {
        rows: [
          [["Lundi", "Monday"], null, ["La semaine", "The week"]],
          ["2026-12-21"]
        ],
        at: "C2",
        result: [
          ["2026-12-21"],
          ["2026-12-22"],
          ["2026-12-23"],
          ["2026-12-24"],
          ["2026-12-25"],
          ["2026-12-26"],
          ["2026-12-27"]
        ],
        fmt: {
          A: "date",
          C: "date"
        }
      }
    },
    tips: [
      ["SEQUENCE + CHOISIRCOLS construit des grilles entières.", "SEQUENCE + CHOOSECOLS builds whole grids."]
    ],
    pitfalls: [
      ["SEQUENCE déborde : gardez de la place dessous.", "SEQUENCE spills: leave room below."]
    ]
  },
  TEXTSPLIT: {
    desc: ["Découpe un texte en colonnes/lignes selon un délimiteur (dynamique).", "Splits text into columns/rows by a delimiter (dynamic)."],
    args: [
      {
        name: ["texte", "text"],
        role: ["Texte à découper.", "Text to split."],
        required: true
      },
      {
        name: ["délimiteur_colonnes", "col_delimiter"],
        role: ["Séparateur de colonnes (ex. \";\").", "Column separator (e.g. \";\")."],
        required: true
      },
      {
        name: ["délimiteur_lignes", "row_delimiter"],
        role: ["Séparateur de lignes.", "Row separator."]
      }
    ],
    examples: [
      {
        title: ["Une liste en colonnes", "A list into columns"],
        formula: ["=FRACTIONNER.TEXTE(A2;\";\")", "=TEXTSPLIT(A2,\";\")"],
        explanation: ["Chaque point-virgule marque une coupure : les trois villes se répartissent sur trois colonnes.", "Each semicolon marks a split: the three cities spread over three columns."],
        grid: {
          rows: [
            [["Texte", "Text"], null, ["Ville 1", "City 1"], ["Ville 2", "City 2"], ["Ville 3", "City 3"]],
            ["Dakar;Thiès;Saint-Louis"]
          ],
          at: "C2",
          result: [
            ["Dakar", "Thiès", "Saint-Louis"]
          ],
          note: ["Un seul texte, trois cellules", "One text, three cells"],
          noteAt: "C4"
        }
      }
    ],
    advanced: {
      title: ["Découper en lignes et en colonnes", "Split into rows and columns"],
      formula: ["=FRACTIONNER.TEXTE(A2;\",\";\";\")", "=TEXTSPLIT(A2,\",\",\";\")"],
      explanation: ["Le 2e argument coupe en colonnes (la virgule), le 3e coupe en lignes (le point-virgule). Le texte devient un vrai tableau.", "The 2nd argument splits into columns (the comma), the 3rd into rows (the semicolon). The text becomes a real table."],
      grid: {
        rows: [
          [["Texte", "Text"], null, ["Nom", "Name"], ["Ville", "City"]],
          ["Awa,Dakar;Kofi,Thiès;Mariam,Saint-Louis"]
        ],
        at: "C2",
        result: [
          ["Awa", "Dakar"],
          ["Kofi", "Thiès"],
          ["Mariam", "Saint-Louis"]
        ],
        note: ["Un texte, un tableau de 3 lignes", "One text, a 3-row table"],
        noteAt: "C6"
      }
    },
    tips: [
      ["Combiné à FILTRE : découpez puis nettoyez en une formule.", "Combined with FILTER: split then clean in one formula."]
    ],
    pitfalls: [
      ["Nécessite Microsoft 365 récent.", "Needs a recent Microsoft 365."]
    ]
  },
  PMT: {
    desc: ["Calcule la mensualité constante d'un emprunt.", "Computes the constant monthly payment of a loan."],
    args: [
      {
        name: ["taux", "rate"],
        role: ["Taux périodique (annuel/12 pour du mensuel).", "Periodic rate (annual/12 for monthly)."],
        required: true
      },
      {
        name: ["npm", "nper"],
        role: ["Nombre total de périodes.", "Total number of periods."],
        required: true
      },
      {
        name: ["va", "pv"],
        role: ["Valeur actuelle (le prêt, en négatif).", "Present value (the loan, negative)."],
        required: true
      },
      {
        name: ["vc", "fv"],
        role: ["Valeur future cible (défaut 0).", "Target future value (default 0)."]
      }
    ],
    examples: [
      {
        title: ["La mensualité d'un prêt", "A loan's monthly payment"],
        formula: ["=VPM(B3/12;B4*12;-B2)", "=PMT(B3/12,B4*12,-B2)"],
        explanation: ["Le taux annuel est divisé par 12 et la durée multipliée par 12, pour raisonner en mois. Le capital est négatif : c'est l'argent reçu.", "The yearly rate is divided by 12 and the term multiplied by 12, to work in months. The capital is negative: it's money received."],
        grid: {
          rows: [
            [["Paramètre", "Setting"], ["Valeur", "Value"], null, ["Mensualité", "Monthly payment"]],
            [["Capital", "Capital"], 10000],
            [["Taux annuel", "Yearly rate"], 0.05],
            [["Durée (ans)", "Term (years)"], 5]
          ],
          at: "D2",
          result: [
            [188.7123364401099]
          ],
          fmt: {
            B2: "eur",
            B3: "pct",
            D: "eur2"
          },
          note: ["60 mensualités", "60 monthly payments"],
          noteAt: "D4"
        }
      }
    ],
    advanced: {
      title: ["Combien emprunter ?", "How much can you borrow?"],
      formula: ["=VA(B3/12;B4*12;-B2)", "=PV(B3/12,B4*12,-B2)"],
      explanation: ["La question inverse : avec 600 € par mois pendant 20 ans à 4 %, VA donne le capital qu'on peut emprunter.", "The reverse question: with €600 a month for 20 years at 4%, PV gives the capital you can borrow."],
      grid: {
        rows: [
          [["Paramètre", "Setting"], ["Valeur", "Value"], null, ["Capital possible", "Possible capital"]],
          [["Mensualité", "Monthly payment"], 600],
          [["Taux annuel", "Yearly rate"], 0.04],
          [["Durée (ans)", "Term (years)"], 20]
        ],
        at: "D2",
        result: [
          [99013.11494610336]
        ],
        fmt: {
          B2: "eur",
          B3: "pct",
          D: "eur2"
        }
      }
    },
    tips: [
      ["VPM renvoie un négatif : les remboursements sont des sorties.", "PMT returns a negative: repayments are outflows."]
    ],
    pitfalls: [
      ["Oublier de diviser le taux annuel par 12 fausse tout.", "Forgetting to divide the annual rate by 12 wrecks everything."]
    ]
  },
  NPV: {
    desc: ["Calcule la valeur actuelle nette d'une série de flux.", "Computes the net present value of a cash-flow series."],
    args: [
      {
        name: ["taux", "rate"],
        role: ["Taux d'actualisation.", "Discount rate."],
        required: true
      },
      {
        name: ["valeur1…", "value1…"],
        role: ["Flux annuels (années 1, 2, 3…).", "Yearly flows (years 1, 2, 3…)."],
        required: true
      }
    ],
    examples: [
      {
        title: ["La valeur actuelle de flux futurs", "The present value of future cash flows"],
        formula: ["=VAN(E2;B2:B4)", "=NPV(E2,B2:B4)"],
        explanation: ["Chaque flux est ramené à aujourd'hui avec le taux de 8 % : plus il est lointain, moins il vaut.", "Each cash flow is brought back to today at 8%: the further away it is, the less it's worth."],
        grid: {
          rows: [
            [["Année", "Year"], ["Flux", "Cash flow"], null, null, ["Taux", "Rate"], ["VAN", "NPV"]],
            [1, 1000, null, null, 0.08],
            [2, 1200],
            [3, 1300]
          ],
          at: "F2",
          result: [
            [2986.714423614286]
          ],
          fmt: {
            B: "eur",
            E: "pct",
            F: "eur2"
          },
          note: ["3 500 € reçus, 2 987 € aujourd'hui", "€3,500 received, €2,987 today"],
          noteAt: "E4"
        }
      }
    ],
    advanced: {
      title: ["Avec l'investissement de départ", "With the initial investment"],
      formula: ["=VAN(E2;B3:B7)+B2", "=NPV(E2,B3:B7)+B2"],
      explanation: ["VAN actualise à partir de l'année 1. L'investissement de l'année 0 est déjà à sa valeur du jour : on l'ajoute après, sans l'actualiser.", "NPV discounts from year 1. The year-0 investment is already at today's value: add it afterwards, without discounting it."],
      grid: {
        rows: [
          [["Année", "Year"], ["Flux", "Cash flow"], null, null, ["Taux", "Rate"], ["VAN", "NPV"]],
          [0, -5000, null, null, 0.08],
          [1, 1000],
          [2, 1200],
          [3, 1300],
          [4, 1400],
          [5, 1500]
        ],
        at: "F2",
        result: [
          [36.63101307995021]
        ],
        fmt: {
          B: "eur",
          E: "pct",
          F: "eur2"
        },
        note: ["Positive : le projet rapporte plus de 8 %", "Positive: the project earns more than 8%"],
        noteAt: "E4"
      }
    },
    tips: [
      ["VAN suppose des flux annuels réguliers ; sinon VAN.PAIEMENTS (datés).", "NPV assumes regular yearly flows; otherwise XNPV (dated)."]
    ],
    pitfalls: [
      ["VAN actualise le 1er flux d'une période : mettez l'investissement hors VAN.", "NPV discounts the first flow by a period: keep the investment outside NPV."]
    ]
  },
  MEDIAN: {
    desc: ["Renvoie la valeur centrale d'une série (robuste aux extrêmes).", "Returns the middle value of a series (outlier-proof)."],
    args: [
      {
        name: ["nombre1", "number1"],
        role: ["Première valeur ou plage.", "First value or range."],
        required: true
      },
      {
        name: ["nombre2…", "number2…"],
        role: ["Autres valeurs.", "More values."]
      }
    ],
    examples: [
      {
        title: ["Le revenu médian", "The median income"],
        formula: ["=MEDIANE(B2:B8)", "=MEDIAN(B2:B8)"],
        explanation: ["La moitié gagne moins, l'autre moitié gagne plus. Contrairement à la moyenne, un très gros revenu ne la tire pas vers le haut.", "Half earn less, the other half earn more. Unlike the average, one very large income doesn't pull it up."],
        grid: {
          rows: [
            [["Nom", "Name"], ["Revenu", "Income"], null, ["Médiane", "Median"]],
            ["Awa", 1200],
            ["Kofi", 1500],
            ["Mariam", 1350],
            ["Ibrahima", 4800],
            ["Fatou", 1600],
            ["Yao", 1250],
            ["Aminata", 1400]
          ],
          at: "D2",
          result: [
            [1400]
          ],
          fmt: {
            B: "eur",
            D: "eur"
          },
          note: ["La moyenne, elle, fait 1 871 €", "The average is €1,871"],
          noteAt: "D4"
        }
      }
    ],
    advanced: {
      title: ["La médiane d'un groupe", "A group's median"],
      formula: ["=MEDIANE(FILTRE(C2:C8;B2:B8=\"Actif\"))", "=MEDIAN(FILTER(C2:C8,B2:B8=\"Active\"))"],
      explanation: ["FILTRE ne garde que les revenus des membres actifs, puis MEDIANE calcule leur médiane.", "FILTER keeps only the active members' incomes, then MEDIAN works out their median."],
      grid: {
        rows: [
          [["Nom", "Name"], ["Statut", "Status"], ["Revenu", "Income"], null, ["Médiane des actifs", "Active median"]],
          ["Awa", ["Actif", "Active"], 1200],
          ["Kofi", ["Actif", "Active"], 1500],
          ["Mariam", ["Actif", "Active"], 1350],
          ["Ibrahima", ["Inactif", "Inactive"], 4800],
          ["Fatou", ["Inactif", "Inactive"], 1600],
          ["Yao", ["Actif", "Active"], 1250],
          ["Aminata", ["Actif", "Active"], 1400]
        ],
        at: "E2",
        result: [
          [1350]
        ],
        fmt: {
          C: "eur",
          E: "eur"
        }
      }
    },
    tips: [
      ["Préférez la médiane à la moyenne dès qu'il y a des extrêmes.", "Prefer the median over the mean whenever outliers exist."]
    ],
    pitfalls: [
      ["MEDIANE d'un nombre pair moyen les deux valeurs centrales.", "MEDIAN of an even count averages the two middle values."]
    ]
  },
  CORREL: {
    desc: ["Mesure la corrélation linéaire entre deux séries (−1 à 1).", "Measures the linear correlation between two series (−1 to 1)."],
    args: [
      {
        name: ["plage1", "array1"],
        role: ["Première série.", "First series."],
        required: true
      },
      {
        name: ["plage2", "array2"],
        role: ["Seconde série (même taille).", "Second series (same size)."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Publicité et ventes", "Advertising and sales"],
        formula: ["=COEFFICIENT.CORRELATION(B2:B7;C2:C7)", "=CORREL(B2:B7,C2:C7)"],
        explanation: ["Un résultat proche de 1 : quand la publicité augmente, les ventes augmentent aussi. Attention, ça ne prouve pas que l'une cause l'autre.", "A result close to 1: when advertising goes up, sales go up too. Careful, it doesn't prove that one causes the other."],
        grid: {
          rows: [
            [["Mois", "Month"], ["Publicité", "Advertising"], ["Ventes", "Sales"], null, ["Corrélation", "Correlation"]],
            [["Janv.", "Jan"], 200, 2400],
            [["Févr.", "Feb"], 350, 3100],
            [["Mars", "Mar"], 150, 2100],
            [["Avr.", "Apr"], 400, 3500],
            [["Mai", "May"], 300, 2900],
            [["Juin", "Jun"], 250, 2600]
          ],
          at: "E2",
          result: [
            [0.9956524792248984]
          ],
          fmt: {
            B: "eur",
            C: "eur",
            E: "dec2"
          },
          note: ["Très forte relation positive", "Very strong positive link"],
          noteAt: "E4"
        }
      }
    ],
    advanced: {
      title: ["Comparer plusieurs facteurs", "Comparing several factors"],
      formula: ["=COEFFICIENT.CORRELATION(B2:B7;$D$2:$D$7)", "=CORREL(B2:B7,$D$2:$D$7)"],
      explanation: ["$D$2:$D$7 reste fixé sur les ventes. Recopiée à droite, la formule passe de la publicité aux jours de promotion, beaucoup moins liés aux ventes.", "$D$2:$D$7 stays locked on sales. Copied to the right, the formula moves from advertising to promotion days, much less linked to sales."],
      grid: {
        rows: [
          [["Mois", "Month"], ["Publicité", "Advertising"], ["Jours de promo", "Promo days"], ["Ventes", "Sales"], null, ["Publicité", "Advertising"], ["Promo", "Promo"]],
          [["Janv.", "Jan"], 200, 3, 2400, null, null, -0.4397670822023902],
          [["Févr.", "Feb"], 350, 1, 3100],
          [["Mars", "Mar"], 150, 4, 2100],
          [["Avr.", "Apr"], 400, 2, 3500],
          [["Mai", "May"], 300, 5, 2900],
          [["Juin", "Jun"], 250, 2, 2600]
        ],
        at: "F2",
        copied: "F2:G2",
        result: [
          [0.9956524792248984]
        ],
        fmt: {
          B: "eur",
          D: "eur",
          F: "dec2",
          G: "dec2"
        },
        note: ["Proche de 0 : lien faible", "Close to 0: weak link"],
        noteAt: "F4"
      }
    },
    tips: [
      ["Corrélation ≠ causalité : vérifiez toujours le contexte.", "Correlation ≠ causation: always check the context."]
    ],
    pitfalls: [
      ["Une corrélation sur 3 points ne signifie presque rien.", "A correlation on 3 points means almost nothing."]
    ]
  },
  "STDEV.S": {
    desc: ["Écart-type d'un échantillon (la version la plus courante).", "Standard deviation of a sample (the most common flavour)."],
    args: [
      {
        name: ["nombre1", "number1"],
        role: ["Première valeur ou plage.", "First value or range."],
        required: true
      },
      {
        name: ["nombre2…", "number2…"],
        role: ["Autres valeurs.", "More values."]
      }
    ],
    examples: [
      {
        title: ["La dispersion des notes", "How spread out grades are"],
        formula: ["=ECARTYPE.STANDARD(B2:B7)", "=STDEV.S(B2:B7)"],
        explanation: ["En moyenne, les notes s'écartent d'environ 3,3 points de la moyenne (11,75). Plus l'écart-type est grand, plus les notes sont dispersées.", "On average, grades are about 3.3 points away from the mean (11.75). The bigger the standard deviation, the more spread out the grades."],
        grid: {
          rows: [
            [["Élève", "Student"], ["Note", "Grade"], null, ["Écart-type", "Std dev"]],
            ["Awa", 12],
            ["Kofi", 8.5],
            ["Mariam", 17],
            ["Ibrahima", 9],
            ["Fatou", 10],
            ["Yao", 14]
          ],
          at: "D2",
          result: [
            [3.2825295124339706]
          ],
          fmt: {
            D: "dec2"
          }
        }
      }
    ],
    advanced: {
      title: ["Le coefficient de variation", "The coefficient of variation"],
      formula: ["=ECARTYPE.STANDARD(B2:B7)/MOYENNE(B2:B7)", "=STDEV.S(B2:B7)/AVERAGE(B2:B7)"],
      explanation: ["L'écart-type divisé par la moyenne donne une dispersion en pourcentage, qu'on peut comparer entre deux classes notées différemment.", "The standard deviation divided by the mean gives a spread as a percentage, which you can compare between two classes graded differently."],
      grid: {
        rows: [
          [["Élève", "Student"], ["Note", "Grade"], null, ["Variation", "Variation"]],
          ["Awa", 12],
          ["Kofi", 8.5],
          ["Mariam", 17],
          ["Ibrahima", 9],
          ["Fatou", 10],
          ["Yao", 14]
        ],
        at: "D2",
        result: [
          [0.2793642138241677]
        ],
        fmt: {
          D: "pct1"
        }
      }
    },
    tips: [
      ["ECARTYPE.STANDARD pour un échantillon ; ECARTYPE.PEARSON si population complète.", "STDEV.S for a sample; STDEV.P for a full population."]
    ],
    pitfalls: [
      ["Choisir .S ou .P change peu dès 30 points, mais tranchez en connaissance de cause.", "Choosing .S vs .P matters little past 30 points, but choose knowingly."]
    ]
  }
};
