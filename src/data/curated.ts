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
        explanation: ["Additionne toutes les ventes, de B2 à B7.", "Adds up every sale, from B2 to B7."]
      },
      {
        title: ["Additionner deux plages", "Adding two ranges"],
        formula: ["=SOMME(B2:B4;C2:C4)", "=SUM(B2:B4,C2:C4)"],
        explanation: ["Chaque plage est un argument, séparé par un point-virgule. SOMME les additionne toutes.", "Each range is an argument, separated by a comma. SUM adds them all up."]
      }
    ],
    advanced: {
      title: ["Somme sous condition dynamique", "Dynamic conditional sum"],
      formula: ["=SOMME(FILTRE(B2:B7;A2:A7=\"Dakar\"))", "=SUM(FILTER(B2:B7,A2:A7=\"Dakar\"))"],
      explanation: ["FILTRE ne garde que les ventes de Dakar, puis SOMME les totalise. Pratique quand la condition est plus complexe qu'un simple critère.", "FILTER keeps only the Dakar sales, then SUM adds them up. Handy when the condition is more complex than a simple criterion."]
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
        explanation: ["Si la note est d'au moins 10, SI affiche « Admis », sinon « Refusé ». La formule est recopiée vers le bas.", "If the grade is at least 10, IF shows \"Pass\", otherwise \"Fail\". The formula is copied down."]
      }
    ],
    advanced: {
      title: ["Plusieurs cas avec SI.CONDITIONS", "Several cases with IFS"],
      formula: ["=SI.CONDITIONS(B2>=16;\"Très bien\";B2>=12;\"Bien\";B2>=10;\"Passable\";VRAI;\"Refusé\")", "=IFS(B2>=16,\"Very good\",B2>=12,\"Good\",B2>=10,\"Fair\",TRUE,\"Fail\")"],
      explanation: ["Les conditions sont testées dans l'ordre et la première vraie l'emporte. Le VRAI final joue le rôle de « sinon ».", "Conditions are tested in order and the first true one wins. The final TRUE acts as \"otherwise\"."]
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
        explanation: ["Cherche le code de E2 dans la colonne A et renvoie le prix de la même ligne. Si le code n'existe pas, on lit « Introuvable ».", "Looks for E2's code in column A and returns the price on the same row. If the code doesn't exist, it says \"Not found\"."]
      }
    ],
    advanced: {
      title: ["La dernière occurrence", "The last match"],
      formula: ["=RECHERCHEX(D2;A2:A7;B2:B7;;0;-1)", "=XLOOKUP(D2,A2:A7,B2:B7,,0,-1)"],
      explanation: ["Le 6e argument à -1 fait chercher depuis le bas : on obtient le dernier versement de Kofi, pas le premier. Le 4e argument est laissé vide et le 5e, 0, demande une correspondance exacte.", "The 6th argument set to -1 searches from the bottom: you get Kofi's last payment, not the first. The 4th argument is left empty and the 5th, 0, asks for an exact match."]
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
        explanation: ["Additionne la colonne B, mais seulement sur les lignes où la colonne A vaut « Dakar ».", "Adds up column B, but only on the rows where column A is \"Dakar\"."]
      }
    ],
    advanced: {
      title: ["Le critère dans une cellule", "The criterion in a cell"],
      formula: ["=SOMME.SI(A2:A7;D2;B2:B7)", "=SUMIF(A2:A7,D2,B2:B7)"],
      explanation: ["Le critère n'est plus écrit dans la formule : il vient de D2. Tapez une autre ville en D2, le total suit.", "The criterion is no longer written in the formula: it comes from D2. Type another city in D2 and the total follows."]
    },
    tips: [
      ["Pour plusieurs critères, passez à SOMME.SI.ENS.", "For several criteria, switch to SUMIFS."]
    ],
    pitfalls: [
      ["Attention aux espaces cachés dans les critères texte (« Paris » ≠ « Paris »).", "Watch out for hidden spaces in text criteria (\"Paris\" ≠ \"Paris \")."]
    ]
  },
  AVERAGEIF: {
    desc: ["Fait la moyenne des seules valeurs qui répondent à un critère.", "Averages only the values that meet a criterion."],
    args: [
      {
        name: ["plage", "range"],
        role: ["Plage testée par le critère.", "Range tested by the criterion."],
        required: true
      },
      {
        name: ["critère", "criteria"],
        role: ["Condition (ex. \"Dakar\", \">=10\", \"<>0\").", "Condition (e.g. \"Dakar\", \">=10\", \"<>0\")."],
        required: true
      },
      {
        name: ["plage_moyenne", "average_range"],
        role: ["Plage dont on fait la moyenne (sinon = plage).", "Range to average (defaults to range)."]
      }
    ],
    examples: [
      {
        title: ["La moyenne d'une ville", "One city's average"],
        formula: ["=MOYENNE.SI(A2:A7;\"Dakar\";B2:B7)", "=AVERAGEIF(A2:A7,\"Dakar\",B2:B7)"],
        explanation: ["Fait la moyenne de la colonne B, mais seulement sur les lignes où la colonne A vaut « Dakar ». Même ordre que SOMME.SI.", "Averages column B, but only on the rows where column A is \"Dakar\". Same order as SUMIF."]
      },
      {
        title: ["Tester les valeurs elles-mêmes", "Testing the values themselves"],
        formula: ["=MOYENNE.SI(B2:B7;\">=10\")", "=AVERAGEIF(B2:B7,\">=10\")"],
        explanation: ["Quand le critère porte sur les nombres qu'on moyenne, deux arguments suffisent : ici, la moyenne des seules notes d'au moins 10.", "When the criterion is about the numbers being averaged, two arguments are enough: here, the average of the scores of at least 10 only."]
      }
    ],
    advanced: {
      title: ["Ne pas compter les zéros", "Leaving out the zeros"],
      formula: ["=MOYENNE.SI(B2:B7;\"<>0\")", "=AVERAGEIF(B2:B7,\"<>0\")"],
      explanation: ["Un absent noté 0 fait chuter la moyenne : MOYENNE donnerait 10 ici. Le critère \"<>0\" écarte les zéros, alors qu'une cellule vide est déjà ignorée.", "An absent person scored 0 drags the average down: AVERAGE would give 10 here. The \"<>0\" criterion leaves the zeros out, while an empty cell is already ignored."]
    },
    tips: [
      ["Pour plusieurs critères, passez à MOYENNE.SI.ENS (la plage à moyenner vient alors en premier).", "For several criteria, switch to AVERAGEIFS (the range to average then comes first)."],
      ["Le critère peut venir d'une cellule : \">=\"&E2 compare à la valeur de E2.", "The criterion can come from a cell: \">=\"&E2 compares with E2's value."]
    ],
    pitfalls: [
      ["Si aucune ligne ne répond au critère, MOYENNE.SI renvoie #DIV/0!. Entourez-la de SIERREUR si ce cas peut arriver.", "If no row meets the criterion, AVERAGEIF returns #DIV/0!. Wrap it in IFERROR if that can happen."]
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
        explanation: ["Compte les montants strictement supérieurs à 50. Le critère s'écrit entre guillemets, avec son symbole.", "Counts the amounts strictly above 50. The criterion goes in quotes, with its symbol."]
      }
    ],
    advanced: {
      title: ["Repérer les doublons", "Spotting duplicates"],
      formula: ["=NB.SI($A$2:$A$7;A2)", "=COUNTIF($A$2:$A$7,A2)"],
      explanation: ["Pour chaque ligne, NB.SI compte combien de fois le nom apparaît dans toute la liste. Plus de 1, c'est un doublon. Les $ figent la liste quand on recopie vers le bas.", "For each row, COUNTIF counts how many times the name appears in the whole list. More than 1 means a duplicate. The $ signs lock the list when you copy down."]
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
        explanation: ["Additionne les ventes de Dakar ET supérieures à 500 €. La plage à additionner vient en premier.", "Adds up the sales that are in Dakar AND above €500. The range to add comes first."]
      }
    ],
    advanced: {
      title: ["Un tableau de synthèse", "A summary table"],
      formula: ["=SOMME.SI.ENS($C$2:$C$9;$A$2:$A$9;$E2;$B$2:$B$9;F$1)", "=SUMIFS($C$2:$C$9,$A$2:$A$9,$E2,$B$2:$B$9,F$1)"],
      explanation: ["$E2 suit la ville de chaque ligne, F$1 le produit de chaque colonne. Une seule formule, recopiée dans les six cases.", "$E2 follows each row's city, F$1 each column's product. One formula, copied into all six cells."]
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
        explanation: ["Compte les lignes qui remplissent les deux conditions à la fois : la ville est Dakar ET le statut est « Actif ».", "Counts the rows that meet both conditions at once: the city is Dakar AND the status is \"Active\"."]
      }
    ],
    advanced: {
      title: ["Un tableau de comptage recopiable", "A copyable count table"],
      formula: ["=NB.SI.ENS($B$2:$B$8;$E2;$C$2:$C$8;F$1)", "=COUNTIFS($B$2:$B$8,$E2,$C$2:$C$8,F$1)"],
      explanation: ["Les $ figent les plages, $E2 suit la ville de chaque ligne et F$1 le statut de chaque colonne. Une seule formule, recopiée dans les six cases.", "The $ signs lock the ranges, $E2 follows each row's city and F$1 each column's status. One formula, copied into all six cells."]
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
        explanation: ["Additionne les six notes puis divise par six.", "Adds up the six grades, then divides by six."]
      }
    ],
    advanced: {
      title: ["Moyenne pondérée", "Weighted average"],
      formula: ["=SOMMEPROD(B2:B5;C2:C5)/SOMME(C2:C5)", "=SUMPRODUCT(B2:B5,C2:C5)/SUM(C2:C5)"],
      explanation: ["SOMMEPROD multiplie chaque note par son coefficient et additionne le tout. On divise ensuite par la somme des coefficients.", "SUMPRODUCT multiplies each grade by its weight and adds it all up. You then divide by the sum of the weights."]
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
        explanation: ["Cherche le code de E2 dans la 1re colonne du tableau A2:C7 et renvoie la 3e colonne, le prix. FAUX demande une correspondance exacte.", "Looks for E2's code in the 1st column of table A2:C7 and returns the 3rd column, the price. FALSE asks for an exact match."]
      }
    ],
    advanced: {
      title: ["La même chose avec RECHERCHEX", "The same with XLOOKUP"],
      formula: ["=RECHERCHEX(E2;A2:A7;C2:C7)", "=XLOOKUP(E2,A2:A7,C2:C7)"],
      explanation: ["Même résultat, sans numéro de colonne à compter ni FAUX à ne pas oublier. Si on insère une colonne dans le tableau, la formule tient toujours.", "Same result, with no column number to count and no FALSE to remember. If you insert a column in the table, the formula still works."]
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
        explanation: ["3e ligne et 2e colonne du tableau A2:C7 : on compte à partir du tableau, pas de la feuille.", "3rd row and 2nd column of table A2:C7: you count from the table, not the sheet."]
      }
    ],
    advanced: {
      title: ["INDEX + EQUIV", "INDEX + MATCH"],
      formula: ["=INDEX(C2:C7;EQUIV(E2;B2:B7;0))", "=INDEX(C2:C7,MATCH(E2,B2:B7,0))"],
      explanation: ["EQUIV trouve la ligne du produit cherché, INDEX renvoie le prix de cette ligne. Ça marche dans tous les sens, même pour chercher à gauche.", "MATCH finds the row of the product you're looking for, INDEX returns that row's price. It works in any direction, even looking to the left."]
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
        explanation: ["EQUIV ne renvoie pas une valeur mais une position : P-104 est le 4e élément de la liste. Le 0 demande une correspondance exacte.", "MATCH doesn't return a value but a position: P-104 is the 4th item in the list. The 0 asks for an exact match."]
      }
    ],
    advanced: {
      title: ["La dernière position avec EQUIVX", "The last position with XMATCH"],
      formula: ["=EQUIVX(D2;A2:A7;0;-1)", "=XMATCH(D2,A2:A7,0,-1)"],
      explanation: ["EQUIVX accepte un mode de recherche : -1 part du bas de la liste. Le dernier versement de Kofi est le 6e.", "XMATCH takes a search mode: -1 starts from the bottom of the list. Kofi's last payment is the 6th."]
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
        explanation: ["Le thé n'a pas de quantité : la division donnerait #DIV/0!. SIERREUR affiche 0 à la place. La formule est recopiée sur toute la colonne.", "Tea has no quantity: the division would give #DIV/0!. IFERROR shows 0 instead. The formula is copied down the whole column."]
      }
    ],
    advanced: {
      title: ["Une recherche sans #N/A", "A lookup without #N/A"],
      formula: ["=SIERREUR(RECHERCHEV(E2;A2:C7;3;FAUX);\"Code inconnu\")", "=IFERROR(VLOOKUP(E2,A2:C7,3,FALSE),\"Unknown code\")"],
      explanation: ["Le code P-109 n'existe pas : au lieu de #N/A, on affiche un message clair. RECHERCHEX a son propre argument pour ça, sans SIERREUR.", "Code P-109 doesn't exist: instead of #N/A, a clear message shows. XLOOKUP has its own argument for this, no IFERROR needed."]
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
        explanation: ["Assemble le prénom, une espace et le nom. La formule est recopiée vers le bas.", "Joins the first name, a space and the last name. The formula is copied down."]
      }
    ],
    advanced: {
      title: ["Avec un séparateur : JOINDRE.TEXTE", "With a separator: TEXTJOIN"],
      formula: ["=JOINDRE.TEXTE(\", \";VRAI;A2:A6)", "=TEXTJOIN(\", \",TRUE,A2:A6)"],
      explanation: ["JOINDRE.TEXTE place le séparateur entre chaque valeur, et VRAI ignore les cellules vides. Avec CONCAT, il faudrait tout écrire à la main.", "TEXTJOIN puts the separator between each value, and TRUE skips empty cells. With CONCAT, you'd have to write it all by hand."]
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
        explanation: ["Quatre cellules, une seule ligne de texte, avec une virgule et une espace entre chaque prénom.", "Four cells, a single line of text, with a comma and a space between each name."]
      }
    ],
    advanced: {
      title: ["Seulement les actifs", "Active members only"],
      formula: ["=JOINDRE.TEXTE(\", \";VRAI;FILTRE(A2:A6;B2:B6=\"Actif\"))", "=TEXTJOIN(\", \",TRUE,FILTER(A2:A6,B2:B6=\"Active\"))"],
      explanation: ["FILTRE garde les prénoms dont le statut est « Actif », puis JOINDRE.TEXTE les réunit.", "FILTER keeps the names whose status is \"Active\", then TEXTJOIN puts them together."]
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
        explanation: ["Pas d'argument : la date se met à jour à chaque recalcul du fichier. Ici, le fichier a été ouvert le 19 décembre 2026.", "No argument: the date updates every time the workbook recalculates. Here, the file was opened on 19 December 2026."]
      }
    ],
    advanced: {
      title: ["Repérer les échéances dépassées", "Spotting overdue dates"],
      formula: ["=SI(AUJOURDHUI()>B2;\"À relancer\";\"OK\")", "=IF(TODAY()>B2,\"Chase up\",\"OK\")"],
      explanation: ["Chaque échéance est comparée à la date du jour. La formule est recopiée vers le bas, et le statut change tout seul avec le temps.", "Each due date is compared with today's date. The formula is copied down, and the status changes on its own over time."]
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
        explanation: ["Comme AUJOURDHUI, mais avec l'heure. La valeur change à chaque recalcul : pour figer un horodatage, utilisez Ctrl+; puis Ctrl+:.", "Like TODAY, but with the time. The value changes at every recalculation: to freeze a timestamp, use Ctrl+; then Ctrl+Shift+:."]
      }
    ],
    advanced: {
      title: ["Le temps écoulé", "Time elapsed"],
      formula: ["=MAINTENANT()-B2", "=NOW()-B2"],
      explanation: ["Une date et heure moins une autre donne une durée en jours. Avec le format [h]:mm, Excel l'affiche en heures, même au-delà de 24.", "One date and time minus another gives a duration in days. With the [h]:mm format, Excel shows it in hours, even beyond 24."]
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
        explanation: ["Garde deux chiffres après la virgule, en arrondissant au plus proche. La formule est recopiée vers le bas.", "Keeps two digits after the decimal point, rounding to the nearest. The formula is copied down."]
      }
    ],
    advanced: {
      title: ["Arrondir une moyenne", "Rounding an average"],
      formula: ["=ARRONDI(MOYENNE(B2:B7);1)", "=ROUND(AVERAGE(B2:B7),1)"],
      explanation: ["On calcule la moyenne, puis on l'arrondit à une décimale, en une seule formule. Contrairement au format d'affichage, ARRONDI change vraiment la valeur.", "Compute the average, then round it to one decimal, in a single formula. Unlike display formatting, ROUND really changes the value."]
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
        explanation: ["Le montant le plus élevé de la colonne.", "The highest amount in the column."]
      }
    ],
    advanced: {
      title: ["Le record d'une ville", "One city's record"],
      formula: ["=MAX.SI(B2:B7;A2:A7;\"Thiès\")", "=MAXIFS(B2:B7,A2:A7,\"Thiès\")"],
      explanation: ["MAX.SI ne regarde que les lignes de Thiès. Attention, la plage des valeurs vient en premier, comme dans SOMME.SI.ENS.", "MAXIFS only looks at the Thiès rows. Watch out: the values range comes first, as in SUMIFS."]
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
        explanation: ["La valeur la plus basse de la colonne.", "The lowest value in the column."]
      }
    ],
    advanced: {
      title: ["Le minimum sans les zéros", "The minimum without zeros"],
      formula: ["=MIN.SI(B2:B7;B2:B7;\">0\")", "=MINIFS(B2:B7,B2:B7,\">0\")"],
      explanation: ["Les articles en rupture ont un stock de 0, ce qui fausse le minimum. MIN.SI ne garde que les valeurs supérieures à 0.", "Out-of-stock items have 0 in stock, which skews the minimum. MINIFS only keeps values above 0."]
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
        explanation: ["NB compte les mois remplis (5), DECALER descend d'autant de lignes depuis B1. Ajoutez juin : le résultat suit.", "COUNT counts the filled months (5), OFFSET moves down that many rows from B1. Add June: the result follows."]
      }
    ],
    advanced: {
      title: ["Une moyenne glissante", "A rolling average"],
      formula: ["=MOYENNE(DECALER(B6;-2;0;3;1))", "=AVERAGE(OFFSET(B6,-2,0,3,1))"],
      explanation: ["DECALER part de B6, remonte de 2 lignes et prend une plage de 3 lignes sur 1 colonne : les trois derniers mois.", "OFFSET starts at B6, goes up 2 rows and takes a range 3 rows high and 1 column wide: the last three months."]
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
        explanation: ["D2 contient le texte « B4 ». INDIRECT le transforme en vraie référence et renvoie le contenu de B4.", "D2 holds the text \"B4\". INDIRECT turns it into a real reference and returns what's in B4."]
      }
    ],
    advanced: {
      title: ["Une plage qui s'ajuste", "A range that adjusts"],
      formula: ["=SOMME(INDIRECT(\"B2:B\"&D2))", "=SUM(INDIRECT(\"B2:B\"&D2))"],
      explanation: ["Le texte « B2:B » est complété par le numéro de ligne de D2, ce qui donne B2:B4. INDIRECT sert aussi à viser un autre onglet, par exemple =INDIRECT(\"'\"&A1&\"'!B2\").", "The text \"B2:B\" gets D2's row number, which gives B2:B4. INDIRECT can also point to another sheet, for example =INDIRECT(\"'\"&A1&\"'!B2\")."]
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
        explanation: ["Chaque ville n'apparaît qu'une fois, dans l'ordre où elle se présente. Le résultat déborde sur autant de lignes que nécessaire.", "Each city shows up only once, in the order it first appears. The result spills over as many rows as needed."]
      }
    ],
    advanced: {
      title: ["Les valeurs présentes une seule fois", "Values that appear only once"],
      formula: ["=UNIQUE(B2:B9;;VRAI)", "=UNIQUE(B2:B9,,TRUE)"],
      explanation: ["Avec VRAI en 3e argument, UNIQUE ne garde que les villes qui n'apparaissent qu'une fois. Pour les compter, entourez la formule de NBVAL.", "With TRUE as the 3rd argument, UNIQUE keeps only the cities that appear exactly once. To count them, wrap the formula in COUNTA."]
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
        explanation: ["Garde les lignes dont le statut est « Actif ». La condition porte sur la colonne C, mais seuls le nom et le service sont renvoyés.", "Keeps the rows whose status is \"Active\". The condition is on column C, but only the name and department come back."]
      }
    ],
    advanced: {
      title: ["Filtrer, trier, puis tout réunir", "Filter, sort, then join it all"],
      formula: ["=JOINDRE.TEXTE(\", \";VRAI;TRIER(FILTRE(A2:A8;C2:C8=\"Actif\")))", "=TEXTJOIN(\", \",TRUE,SORT(FILTER(A2:A8,C2:C8=\"Active\")))"],
      explanation: ["FILTRE garde les noms actifs, TRIER les classe par ordre alphabétique, puis JOINDRE.TEXTE les réunit dans une seule cellule.", "FILTER keeps the active names, SORT puts them in alphabetical order, then TEXTJOIN puts them in a single cell."]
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
        explanation: ["UNIQUE retire les doublons, puis TRIER range les villes par ordre alphabétique.", "UNIQUE removes the duplicates, then SORT puts the cities in alphabetical order."]
      }
    ],
    advanced: {
      title: ["Top 3 des ventes", "Top 3 sales"],
      formula: ["=PRENDRE(TRIER(A2:C11;3;-1);3)", "=TAKE(SORT(A2:C11,3,-1),3)"],
      explanation: ["TRIER classe le tableau selon sa 3e colonne, les ventes, de la plus grande à la plus petite (-1). PRENDRE garde ensuite les 3 premières lignes.", "SORT orders the table by its 3rd column, the sales, from largest to smallest (-1). TAKE then keeps the first 3 rows."]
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
        explanation: ["Compte les jours du lundi au vendredi entre les deux dates, bornes comprises.", "Counts the days from Monday to Friday between the two dates, both included."]
      }
    ],
    advanced: {
      title: ["Sans les jours fériés", "Without public holidays"],
      formula: ["=NB.JOURS.OUVRES(A2;B2;E2:E3)", "=NETWORKDAYS(A2,B2,E2:E3)"],
      explanation: ["Le 3e argument liste les jours fériés à retirer. Le 25 décembre et le 1er janvier tombent un vendredi : deux jours de moins.", "The 3rd argument lists the holidays to leave out. 25 December and 1 January fall on a Friday: two days fewer."]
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
        explanation: ["Avec 0, on reste dans le mois de la date : FIN.MOIS renvoie son dernier jour, même en février. La formule est recopiée vers le bas.", "With 0, you stay in the date's month: EOMONTH returns its last day, even in February. The formula is copied down."]
      }
    ],
    advanced: {
      title: ["Un échéancier mensuel", "A monthly schedule"],
      formula: ["=FIN.MOIS($A$2;C2)", "=EOMONTH($A$2,C2)"],
      explanation: ["$A$2 reste fixé sur la date de signature, C2 donne le nombre de mois à ajouter. Recopiée vers le bas, la formule donne une échéance par mois.", "$A$2 stays locked on the signing date, C2 gives the number of months to add. Copied down, the formula gives one due date per month."]
    },
    tips: [
      ["MOIS.DECALER conserve le jour (avec ajustements de fin de mois).", "EDATE keeps the day (with end-of-month adjustments)."]
    ],
    pitfalls: [
      ["FIN.MOIS(31/01;1) donne le 28/29 février : normal, pas un bug.", "EOMONTH(31 Jan,1) gives 28/29 Feb: correct, not a bug."]
    ]
  },
  IFNA: {
    desc: ["Remplace le #N/A d'une recherche par une valeur propre, et laisse voir toutes les autres erreurs.", "Replaces a lookup's #N/A with a clean value, and lets every other error show."],
    args: [
      {
        name: ["valeur", "value"],
        role: ["Formule à surveiller, le plus souvent une recherche.", "Formula to watch, most often a lookup."],
        required: true
      },
      {
        name: ["valeur_si_na", "value_if_na"],
        role: ["Ce qui s'affiche à la place de #N/A.", "What shows instead of #N/A."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Une recherche sans #N/A", "A lookup without #N/A"],
        formula: ["=SI.NON.DISP(RECHERCHEV(D2;A2:B5;2;FAUX);\"Inconnu\")", "=IFNA(VLOOKUP(D2,A2:B5,2,FALSE),\"Unknown\")"],
        explanation: ["P-109 n'est pas dans le catalogue : au lieu de #N/A, la cellule affiche « Inconnu ».", "P-109 isn't in the catalogue: instead of #N/A, the cell shows \"Unknown\"."]
      },
      {
        title: ["Une cellule vide plutôt qu'un message", "An empty cell rather than a message"],
        formula: ["=SI.NON.DISP(RECHERCHEV(A2;$D$2:$E$4;2;FAUX);\"\")", "=IFNA(VLOOKUP(A2,$D$2:$E$4,2,FALSE),\"\")"],
        explanation: ["Deux guillemets collés donnent un texte vide : le code inconnu laisse simplement un blanc. Les $ figent le catalogue quand on recopie la formule vers le bas.", "Two quotes side by side give an empty text: the unknown code simply leaves a blank. The $ signs lock the catalogue when the formula is copied down."]
      }
    ],
    advanced: {
      title: ["Chercher dans un second tableau", "Looking in a second table"],
      formula: ["=SI.NON.DISP(RECHERCHEV(D2;A2:B4;2;FAUX);RECHERCHEV(D2;A7:B8;2;FAUX))", "=IFNA(VLOOKUP(D2,A2:B4,2,FALSE),VLOOKUP(D2,A7:B8,2,FALSE))"],
      explanation: ["Si le code n'est pas dans le catalogue actuel, SI.NON.DISP lance une deuxième recherche dans les anciens produits.", "If the code isn't in the current catalogue, IFNA runs a second lookup in the old products."]
    },
    tips: [
      ["Préférez SI.NON.DISP à SIERREUR autour d'une recherche : un « introuvable » est normal, mais un #VALEUR! ou un #REF! signale un vrai problème qu'il vaut mieux voir.", "Prefer IFNA to IFERROR around a lookup: \"not found\" is normal, but a #VALUE! or #REF! points to a real problem you'd rather see."],
      ["RECHERCHEX a déjà un argument si_non_trouvé : pas besoin de SI.NON.DISP avec elle.", "XLOOKUP already has an if_not_found argument: no need for IFNA with it."]
    ],
    pitfalls: [
      ["SI.NON.DISP n'existe qu'à partir d'Excel 2013. Dans un fichier partagé avec une version plus ancienne, elle affiche #NOM?.", "IFNA only exists from Excel 2013 on. In a file shared with an older version, it shows #NAME?."]
    ]
  },
  "NETWORKDAYS.INTL": {
    desc: ["Compte les jours ouvrés entre deux dates, avec le week-end de votre choix : vendredi-samedi, dimanche seul, ou n'importe quels jours.", "Counts the working days between two dates, with the weekend of your choice: Friday-Saturday, Sunday only, or any days you like."],
    args: [
      {
        name: ["date_début", "start_date"],
        role: ["Date de début (comptée si c'est un jour travaillé).", "Start date (counted if it's a working day)."],
        required: true
      },
      {
        name: ["date_fin", "end_date"],
        role: ["Date de fin (comptée aussi).", "End date (counted too)."],
        required: true
      },
      {
        name: ["week-end", "weekend"],
        role: ["Code de 1 à 7 (deux jours : 1 = samedi-dimanche, 7 = vendredi-samedi), de 11 à 17 (un jour : 11 = dimanche), ou masque \"0000011\" du lundi au dimanche. Par défaut : samedi-dimanche.", "Code 1 to 7 (two days: 1 = Saturday-Sunday, 7 = Friday-Saturday), 11 to 17 (one day: 11 = Sunday), or a \"0000011\" mask from Monday to Sunday. Default: Saturday-Sunday."]
      },
      {
        name: ["jours_fériés", "holidays"],
        role: ["Plage des jours fériés à exclure.", "Range of holidays to leave out."]
      }
    ],
    examples: [
      {
        title: ["Un week-end le vendredi et le samedi", "A Friday-Saturday weekend"],
        formula: ["=NB.JOURS.OUVRES.INTL(A2;B2;7)", "=NETWORKDAYS.INTL(A2,B2,7)"],
        explanation: ["Le code 7 met le repos le vendredi et le samedi : le dimanche redevient un jour de travail.", "Code 7 puts the days off on Friday and Saturday: Sunday becomes a working day again."]
      },
      {
        title: ["Ouvert six jours sur sept", "Open six days a week"],
        formula: ["=NB.JOURS.OUVRES.INTL(A2;B2;11)", "=NETWORKDAYS.INTL(A2,B2,11)"],
        explanation: ["Les codes 11 à 17 ne retirent qu'un seul jour : 11 pour le dimanche, 17 pour le samedi.", "Codes 11 to 17 take off a single day: 11 for Sunday, 17 for Saturday."]
      }
    ],
    advanced: {
      title: ["Un temps partiel, avec un masque", "A part-time week, with a mask"],
      formula: ["=NB.JOURS.OUVRES.INTL(A2;B2;\"0001111\";E2:E3)", "=NETWORKDAYS.INTL(A2,B2,\"0001111\",E2:E3)"],
      explanation: ["Les 7 chiffres vont du lundi au dimanche, 1 pour un jour de repos : ici, on travaille du lundi au mercredi. Le 30 décembre, un mercredi férié, est retiré ; le 25, un vendredi, l'était déjà.", "The 7 digits run from Monday to Sunday, 1 for a day off: here, work runs Monday to Wednesday. 30 December, a Wednesday holiday, is taken off; the 25th, a Friday, already was."]
    },
    tips: [
      ["SERIE.JOUR.OUVRE.INTL fait l'inverse avec le même week-end : elle avance d'un nombre de jours ouvrés.", "WORKDAY.INTL does the reverse with the same weekend: it moves forward a number of working days."],
      ["Samedi-dimanche avec des jours fériés ? Laissez le 3e argument vide : NB.JOURS.OUVRES.INTL(A2;B2;;E2:E3).", "Saturday-Sunday with holidays? Leave the 3rd argument empty: NETWORKDAYS.INTL(A2,B2,,E2:E3)."]
    ],
    pitfalls: [
      ["Le masque doit être entre guillemets. Sans eux, 0000011 devient le nombre 11 : dimanche seul.", "The mask must be in quotes. Without them, 0000011 becomes the number 11: Sunday only."],
      ["Un code qui n'existe pas (8, 10, 18…) donne #NOMBRE!.", "A code that doesn't exist (8, 10, 18…) gives #NUM!."]
    ]
  },
  ISNUMBER: {
    desc: ["Renvoie VRAI si la valeur est un nombre, FAUX sinon. Sert à vérifier avant de calculer.", "Returns TRUE if the value is a number, FALSE otherwise. Used to check before calculating."],
    args: [
      {
        name: ["valeur", "value"],
        role: ["Valeur, cellule ou formule à tester.", "Value, cell or formula to test."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Repérer les montants saisis en texte", "Spotting amounts typed as text"],
        formula: ["=ESTNUM(A2)", "=ISNUMBER(A2)"],
        explanation: ["« 850 € » ou « 1500 FCFA » ressemblent à des nombres, mais Excel les lit comme du texte : impossible de les additionner. La formule est recopiée vers le bas.", "\"850 €\" or \"1500 FCFA\" look like numbers, but Excel reads them as text: they can't be added up. The formula is copied down."]
      },
      {
        title: ["Le texte contient-il un mot ?", "Does the text contain a word?"],
        formula: ["=ESTNUM(CHERCHE(\"urgent\";A2))", "=ISNUMBER(SEARCH(\"urgent\",A2))"],
        explanation: ["CHERCHE renvoie la position du mot, ou #VALEUR! s'il est absent. ESTNUM transforme ça en VRAI ou FAUX. CHERCHE ignore les majuscules.", "SEARCH returns the word's position, or #VALUE! if it's missing. ISNUMBER turns that into TRUE or FALSE. SEARCH ignores case."]
      }
    ],
    advanced: {
      title: ["Calculer seulement si c'est un nombre", "Calculating only if it's a number"],
      formula: ["=SI(ESTNUM(A2);A2*0,18;\"À corriger\")", "=IF(ISNUMBER(A2),A2*0.18,\"To fix\")"],
      explanation: ["On vérifie avant de calculer la TVA, au lieu de cacher l'erreur après avec SIERREUR. Les montants à corriger sont signalés clairement.", "Check before working out the VAT, instead of hiding the error afterwards with IFERROR. The amounts to fix are clearly flagged."]
    },
    tips: [
      ["La famille EST… teste chaque cas : ESTTEXTE, ESTVIDE, ESTERREUR, ESTNA.", "The IS… family tests each case: ISTEXT, ISBLANK, ISERROR, ISNA."],
      ["Pour compter les vrais nombres d'une colonne, NB suffit : elle ne compte que les nombres.", "To count the real numbers in a column, COUNT is enough: it only counts numbers."]
    ],
    pitfalls: [
      ["Un nombre stocké en texte (souvent aligné à gauche, avec un petit triangle vert) donne FAUX. CNUM le transforme en vrai nombre.", "A number stored as text (often left-aligned, with a small green triangle) gives FALSE. VALUE turns it into a real number."]
    ]
  },
  TRIM: {
    desc: ["Retire les espaces en trop : au début, à la fin, et les espaces en double entre les mots.", "Removes extra spaces: at the start, at the end, and double spaces between words."],
    args: [
      {
        name: ["texte", "text"],
        role: ["Texte ou cellule à nettoyer.", "Text or cell to clean."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Nettoyer une colonne de noms", "Cleaning a column of names"],
        formula: ["=SUPPRESPACE(A2)", "=TRIM(A2)"],
        explanation: ["Les espaces du début et de la fin disparaissent, et les espaces en double deviennent une seule. La formule est recopiée vers le bas.", "The spaces at the start and end disappear, and double spaces become a single one. The formula is copied down."]
      },
      {
        title: ["Repérer les saisies à nettoyer", "Spotting entries that need cleaning"],
        formula: ["=SI(A2=SUPPRESPACE(A2);\"OK\";\"À nettoyer\")", "=IF(A2=TRIM(A2),\"OK\",\"Needs cleaning\")"],
        explanation: ["Une saisie est propre si SUPPRESPACE n'y change rien. Pratique pour savoir quelles lignes corriger à la source.", "An entry is clean if TRIM changes nothing. Handy to know which rows to fix at the source."]
      }
    ],
    advanced: {
      title: ["Les espaces insécables du web", "Non-breaking spaces from the web"],
      formula: ["=SUPPRESPACE(SUBSTITUE(A2;CAR(160);\" \"))", "=TRIM(SUBSTITUTE(A2,CHAR(160),\" \"))"],
      explanation: ["Un texte copié depuis une page web contient souvent des espaces insécables (CAR(160)), que SUPPRESPACE ignore. SUBSTITUE les change d'abord en espaces ordinaires.", "Text copied from a web page often contains non-breaking spaces (CHAR(160)), which TRIM ignores. SUBSTITUTE first turns them into ordinary spaces."]
    },
    tips: [
      ["Pour comparer ou rechercher des noms saisis à la main, nettoyez-les d'abord : « Dakar » et « Dakar » (avec une espace à la fin) sont différents pour RECHERCHEV.", "Before comparing or looking up names typed by hand, clean them: \"Dakar\" and \"Dakar \" (with a trailing space) are different for VLOOKUP."],
      ["Une fois la colonne nettoyée, copiez-la et collez-la en valeurs pour remplacer les données d'origine.", "Once the column is clean, copy it and paste it as values to replace the original data."]
    ],
    pitfalls: [
      ["SUPPRESPACE ne retire que l'espace ordinaire, pas l'espace insécable (CAR(160)) ni les sauts de ligne : pour ceux-là, voir SUBSTITUE et EPURAGE.", "TRIM only removes the ordinary space, not the non-breaking space (CHAR(160)) or line breaks: for those, see SUBSTITUTE and CLEAN."],
      ["En français, la fonction s'appelle SUPPRESPACE : TRIM est le nom français d'une fonction financière (MIRR) !", "In French, the function is called SUPPRESPACE: TRIM is the French name of a financial function (MIRR)!"]
    ]
  },
  SUBSTITUTE: {
    desc: ["Remplace un morceau de texte par un autre, partout où il apparaît (ou seulement à la n-ième fois).", "Replaces a piece of text with another, everywhere it appears (or only the nth time)."],
    args: [
      {
        name: ["texte", "text"],
        role: ["Texte ou cellule à modifier.", "Text or cell to change."],
        required: true
      },
      {
        name: ["ancien_texte", "old_text"],
        role: ["Morceau à remplacer (les majuscules comptent).", "Piece to replace (case matters)."],
        required: true
      },
      {
        name: ["nouveau_texte", "new_text"],
        role: ["Texte qui le remplace. \"\" pour simplement le retirer.", "Text that replaces it. \"\" to simply remove it."],
        required: true
      },
      {
        name: ["no_position", "instance_num"],
        role: ["Quelle occurrence remplacer (sinon, toutes).", "Which occurrence to replace (otherwise, all of them)."]
      }
    ],
    examples: [
      {
        title: ["Uniformiser des numéros", "Making phone numbers consistent"],
        formula: ["=SUBSTITUE(A2;\"-\";\" \")", "=SUBSTITUTE(A2,\"-\",\" \")"],
        explanation: ["Chaque tiret devient une espace, pour que tous les numéros aient la même forme. La formule est recopiée vers le bas.", "Each dash becomes a space, so every number has the same shape. The formula is copied down."]
      },
      {
        title: ["Du texte au nombre", "From text to number"],
        formula: ["=CNUM(SUBSTITUE(A2;\" FCFA\";\"\"))", "=VALUE(SUBSTITUTE(A2,\" FCFA\",\"\"))"],
        explanation: ["« 1250 FCFA » est du texte : impossible de l'additionner. SUBSTITUE retire l'unité, puis CNUM transforme le reste en vrai nombre.", "\"1250 FCFA\" is text: it can't be added up. SUBSTITUTE removes the unit, then VALUE turns the rest into a real number."]
      }
    ],
    advanced: {
      title: ["Compter les occurrences", "Counting occurrences"],
      formula: ["=NBCAR(A2)-NBCAR(SUBSTITUE(A2;\";\";\"\"))+1", "=LEN(A2)-LEN(SUBSTITUTE(A2,\";\",\"\"))+1"],
      explanation: ["Combien d'adresses dans la liste ? On retire les points-virgules, et la différence de longueur donne leur nombre. Il y a une adresse de plus que de séparateurs, d'où le +1.", "How many addresses are in the list? Remove the semicolons, and the difference in length gives their number. There's one more address than separators, hence the +1."]
    },
    tips: [
      ["SUBSTITUE remplace un texte précis, où qu'il soit. Pour remplacer selon une position (du 3e au 5e caractère), c'est REMPLACER.", "SUBSTITUTE replaces a given text, wherever it is. To replace by position (from the 3rd to the 5th character), use REPLACE."],
      ["Plusieurs remplacements ? Emboîtez-les : SUBSTITUE(SUBSTITUE(A2;\"-\";\" \");\".\";\" \").", "Several replacements? Nest them: SUBSTITUTE(SUBSTITUTE(A2,\"-\",\" \"),\".\",\" \")."]
    ],
    pitfalls: [
      ["SUBSTITUE tient compte des majuscules : « Dakar » ne remplace pas « DAKAR ».", "SUBSTITUTE is case-sensitive: \"Dakar\" doesn't replace \"DAKAR\"."]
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
        explanation: ["Les trois premiers caractères du code donnent la ville. La formule est recopiée vers le bas.", "The code's first three characters give the city. The formula is copied down."]
      }
    ],
    advanced: {
      title: ["Une initiale et le nom", "An initial and the last name"],
      formula: ["=GAUCHE(A2;1)&\". \"&B2", "=LEFT(A2,1)&\". \"&B2"],
      explanation: ["GAUCHE prend la première lettre du prénom, puis l'opérateur & colle un point, une espace et le nom.", "LEFT takes the first letter of the first name, then the & operator adds a full stop, a space and the last name."]
    },
    tips: [
      ["GAUCHE sans 2e argument renvoie 1 caractère.", "LEFT without a 2nd argument returns 1 character."]
    ],
    pitfalls: [
      ["Si le texte est plus court, GAUCHE renvoie le texte entier (pas d'erreur).", "If the text is shorter, LEFT returns all of it (no error)."]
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
        explanation: ["À partir du 5e caractère, on en prend 4 : le numéro, entre les deux tirets.", "Starting at the 5th character, take 4: the number, between the two dashes."]
      }
    ],
    advanced: {
      title: ["Tout ce qui suit le tiret", "Everything after the dash"],
      formula: ["=STXT(A2;TROUVE(\"-\";A2)+1;99)", "=MID(A2,FIND(\"-\",A2)+1,99)"],
      explanation: ["TROUVE donne la position du tiret, STXT commence juste après. Le 99 veut dire « jusqu'au bout » : les libellés n'ont pas tous la même longueur.", "FIND gives the dash's position, MID starts just after it. The 99 means \"to the end\": the labels aren't all the same length."]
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
        explanation: ["Une majuscule au début de chaque mot, des minuscules ailleurs. La formule est recopiée vers le bas.", "A capital at the start of each word, lower case elsewhere. The formula is copied down."]
      }
    ],
    advanced: {
      title: ["Nettoyer en deux temps", "Cleaning in two steps"],
      formula: ["=NOMPROPRE(SUPPRESPACE(A2))", "=PROPER(TRIM(A2))"],
      explanation: ["SUPPRESPACE retire les espaces au début, à la fin et en double, puis NOMPROPRE remet les majuscules.", "TRIM removes spaces at the start, at the end and doubled ones, then PROPER fixes the capitals."]
    },
    tips: [
      ["NOMPROPRE force aussi la majuscule après un tiret.", "PROPER also capitalizes after a hyphen."]
    ],
    pitfalls: [
      ["« McDONALD » devient « Mcdonald » : corrigez les cas particuliers à la main.", "\"McDONALD\" becomes \"Mcdonald\": fix special cases by hand."]
    ]
  },
  DATEDIF: {
    desc: ["Calcule l'écart entre deux dates en années, mois ou jours complets : un âge, une ancienneté, une durée de contrat.", "Works out the gap between two dates in full years, months or days: an age, a length of service, a contract's duration."],
    args: [
      {
        name: ["date_début", "start_date"],
        role: ["La date la plus ancienne (naissance, embauche…).", "The earlier date (birth, hiring…)."],
        required: true
      },
      {
        name: ["date_fin", "end_date"],
        role: ["La date la plus récente, souvent AUJOURDHUI().", "The later date, often TODAY()."],
        required: true
      },
      {
        name: ["unité", "unit"],
        role: ["\"Y\" années, \"M\" mois, \"D\" jours complets ; \"YM\" mois et \"MD\" jours restants ; \"YD\" jours depuis le dernier anniversaire.", "\"Y\" years, \"M\" months, \"D\" days in full; \"YM\" months and \"MD\" days left over; \"YD\" days since the last anniversary."],
        required: true
      }
    ],
    examples: [
      {
        title: ["Calculer un âge", "Working out an age"],
        formula: ["=DATEDIF(B2;AUJOURDHUI();\"Y\")", "=DATEDIF(B2,TODAY(),\"Y\")"],
        explanation: ["Les années complètes entre la naissance et aujourd'hui : l'âge exact, qui ne change que le jour de l'anniversaire. La formule est recopiée vers le bas.", "The full years between birth and today: the exact age, which only changes on the birthday. The formula is copied down."]
      },
      {
        title: ["Une ancienneté en mois", "Length of service in months"],
        formula: ["=DATEDIF(A2;B2;\"M\")", "=DATEDIF(A2,B2,\"M\")"],
        explanation: ["Avec \"M\", DATEDIF compte les mois complets. Un mois n'est compté que s'il est entier : du 15 février au 14 mars, ça fait 0.", "With \"M\", DATEDIF counts full months. A month only counts once it's complete: 15 February to 14 March makes 0."]
      }
    ],
    advanced: {
      title: ["« 7 ans et 10 mois »", "\"7 years and 10 months\""],
      formula: ["=DATEDIF(A2;B2;\"Y\")&\" ans et \"&DATEDIF(A2;B2;\"YM\")&\" mois\"", "=DATEDIF(A2,B2,\"Y\")&\" years and \"&DATEDIF(A2,B2,\"YM\")&\" months\""],
      explanation: ["\"Y\" donne les années entières, \"YM\" les mois qui restent ensuite. Le & colle les morceaux en une phrase.", "\"Y\" gives the whole years, \"YM\" the months left after them. The & joins the pieces into a sentence."]
    },
    tips: [
      ["DATEDIF n'apparaît ni dans la liste des fonctions d'Excel ni dans l'assistant : il faut la taper en entier. Elle marche pourtant très bien.", "DATEDIF doesn't appear in Excel's function list or in the wizard: you have to type it in full. It still works fine."],
      ["Pour des jours, une simple soustraction suffit : B2-A2.", "For days, a plain subtraction is enough: B2-A2."]
    ],
    pitfalls: [
      ["Date de début après la date de fin : #NOMBRE!. La plus ancienne vient toujours en premier.", "Start date after end date: #NUM!. The earlier date always comes first."],
      ["Microsoft déconseille l'unité \"MD\", qui peut donner un résultat faux autour des fins de mois.", "Microsoft advises against the \"MD\" unit, which can give a wrong result around month ends."]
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
        explanation: ["L'année, le mois et le jour sont dans trois cellules : DATE en fait une vraie date, qu'Excel sait trier et calculer.", "The year, month and day are in three cells: DATE turns them into a real date that Excel can sort and calculate."]
      }
    ],
    advanced: {
      title: ["Le 1er du mois suivant", "The 1st of next month"],
      formula: ["=DATE(ANNEE(A2);MOIS(A2)+1;1)", "=DATE(YEAR(A2),MONTH(A2)+1,1)"],
      explanation: ["On reprend l'année et le mois de la date, on ajoute 1 au mois et on fixe le jour à 1. Un mois 13 passe tout seul en janvier de l'année suivante.", "Take the date's year and month, add 1 to the month and set the day to 1. A 13th month rolls over to January of the next year on its own."]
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
        explanation: ["LET calcule la somme une seule fois et l'appelle « total ». La dernière partie utilise ce nom : total × 1,2.", "LET works out the sum once and calls it \"total\". The last part uses that name: total × 1.2."]
      }
    ],
    advanced: {
      title: ["Une recherche qui se lit", "A lookup you can read"],
      formula: ["=LET(code;E2;RECHERCHEX(code;A2:A7;C2:C7))", "=LET(code,E2,XLOOKUP(code,A2:A7,C2:C7))"],
      explanation: ["Le nom « code » dit à quoi sert E2. Dans une longue formule, ça évite de se demander ce que contient chaque cellule.", "The name \"code\" says what E2 is for. In a long formula, it saves you wondering what each cell holds."]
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
        explanation: ["LAMBDA définit le calcul (x × 1,2), et les parenthèses qui suivent lui donnent sa valeur : A2.", "LAMBDA defines the calculation (x × 1.2), and the brackets that follow give it its value: A2."]
      }
    ],
    advanced: {
      title: ["Votre propre fonction TTC", "Your own VAT function"],
      formula: ["=LAMBDA(montant;taux;montant*(1+taux))(A2;B2)", "=LAMBDA(amount,rate,amount*(1+rate))(A2,B2)"],
      explanation: ["Enregistrez la partie LAMBDA(…) dans le Gestionnaire de noms sous le nom TTC : vous pourrez écrire =TTC(A2;B2) dans tout le classeur.", "Save the LAMBDA(…) part in the Name Manager as VAT: you can then write =VAT(A2,B2) anywhere in the workbook."]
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
        explanation: ["Une seule formule remplit cinq cellules vers le bas : 1, 2, 3, 4, 5.", "A single formula fills five cells downwards: 1, 2, 3, 4, 5."]
      }
    ],
    advanced: {
      title: ["Les 7 jours d'une semaine", "The 7 days of a week"],
      formula: ["=SEQUENCE(7;1;A2;1)", "=SEQUENCE(7,1,A2,1)"],
      explanation: ["7 lignes, 1 colonne, en partant de la date de A2 et en ajoutant 1 jour à chaque ligne.", "7 rows, 1 column, starting from A2's date and adding 1 day on each row."]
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
        explanation: ["Chaque point-virgule marque une coupure : les trois villes se répartissent sur trois colonnes.", "Each semicolon marks a split: the three cities spread over three columns."]
      }
    ],
    advanced: {
      title: ["Découper en lignes et en colonnes", "Split into rows and columns"],
      formula: ["=FRACTIONNER.TEXTE(A2;\",\";\";\")", "=TEXTSPLIT(A2,\",\",\";\")"],
      explanation: ["Le 2e argument coupe en colonnes (la virgule), le 3e coupe en lignes (le point-virgule). Le texte devient un vrai tableau.", "The 2nd argument splits into columns (the comma), the 3rd into rows (the semicolon). The text becomes a real table."]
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
        explanation: ["Le taux annuel est divisé par 12 et la durée multipliée par 12, pour raisonner en mois. Le capital est négatif : c'est l'argent reçu.", "The yearly rate is divided by 12 and the term multiplied by 12, to work in months. The capital is negative: it's money received."]
      }
    ],
    advanced: {
      title: ["Combien emprunter ?", "How much can you borrow?"],
      formula: ["=VA(B3/12;B4*12;-B2)", "=PV(B3/12,B4*12,-B2)"],
      explanation: ["La question inverse : avec 600 € par mois pendant 20 ans à 4 %, VA donne le capital qu'on peut emprunter.", "The reverse question: with €600 a month for 20 years at 4%, PV gives the capital you can borrow."]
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
        explanation: ["Chaque flux est ramené à aujourd'hui avec le taux de 8 % : plus il est lointain, moins il vaut.", "Each cash flow is brought back to today at 8%: the further away it is, the less it's worth."]
      }
    ],
    advanced: {
      title: ["Avec l'investissement de départ", "With the initial investment"],
      formula: ["=VAN(E2;B3:B7)+B2", "=NPV(E2,B3:B7)+B2"],
      explanation: ["VAN actualise à partir de l'année 1. L'investissement de l'année 0 est déjà à sa valeur du jour : on l'ajoute après, sans l'actualiser.", "NPV discounts from year 1. The year-0 investment is already at today's value: add it afterwards, without discounting it."]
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
        explanation: ["La moitié gagne moins, l'autre moitié gagne plus. Contrairement à la moyenne, un très gros revenu ne la tire pas vers le haut.", "Half earn less, the other half earn more. Unlike the average, one very large income doesn't pull it up."]
      }
    ],
    advanced: {
      title: ["La médiane d'un groupe", "A group's median"],
      formula: ["=MEDIANE(FILTRE(C2:C8;B2:B8=\"Actif\"))", "=MEDIAN(FILTER(C2:C8,B2:B8=\"Active\"))"],
      explanation: ["FILTRE ne garde que les revenus des membres actifs, puis MEDIANE calcule leur médiane.", "FILTER keeps only the active members' incomes, then MEDIAN works out their median."]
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
        explanation: ["Un résultat proche de 1 : quand la publicité augmente, les ventes augmentent aussi. Attention, ça ne prouve pas que l'une cause l'autre.", "A result close to 1: when advertising goes up, sales go up too. Careful, it doesn't prove that one causes the other."]
      }
    ],
    advanced: {
      title: ["Comparer plusieurs facteurs", "Comparing several factors"],
      formula: ["=COEFFICIENT.CORRELATION(B2:B7;$D$2:$D$7)", "=CORREL(B2:B7,$D$2:$D$7)"],
      explanation: ["$D$2:$D$7 reste fixé sur les ventes. Recopiée à droite, la formule passe de la publicité aux jours de promotion, beaucoup moins liés aux ventes.", "$D$2:$D$7 stays locked on sales. Copied to the right, the formula moves from advertising to promotion days, much less linked to sales."]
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
        explanation: ["En moyenne, les notes s'écartent d'environ 3,3 points de la moyenne (11,75). Plus l'écart-type est grand, plus les notes sont dispersées.", "On average, grades are about 3.3 points away from the mean (11.75). The bigger the standard deviation, the more spread out the grades."]
      }
    ],
    advanced: {
      title: ["Le coefficient de variation", "The coefficient of variation"],
      formula: ["=ECARTYPE.STANDARD(B2:B7)/MOYENNE(B2:B7)", "=STDEV.S(B2:B7)/AVERAGE(B2:B7)"],
      explanation: ["L'écart-type divisé par la moyenne donne une dispersion en pourcentage, qu'on peut comparer entre deux classes notées différemment.", "The standard deviation divided by the mean gives a spread as a percentage, which you can compare between two classes graded differently."]
    },
    tips: [
      ["ECARTYPE.STANDARD pour un échantillon ; ECARTYPE.PEARSON si population complète.", "STDEV.S for a sample; STDEV.P for a full population."]
    ],
    pitfalls: [
      ["Choisir .S ou .P change peu dès 30 points, mais tranchez en connaissance de cause.", "Choosing .S vs .P matters little past 30 points, but choose knowingly."]
    ]
  }
};
