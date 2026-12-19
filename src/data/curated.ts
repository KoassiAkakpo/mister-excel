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
        formula: ["=SOMME(A2:A10)", "=SUM(A2:A10)"],
        explanation: ["Additionne les ventes de A2 à A10.", "Adds the sales from A2 to A10."]
      },
      {
        title: ["Total conditionnel simple", "Simple conditional total"],
        formula: ["=SOMME(A2:A10;B2:B10)", "=SUM(A2:A10,B2:B10)"],
        explanation: ["Ajoute deux plages séparées par un point-virgule.", "Adds two ranges separated by a semicolon."]
      }
    ],
    advanced: {
      title: ["Somme sous condition dynamique", "Dynamic conditional sum"],
      formula: ["=SOMME(FILTRE(B2:B100;A2:A100=\"Paris\"))", "=SUM(FILTER(B2:B100,A2:A100=\"Paris\"))"],
      explanation: ["FILTRE ne garde que les lignes « Paris », puis SOMME totalise. Idéal avec des tableaux dynamiques.", "FILTER keeps only the \"Paris\" rows, then SUM totals them. Perfect with dynamic arrays."]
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
        title: ["Mention selon la note", "Grade label"],
        formula: ["=SI(A1>=10;\"Admis\";\"Refusé\")", "=IF(A1>=10,\"Pass\",\"Fail\")"],
        explanation: ["Compare la note à 10 et affiche le texte adapté.", "Compares the grade to 10 and shows the matching label."]
      }
    ],
    advanced: {
      title: ["Imbrication lisible avec SI.CONDITIONS", "Readable nesting with IFS"],
      formula: ["=SI.CONDITIONS(A1>=16;\"Excellent\";A1>=10;\"Admis\";VRAI;\"Refusé\")", "=IFS(A1>=16,\"Excellent\",A1>=10,\"Pass\",TRUE,\"Fail\")"],
      explanation: ["SI.CONDITIONS évite les SI imbriqués illisibles dès 3 cas.", "IFS avoids unreadable nested IFs from three cases upward."]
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
        title: ["Prix d'un produit", "Price of a product"],
        formula: ["=RECHERCHEX(E2;A2:A10;B2:B10;\"Introuvable\")", "=XLOOKUP(E2,A2:A10,B2:B10,\"Not found\")"],
        explanation: ["Cherche le code en E2 et renvoie son prix.", "Looks up the code in E2 and returns its price."]
      }
    ],
    advanced: {
      title: ["Recherche de la dernière occurrence", "Last-occurrence lookup"],
      formula: ["=RECHERCHEX(E2;A2:A10;B2:B10;;-1)", "=XLOOKUP(E2,A2:A10,B2:B10,,-1)"],
      explanation: ["Le mode -1 cherche la valeur inférieure ou égale la plus proche — combinez-le à RECHERCHEX inversée pour le dernier doublon.", "Match mode -1 returns the closest smaller-or-equal value — combine with a reversed range for the last duplicate."]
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
        title: ["Total des ventes à Paris", "Total sales in Paris"],
        formula: ["=SOMME.SI(A2:A5;\"Paris\";B2:B5)", "=SUMIF(A2:A5,\"Paris\",B2:B5)"],
        explanation: ["Additionne B uniquement pour les lignes « Paris ».", "Adds B only for \"Paris\" rows."]
      }
    ],
    advanced: {
      title: ["Critère dynamique depuis une cellule", "Dynamic criterion from a cell"],
      formula: ["=SOMME.SI(A2:A5;E1;B2:B5)", "=SUMIF(A2:A5,E1,B2:B5)"],
      explanation: ["Mettez le critère dans une cellule (E1) : changez-le, le total suit automatiquement.", "Put the criterion in a cell (E1): change it and the total follows."]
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
        title: ["Commandes de plus de 50 €", "Orders over €50"],
        formula: ["=NB.SI(A1:A10;\">50\")", "=COUNTIF(A1:A10,\">50\")"],
        explanation: ["Compte les montants strictement supérieurs à 50.", "Counts amounts strictly greater than 50."]
      }
    ],
    advanced: {
      title: ["Compter les doublons", "Count duplicates"],
      formula: ["=NB.SI(A2:A100;A2)", "=COUNTIF(A2:A100,A2)"],
      explanation: ["En colonne C, ce compteur révèle les valeurs répétées (utile en nettoyage de données).", "In column C, this reveals repeated values (handy for data cleaning)."]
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
        title: ["Ventes Paris au-dessus de 500 €", "Paris sales over €500"],
        formula: ["=SOMME.SI.ENS(B2:B10;A2:A10;\"Paris\";B2:B10;\">500\")", "=SUMIFS(B2:B10,A2:A10,\"Paris\",B2:B10,\">500\")"],
        explanation: ["Deux conditions : ville = Paris ET montant > 500.", "Two conditions: city = Paris AND amount > 500."]
      }
    ],
    advanced: {
      title: ["Tableau de bord par critères", "Dashboard by criteria"],
      formula: ["=SOMME.SI.ENS($B$2:$B$100;$A$2:$A$100;$E2;$C$2:$C$100;\">\"&$F$1)", "=SUMIFS($B$2:$B$100,$A$2:$A$100,$E2,$C$2:$C$100,\">\"&$F$1)"],
      explanation: ["Références mixtes : recopieable en matrice de synthèse par ville et seuil.", "Mixed references: copyable as a summary matrix by city and threshold."]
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
        title: ["Clients actifs de Lyon", "Active Lyon customers"],
        formula: ["=NB.SI.ENS(A2:A10;\"Lyon\";B2:B10;\"Actif\")", "=COUNTIFS(A2:A10,\"Lyon\",B2:B10,\"Active\")"],
        explanation: ["Compte Lyon ET Actif simultanément.", "Counts Lyon AND Active together."]
      }
    ],
    advanced: {
      title: ["Matrice de contrôle qualité", "Quality-control matrix"],
      formula: ["=NB.SI.ENS($A$2:$A$100;$E2;$B$2:$B$100;$F$1)", "=COUNTIFS($A$2:$A$100,$E2,$B$2:$B$100,$F$1)"],
      explanation: ["Idéal pour un tableau croisé de comptages recopiable.", "Ideal for a copyable count cross-table."]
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
        formula: ["=MOYENNE(B2:B8)", "=AVERAGE(B2:B8)"],
        explanation: ["Moyenne des notes saisies.", "Mean of the entered grades."]
      }
    ],
    advanced: {
      title: ["Moyenne pondérée", "Weighted average"],
      formula: ["=SOMMEPROD(B2:B8;C2:C8)/SOMME(C2:C8)", "=SUMPRODUCT(B2:B8,C2:C8)/SUM(C2:C8)"],
      explanation: ["Notes pondérées par leurs coefficients.", "Grades weighted by their coefficients."]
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
        title: ["Prix par code produit", "Price by product code"],
        formula: ["=RECHERCHEV(E2;A2:B10;2;FAUX)", "=VLOOKUP(E2,A2:B10,2,FALSE)"],
        explanation: ["Trouve le code et renvoie le prix (2e colonne).", "Finds the code and returns the price (2nd column)."]
      }
    ],
    advanced: {
      title: ["Migration douce vers RECHERCHEX", "Smooth migration to XLOOKUP"],
      formula: ["=RECHERCHEX(E2;A2:A10;B2:B10)", "=XLOOKUP(E2,A2:A10,B2:B10)"],
      explanation: ["Même résultat, sans le numéro de colonne fragile ni la limite « vers la droite ».", "Same result, with no fragile column number and no rightward limit."]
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
        title: ["3e ligne, 2e colonne", "3rd row, 2nd column"],
        formula: ["=INDEX(A2:B10;3;2)", "=INDEX(A2:B10,3,2)"],
        explanation: ["Cible directement la cellule visée.", "Targets the exact cell."]
      }
    ],
    advanced: {
      title: ["INDEX + EQUIV, le couple légendaire", "INDEX + MATCH, the legendary duo"],
      formula: ["=INDEX(B2:B10;EQUIV(E2;A2:A10;0))", "=INDEX(B2:B10,MATCH(E2,A2:A10,0))"],
      explanation: ["EQUIV trouve la position, INDEX renvoie la valeur : robuste et bidirectionnel.", "MATCH finds the position, INDEX returns the value: robust and two-way."]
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
        title: ["Position d'un produit", "Position of a product"],
        formula: ["=EQUIV(E2;A2:A10;0)", "=MATCH(E2,A2:A10,0)"],
        explanation: ["Indique en quelle ligne se trouve le code.", "Tells at which row the code sits."]
      }
    ],
    advanced: {
      title: ["Dernière occurrence avec EQUIVX", "Last occurrence with XMATCH"],
      formula: ["=EQUIVX(E2;A2:A10;0;-1)", "=XMATCH(E2,A2:A10,0,-1)"],
      explanation: ["EQUIVX en mode -1 remonte la liste à l'envers.", "XMATCH with mode -1 scans the list backwards."]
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
        title: ["Division protégée", "Safe division"],
        formula: ["=SIERREUR(A1/B1;0)", "=IFERROR(A1/B1,0)"],
        explanation: ["Renvoie 0 si B1 est nul ou vide.", "Returns 0 if B1 is zero or empty."]
      }
    ],
    advanced: {
      title: ["Recherche propre sans #N/A", "Clean lookup without #N/A"],
      formula: ["=SIERREUR(RECHERCHEX(E2;A2:A10;B2:B10);\"—\")", "=IFERROR(XLOOKUP(E2,A2:A10,B2:B10),\"—\")"],
      explanation: ["Un tiret propre plutôt qu'une erreur moche — mais RECHERCHEX a déjà un 4e argument dédié.", "A neat dash instead of an ugly error — though XLOOKUP already has a dedicated 4th argument."]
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
        title: ["Nom complet", "Full name"],
        formula: ["=CONCAT(A2;\" \";B2)", "=CONCAT(A2,\" \",B2)"],
        explanation: ["Assemble prénom, espace et nom.", "Joins first name, space and surname."]
      }
    ],
    advanced: {
      title: ["Assemblage vertical avec JOINDRE.TEXTE", "Vertical assembly with TEXTJOIN"],
      formula: ["=JOINDRE.TEXTE(\", \";VRAI;A2:A5)", "=TEXTJOIN(\", \",TRUE,A2:A5)"],
      explanation: ["JOINDRE.TEXTE ajoute un séparateur et ignore les vides.", "TEXTJOIN adds a separator and skips empties."]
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
        title: ["Liste de prénoms", "First-name list"],
        formula: ["=JOINDRE.TEXTE(\", \";VRAI;A2:A5)", "=TEXTJOIN(\", \",TRUE,A2:A5)"],
        explanation: ["« Léa, Hugo, Mia » en une cellule.", "\"Léa, Hugo, Mia\" in one cell."]
      }
    ],
    advanced: {
      title: ["Filtré + joint", "Filtered + joined"],
      formula: ["=JOINDRE.TEXTE(\", \";VRAI;FILTRE(A2:A20;B2:B20=\"Actif\"))", "=TEXTJOIN(\", \",TRUE,FILTER(A2:A20,B2:B20=\"Active\"))"],
      explanation: ["Ne joint que les lignes actives.", "Joins only the active rows."]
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
        title: ["Date du jour", "Today's date"],
        formula: ["=AUJOURDHUI()", "=TODAY()"],
        explanation: ["La date se recalcule à chaque ouverture.", "The date recomputes on every open."]
      }
    ],
    advanced: {
      title: ["Anticipation d'échéance", "Deadline heads-up"],
      formula: ["=SI(AUJOURDHUI()>=E2;\"À relancer\";\"OK\")", "=IF(TODAY()>=E2,\"Chase up\",\"OK\")"],
      explanation: ["Signale les échéances dépassées dès l'ouverture.", "Flags overdue deadlines as soon as you open the file."]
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
        title: ["Horodatage", "Timestamp"],
        formula: ["=MAINTENANT()", "=NOW()"],
        explanation: ["Date + heure du moment.", "Current date + time."]
      }
    ],
    advanced: {
      title: ["Délai écoulé en direct", "Live elapsed time"],
      formula: ["=MAINTENANT()-A2", "=NOW()-A2"],
      explanation: ["Durée écoulée depuis l'instant en A2 (formattez en [h]:mm).", "Time elapsed since A2 (format as [h]:mm)."]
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
        title: ["Deux décimales", "Two decimals"],
        formula: ["=ARRONDI(12,3456;2)", "=ROUND(12.3456,2)"],
        explanation: ["Donne 12,35.", "Gives 12.35."]
      }
    ],
    advanced: {
      title: ["Arrondi bancaire propre via SOMMEPROD", "Clean banker's rounding via SUMPRODUCT"],
      formula: ["=ARRONDI(SOMMEPROD(A2:A100)/NB(A2:A100);2)", "=ROUND(SUMPRODUCT(A2:A100)/COUNT(A2:A100),2)"],
      explanation: ["Moyenne puis arrondi, sans cellule intermédiaire.", "Average then round, no helper cell."]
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
        title: ["Meilleure vente", "Best sale"],
        formula: ["=MAX(B2:B10)", "=MAX(B2:B10)"],
        explanation: ["Le montant le plus élevé.", "The highest amount."]
      }
    ],
    advanced: {
      title: ["Record par catégorie", "Record per category"],
      formula: ["=MAX.SI(B2:B100;A2:A100;\"Paris\")", "=MAXIFS(B2:B100,A2:A100,\"Paris\")"],
      explanation: ["Le maximum ne concerne que Paris.", "The maximum only within Paris."]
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
        title: ["Plus petit montant", "Smallest amount"],
        formula: ["=MIN(B2:B10)", "=MIN(B2:B10)"],
        explanation: ["La valeur la plus basse.", "The lowest value."]
      }
    ],
    advanced: {
      title: ["Minimum hors zéros", "Minimum excluding zeros"],
      formula: ["=MIN.SI(B2:B100;B2:B100;\">0\")", "=MINIFS(B2:B100,B2:B100,\">0\")"],
      explanation: ["Ignore les zéros qui faussent souvent le minimum.", "Ignores zeros that often spoil the minimum."]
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
        title: ["Dernière ligne d'une liste", "Last row of a list"],
        formula: ["=DECALER(A1;NB(A:A);0)", "=OFFSET(A1,COUNTA(A:A),0)"],
        explanation: ["Suit la liste quand elle grandit.", "Follows the list as it grows."]
      }
    ],
    advanced: {
      title: ["Fenêtre glissante de 7 jours", "7-day sliding window"],
      formula: ["=MOYENNE(DECALER(B2;-6;0;7;1))", "=AVERAGE(OFFSET(B2,-6,0,7,1))"],
      explanation: ["Moyenne des 7 derniers jours, recopiable vers le bas.", "Rolling 7-day average, copyable down."]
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
        title: ["Onglet dynamique", "Dynamic sheet"],
        formula: ["=INDIRECT(\"'\"&A1&\"'!B2\")", "=INDIRECT(\"'\"&A1&\"'!B2\")"],
        explanation: ["Le nom d'onglet vient de A1.", "The sheet name comes from A1."]
      }
    ],
    advanced: {
      title: ["Total tous onglets via SOMME + INDIRECT", "All-sheets total via SUM + INDIRECT"],
      formula: ["=SOMME(INDIRECT(\"'\"&A1&\"'!B2:B10\"))", "=SUM(INDIRECT(\"'\"&A1&\"'!B2:B10\"))"],
      explanation: ["Additionne la plage de l'onglet choisi.", "Sums the chosen sheet's range."]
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
        formula: ["=UNIQUE(A2:A100)", "=UNIQUE(A2:A100)"],
        explanation: ["Une ligne par ville.", "One row per city."]
      }
    ],
    advanced: {
      title: ["Comptage des doublons", "Duplicate counting"],
      formula: ["=NB(UNIQUE(A2:A100;;VRAI))", "=COUNT(UNIQUE(A2:A100,,TRUE))"],
      explanation: ["Compte les valeurs uniques apparues une fois.", "Counts values that appear exactly once."]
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
        title: ["Lignes « Actif »", "\"Active\" rows"],
        formula: ["=FILTRE(A2:B100;B2:B100=\"Actif\")", "=FILTER(A2:B100,B2:B100=\"Active\")"],
        explanation: ["Extrait les lignes actives.", "Extracts the active rows."]
      }
    ],
    advanced: {
      title: ["Filtre + tri + joint", "Filter + sort + join"],
      formula: ["=JOINDRE.TEXTE(\", \";VRAI;TRIER(FILTRE(A2:A100;B2:B100=\"Actif\")))", "=TEXTJOIN(\", \",TRUE,SORT(FILTER(A2:A100,B2:B100=\"Active\")))"],
      explanation: ["La chaîne complète des tableaux dynamiques.", "The full dynamic-array chain."]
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
        role: ["Colonne de tri (1 = première).", "Sort column (1 = first)."],
        required: true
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
        formula: ["=TRIER(UNIQUE(A2:A100))", "=SORT(UNIQUE(A2:A100))"],
        explanation: ["Liste des villes dans l'ordre alphabétique.", "City list in alphabetical order."]
      }
    ],
    advanced: {
      title: ["Top 10 des ventes", "Top 10 sales"],
      formula: ["=PRENDRE(TRIER(B2:B100;A2:A100;-1);10)", "=TAKE(SORT(B2:B100,A2:A100,-1),10)"],
      explanation: ["Trie décroissant puis garde les 10 premiers.", "Sorts descending then keeps the top 10."]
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
        title: ["Jours ouvrés du mois", "Working days in the month"],
        formula: ["=NB.JOURS.OUVRES(A1;FIN.MOIS(A1;0))", "=NETWORKDAYS(A1,EOMONTH(A1,0))"],
        explanation: ["Du 1er à la fin du mois, week-ends exclus.", "From the 1st to month-end, weekends excluded."]
      }
    ],
    advanced: {
      title: ["Délai contractuel réel", "Real contractual deadline"],
      formula: ["=NB.JOURS.OUVRES(A2;B2;JoursFeries)", "=NETWORKDAYS(A2,B2,Holidays)"],
      explanation: ["Jours réellement travaillables entre signature et livraison.", "Truly workable days between signing and delivery."]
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
        title: ["Fin du mois courant", "End of this month"],
        formula: ["=FIN.MOIS(AUJOURDHUI();0)", "=EOMONTH(TODAY(),0)"],
        explanation: ["Dernier jour du mois en cours.", "Last day of the current month."]
      }
    ],
    advanced: {
      title: ["Échéancier mensuel", "Monthly schedule"],
      formula: ["=FIN.MOIS($A$2;LIGNE()-2)", "=EOMONTH($A$2,ROW()-2)"],
      explanation: ["Une ligne par mois, recopiable vers le bas.", "One row per month, copyable downward."]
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
        title: ["3 premières lettres", "First 3 letters"],
        formula: ["=GAUCHE(A2;3)", "=LEFT(A2,3)"],
        explanation: ["Le code à 3 lettres.", "The 3-letter code."]
      }
    ],
    advanced: {
      title: ["Initiales proprement", "Neat initials"],
      formula: ["=GAUCHE(A2;1)&\". \"&B2", "=LEFT(A2,1)&\". \"&B2"],
      explanation: ["Initiale du prénom + nom.", "First-name initial + surname."]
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
        title: ["Milieu d'un code", "Middle of a code"],
        formula: ["=STXT(A2;4;2)", "=MID(A2,4,2)"],
        explanation: ["Caractères 4 et 5.", "Characters 4 and 5."]
      }
    ],
    advanced: {
      title: ["Extrait adaptatif cherchant un tiret", "Adaptive extraction around a dash"],
      formula: ["=STXT(A2;TROUVE(\"-\",A2)+1;99)", "=MID(A2,FIND(\"-\",A2)+1,99)"],
      explanation: ["Lit tout ce qui suit le premier tiret.", "Reads everything after the first dash."]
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
        title: ["Nom propre", "Proper name"],
        formula: ["=NOMPROPRE(A2)", "=PROPER(A2)"],
        explanation: ["« jean dupont » devient « Jean Dupont ».", "\"jean dupont\" becomes \"Jean Dupont\"."]
      }
    ],
    advanced: {
      title: ["Nettoyage en deux temps", "Two-step cleanup"],
      formula: ["=NOMPROPRE(SUPPRESPACE(A2))", "=PROPER(TRIM(A2))"],
      explanation: ["Supprime les espaces doubles puis capitalise.", "Removes double spaces then capitalizes."]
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
        title: ["Date fixe", "Fixed date"],
        formula: ["=DATE(2026;12;18)", "=DATE(2026,12,18)"],
        explanation: ["18 décembre 2026.", "18 December 2026."]
      }
    ],
    advanced: {
      title: ["Date d'échéance calculée", "Computed due date"],
      formula: ["=DATE(ANNEE(A2);MOIS(A2)+1;1)", "=DATE(YEAR(A2),MONTH(A2)+1,1)"],
      explanation: ["Premier du mois suivant.", "First of next month."]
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
        title: ["Total nommé", "Named total"],
        formula: ["=LET(t;SOMME(A2:A10);t*1,2)", "=LET(t,SUM(A2:A10),t*1.2)"],
        explanation: ["t = total, puis t × 1,2.", "t = total, then t × 1.2."]
      }
    ],
    advanced: {
      title: ["RECHERCHEX lisible", "Readable XLOOKUP"],
      formula: ["=LET(code;E2;RECHERCHEX(code;A2:A10;B2:B10))", "=LET(code,E2,XLOOKUP(code,A2:A10,B2:B10))"],
      explanation: ["Le nom « code » documente l'intention.", "The name \"code\" documents intent."]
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
        title: ["TVA sur mesure", "Custom VAT"],
        formula: ["=LAMBDA(x;x*1,2)(100)", "=LAMBDA(x,x*1.2)(100)"],
        explanation: ["Applique ×1,2 à 100.", "Applies ×1.2 to 100."]
      }
    ],
    advanced: {
      title: ["Figure dans le gestionnaire de noms", "Stored in Name Manager"],
      formula: ["=LAMBDA(montant;taux;montant*(1+taux))", "=LAMBDA(amount,rate,amount*(1+rate))"],
      explanation: ["Définie une fois dans le Gestionnaire de noms, utilisable partout.", "Defined once in Name Manager, usable everywhere."]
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
        title: ["Suite 1 à 5", "Sequence 1 to 5"],
        formula: ["=SEQUENCE(5)", "=SEQUENCE(5)"],
        explanation: ["1, 2, 3, 4, 5.", "1, 2, 3, 4, 5."]
      }
    ],
    advanced: {
      title: ["Calendrier automatique", "Automatic calendar"],
      formula: ["=SEQUENCE(7;1;AUJOURDHUI();1)", "=SEQUENCE(7,1,TODAY(),1)"],
      explanation: ["7 dates à partir d'aujourd'hui.", "7 dates starting today."]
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
        title: ["Mots en colonnes", "Words into columns"],
        formula: ["=FRACTIONNER.TEXTE(A1;\";\")", "=TEXTSPLIT(A1,\";\")"],
        explanation: ["« a;b;c » devient trois colonnes.", "\"a;b;c\" becomes three columns."]
      }
    ],
    advanced: {
      title: ["Découpage sur plusieurs délimiteurs", "Split on several delimiters"],
      formula: ["=FRACTIONNER.TEXTE(A1;{\";\";\" \"})", "=TEXTSPLIT(A1,{\";\"\" \"})"],
      explanation: ["Point-virgule OU espace sépare.", "Semicolon OR space separates."]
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
        title: ["Mensualité d'un prêt", "Loan monthly payment"],
        formula: ["=VPM(0,05/12;60;-10000)", "=PMT(0.05/12,60,-10000)"],
        explanation: ["Prêt de 10 000 € sur 5 ans à 5 %.", "€10,000 over 5 years at 5%."]
      }
    ],
    advanced: {
      title: ["Capacité d'emprunt inverse", "Reverse borrowing capacity"],
      formula: ["=VA(0,04/12;240;-VPM(0,04/12;240;100000))", "=PV(0.04/12,240,-PMT(0.04/12,240,100000))"],
      explanation: ["Retrouve le capital pour une mensualité cible.", "Finds the principal for a target payment."]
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
        title: ["VAN d'un projet", "Project NPV"],
        formula: ["=VAN(0,08;1000;1200;1300)", "=NPV(0.08,1000,1200,1300)"],
        explanation: ["Flux actualisés à 8 %.", "Flows discounted at 8%."]
      }
    ],
    advanced: {
      title: ["VAN avec investissement initial", "NPV with initial investment"],
      formula: ["=VAN(0,08;B2:B6)-5000", "=NPV(0.08,B2:B6)-5000"],
      explanation: ["L'investissement n'est pas actualisé : il part en année 0.", "The investment isn't discounted: it's year 0."]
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
        title: ["Revenu médian", "Median income"],
        formula: ["=MEDIANE(B2:B100)", "=MEDIAN(B2:B100)"],
        explanation: ["50 % gagnent moins, 50 % plus.", "50% earn less, 50% more."]
      }
    ],
    advanced: {
      title: ["Médiane des clients actifs", "Median of active customers"],
      formula: ["=MEDIANE(FILTRE(B2:B100;A2:A100=\"Actif\"))", "=MEDIAN(FILTER(B2:B100,A2:A100=\"Active\"))"],
      explanation: ["Filtre puis médiane en une formule.", "Filter then median in one formula."]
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
        title: ["Pub vs ventes", "Ads vs sales"],
        formula: ["=COEFFICIENT.CORRELATION(A2:A12;B2:B12)", "=CORREL(A2:A12,B2:B12)"],
        explanation: ["0,85 : forte relation positive.", "0.85: strong positive relationship."]
      }
    ],
    advanced: {
      title: ["Matrice de corrélations", "Correlation matrix"],
      formula: ["=COEFFICIENT.CORRELATION($A$2:$A$12;B$2:B$12)", "=CORREL($A$2:$A$12,B$2:B$12)"],
      explanation: ["Références mixtes : toute la matrice en un glissement.", "Mixed references: the whole matrix in one fill."]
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
        title: ["Dispersion des notes", "Grade spread"],
        formula: ["=ECARTYPE.STANDARD(B2:B8)", "=STDEV.S(B2:B8)"],
        explanation: ["Écart moyen autour de la moyenne.", "Average deviation around the mean."]
      }
    ],
    advanced: {
      title: ["Coefficient de variation", "Coefficient of variation"],
      formula: ["=ECARTYPE.STANDARD(B2:B8)/MOYENNE(B2:B8)", "=STDEV.S(B2:B8)/AVERAGE(B2:B8)"],
      explanation: ["Dispersion relative, comparable entre séries.", "Relative spread, comparable across series."]
    },
    tips: [
      ["ECARTYPE.STANDARD pour un échantillon ; ECARTYPE.PEARSON si population complète.", "STDEV.S for a sample; STDEV.P for a full population."]
    ],
    pitfalls: [
      ["Choisir .S ou .P change peu dès 30 points, mais tranchez en connaissance de cause.", "Choosing .S vs .P matters little past 30 points, but choose knowingly."]
    ]
  }
};
