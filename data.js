/* MisterExcel — données des 540 fiches (FR/EN) */
const CATS = {
  maths:{fr:"Mathématiques",en:"Math & Trig",c:"#0E7A4D",bg:"#E2F1E8"},
  logique:{fr:"Logique",en:"Logical",c:"#7C3AED",bg:"#EFE9FB"},
  recherche:{fr:"Recherche",en:"Lookup & Reference",c:"#2563EB",bg:"#E4EDFD"},
  texte:{fr:"Texte",en:"Text",c:"#B45309",bg:"#FBF0DC"},
  dates:{fr:"Dates et heures",en:"Date & Time",c:"#0F766E",bg:"#DDF3F0"},
  stats:{fr:"Statistiques",en:"Statistical",c:"#8B5CF6",bg:"#F0E9FD"},
  finance:{fr:"Finance",en:"Financial",c:"#0369A1",bg:"#E0F0F9"},
  info:{fr:"Informations",en:"Information",c:"#475569",bg:"#EBEFF3"},
  ingenierie:{fr:"Ingénierie",en:"Engineering",c:"#BE185D",bg:"#FBE4EF"},
  cube:{fr:"Cube",en:"Cube",c:"#334155",bg:"#E8EDF2"},
  web:{fr:"Web et nouvelles",en:"Web & New",c:"#15803D",bg:"#E3F4E6"},
  heritage:{fr:"Héritage",en:"Legacy",c:"#78716C",bg:"#F0EDE9"}
};
const LEVELS = ["Débutant","Intermédiaire","Avancé"];
const LV_EN = {"Débutant":"Beginner","Intermédiaire":"Intermediate","Avancé":"Advanced"};

/* Fiches enrichies : [titreFR,titreEN,formuleFR,formuleEN,explFR,explEN] */
const CURATED = {
SUM:{d:["Additionne toutes les valeurs d'une plage en une seule formule.","Adds up all the values of a range in a single formula."],
args:[["nombre1","number1","Première valeur ou plage à additionner.","First value or range to add.",1],["nombre2…","number2…","Valeurs ou plages supplémentaires (255 max).","Additional values or ranges (255 max)."]],
ex:[["Total d'une colonne","Total of a column","=SOMME(A2:A10)","=SUM(A2:A10)","Additionne les ventes de A2 à A10.","Adds the sales from A2 to A10."],
["Total conditionnel simple","Simple conditional total","=SOMME(A2:A10;B2:B10)","=SUM(A2:A10,B2:B10)","Ajoute deux plages séparées par un point-virgule.","Adds two ranges separated by a semicolon."]],
adv:["Somme sous condition dynamique","Dynamic conditional sum","=SOMME(FILTRE(B2:B100;A2:A100=\"Paris\"))","=SUM(FILTER(B2:B100,A2:A100=\"Paris\"))","FILTRE ne garde que les lignes « Paris », puis SOMME totalise. Idéal avec des tableaux dynamiques.","FILTER keeps only the \"Paris\" rows, then SUM totals them. Perfect with dynamic arrays."],
tips:[["SOMME ignore le texte et les cellules vides.","SUM ignores text and empty cells."],["Utilisez SOMME plutôt que A1+A2+… : elle reste juste si vous insérez des lignes.","Prefer SUM over A1+A2+…: it stays correct when you insert rows."]],
pit:[["=A1+A10 oublie les lignes insérées entre les deux ; SOMME(A1:A10) les inclut.","=A1+A10 misses rows inserted in between; SUM(A1:A10) includes them."]]},
IF:{d:["Renvoie un résultat différent selon qu'une condition est vraie ou fausse.","Returns one result if a condition is true, another if it is false."],
args:[["test_logique","logical_test","Condition à évaluer (VRAI/FAUX).","Condition to evaluate (TRUE/FALSE).",1],["valeur_si_vrai","value_if_true","Résultat si la condition est vraie.","Result if the condition is true.",1],["valeur_si_faux","value_if_false","Résultat si la condition est fausse.","Result if the condition is false."]],
ex:[["Mention selon la note","Grade label","=SI(A1>=10;\"Admis\";\"Refusé\")","=IF(A1>=10,\"Pass\",\"Fail\")","Compare la note à 10 et affiche le texte adapté.","Compares the grade to 10 and shows the matching label."]],
adv:["Imbrication lisible avec SI.CONDITIONS","Readable nesting with IFS","=SI.CONDITIONS(A1>=16;\"Excellent\";A1>=10;\"Admis\";VRAI;\"Refusé\")","=IFS(A1>=16,\"Excellent\",A1>=10,\"Pass\",TRUE,\"Fail\")","SI.CONDITIONS évite les SI imbriqués illisibles dès 3 cas.","IFS avoids unreadable nested IFs from three cases upward."],
tips:[["Combinez avec ET / OU pour tester plusieurs conditions : =SI(ET(A1>0;B1>0);…)","Combine with AND / OR for several conditions: =IF(AND(A1>0,B1>0),…)"]],
pit:[["Oublier les guillemets autour du texte : =SI(A1>=10;Admis;…) renvoie #NOM?.","Forgetting quotes around text: =IF(A1>=10,Pass,…) returns #NAME?."]]},
XLOOKUP:{d:["Trouve une valeur et récupère l'information qui lui correspond, sans les limites de RECHERCHEV.","Finds a value and returns the matching information, without VLOOKUP's limits."],
args:[["valeur_cherchée","lookup_value","Valeur à rechercher.","Value to look up.",1],["tableau_recherche","lookup_array","Plage où chercher (colonne ou ligne).","Range to search (column or row).",1],["tableau_renvoyé","return_array","Plage contenant le résultat.","Range holding the result.",1],["si_non_trouvé","if_not_found","Texte affiché si la valeur est absente.","Text shown when the value is not found."],["mode_correspondance","match_mode","0 = exacte, -1 = plus petit, 1 = plus grand, 2 = joker.","0 = exact, -1 = next smaller, 1 = next larger, 2 = wildcard."]],
ex:[["Prix d'un produit","Price of a product","=RECHERCHEX(E2;A2:A10;B2:B10;\"Introuvable\")","=XLOOKUP(E2,A2:A10,B2:B10,\"Not found\")","Cherche le code en E2 et renvoie son prix.","Looks up the code in E2 and returns its price."]],
adv:["Recherche de la dernière occurrence","Last-occurrence lookup","=RECHERCHEX(E2;A2:A10;B2:B10;;-1)","=XLOOKUP(E2,A2:A10,B2:B10,,-1)","Le mode -1 cherche la valeur inférieure ou égale la plus proche — combinez-le à RECHERCHEX inversée pour le dernier doublon.","Match mode -1 returns the closest smaller-or-equal value — combine with a reversed range for the last duplicate."],
tips:[["RECHERCHEX peut renvoyer plusieurs colonnes d'un coup : =RECHERCHEX(E2;A2:A10;B2:D10)","XLOOKUP can return several columns at once: =XLOOKUP(E2,A2:A10,B2:D10)"]],
pit:[["RECHERCHEV ne voit que vers la droite ; RECHERCHEX cherche dans toutes les directions.","VLOOKUP only searches rightwards; XLOOKUP searches in any direction."]]},
SUMIF:{d:["Additionne uniquement les valeurs qui répondent à un critère.","Adds up only the values that meet a criterion."],
args:[["plage","range","Plage testée par le critère.", "Range tested by the criterion.",1],["critère","criteria","Condition (ex. \"Paris\", \">500\").","Condition (e.g. \"Paris\", \">500\").",1],["somme_plage","sum_range","Plage à additionner (sinon = plage).","Range to sum (defaults to range)."]],
ex:[["Total des ventes à Paris","Total sales in Paris","=SOMME.SI(A2:A5;\"Paris\";B2:B5)","=SUMIF(A2:A5,\"Paris\",B2:B5)","Additionne B uniquement pour les lignes « Paris ».","Adds B only for \"Paris\" rows."]],
adv:["Critère dynamique depuis une cellule","Dynamic criterion from a cell","=SOMME.SI(A2:A5;E1;B2:B5)","=SUMIF(A2:A5,E1,B2:B5)","Mettez le critère dans une cellule (E1) : changez-le, le total suit automatiquement.","Put the criterion in a cell (E1): change it and the total follows."],
tips:[["Pour plusieurs critères, passez à SOMME.SI.ENS.","For several criteria, switch to SUMIFS."]],
pit:[["Attention aux espaces cachés dans les critères texte (« Paris » ≠ « Paris »).","Watch out for hidden spaces in text criteria (\"Paris\" ≠ \"Paris \")."]]},
COUNTIF:{d:["Compte les cellules qui répondent à un critère précis.","Counts the cells that match a given criterion."],
args:[["plage","range","Plage à tester.","Range to test.",1],["critère","criteria","Condition (ex. \">50\", \"*Paris*\").","Condition (e.g. \">50\", \"*Paris*\").",1]],
ex:[["Commandes de plus de 50 €","Orders over €50","=NB.SI(A1:A10;\">50\")","=COUNTIF(A1:A10,\">50\")","Compte les montants strictement supérieurs à 50.","Counts amounts strictly greater than 50."]],
adv:["Compter les doublons","Count duplicates","=NB.SI(A2:A100;A2)","=COUNTIF(A2:A100,A2)","En colonne C, ce compteur révèle les valeurs répétées (utile en nettoyage de données).","In column C, this reveals repeated values (handy for data cleaning)."],
tips:[["Le joker * cherche « contient » : \"*Paris*\" trouve Paris, Paris 8e…","The * wildcard means \"contains\": \"*Paris*\" finds Paris, Paris 8th…"]],
pit:[["NB.SI compte du texte dans les nombres selon les paramètres régionaux ; vérifiez le type des données.","COUNTIF may count text-vs-number differently by locale; check data types."]]},
SUMIFS:{d:["Additionne selon plusieurs critères simultanés.","Adds up values matching several criteria at once."],
args:[["somme_plage","sum_range","Plage à additionner.", "Range to sum.",1],["plage_critère1","criteria_range1","Première plage de test.","First test range.",1],["critère1","criteria1","Premier critère.","First criterion.",1],["plage_critère2…","criteria_range2…","Paires plage/critère supplémentaires.","Further range/criterion pairs."]],
ex:[["Ventes Paris au-dessus de 500 €","Paris sales over €500","=SOMME.SI.ENS(B2:B10;A2:A10;\"Paris\";B2:B10;\">500\")","=SUMIFS(B2:B10,A2:A10,\"Paris\",B2:B10,\">500\")","Deux conditions : ville = Paris ET montant > 500.","Two conditions: city = Paris AND amount > 500."]],
adv:["Tableau de bord par critères","Dashboard by criteria","=SOMME.SI.ENS($B$2:$B$100;$A$2:$A$100;$E2;$C$2:$C$100;\">\"&$F$1)","=SUMIFS($B$2:$B$100,$A$2:$A$100,$E2,$C$2:$C$100,\">\"&$F$1)","Références mixtes : recopieable en matrice de synthèse par ville et seuil.","Mixed references: copyable as a summary matrix by city and threshold."],
tips:[["L'ordre des arguments s'inverse par rapport à SOMME.SI : la plage sommée vient en premier.","Argument order flips vs SUMIF: the summed range comes first."]],
pit:[["Mélanger des tailles de plages différentes renvoie #VALEUR!.","Mismatched range sizes return #VALUE!."]]},
COUNTIFS:{d:["Compte les lignes qui satisfont tous vos critères à la fois.","Counts rows that satisfy all your criteria at once."],
args:[["plage1","range1","Première plage de test.","First test range.",1],["critère1","criteria1","Premier critère.","First criterion.",1],["plage2…","range2…","Paires plage/critère supplémentaires.","Further range/criterion pairs."]],
ex:[["Clients actifs de Lyon","Active Lyon customers","=NB.SI.ENS(A2:A10;\"Lyon\";B2:B10;\"Actif\")","=COUNTIFS(A2:A10,\"Lyon\",B2:B10,\"Active\")","Compte Lyon ET Actif simultanément.","Counts Lyon AND Active together."]],
adv:["Matrice de contrôle qualité","Quality-control matrix","=NB.SI.ENS($A$2:$A$100;$E2;$B$2:$B$100;$F$1)","=COUNTIFS($A$2:$A$100,$E2,$B$2:$B$100,$F$1)","Idéal pour un tableau croisé de comptages recopiable.","Ideal for a copyable count cross-table."],
tips:[["Associez-le à SOMME.SI.ENS pour des mini-rapports sans tableau croisé dynamique.","Pair it with SUMIFS for mini-reports without pivot tables."]],
pit:[["NB.SI.ENS exige toutes les conditions (ET logique) ; pour OU, additionnez plusieurs NB.SI.","COUNTIFS requires ALL conditions (AND logic); for OR, add several COUNTIFs."]]},
AVERAGE:{d:["Calcule la moyenne arithmétique d'une plage.","Computes the arithmetic mean of a range."],
args:[["nombre1","number1","Première valeur ou plage.","First value or range.",1],["nombre2…","number2…","Valeurs supplémentaires.","More values."]],
ex:[["Moyenne des notes","Average grade","=MOYENNE(B2:B8)","=AVERAGE(B2:B8)","Moyenne des notes saisies.","Mean of the entered grades."]],
adv:["Moyenne pondérée","Weighted average","=SOMMEPROD(B2:B8;C2:C8)/SOMME(C2:C8)","=SUMPRODUCT(B2:B8,C2:C8)/SUM(C2:C8)","Notes pondérées par leurs coefficients.","Grades weighted by their coefficients."],
tips:[["MOYENNE.SI / MOYENNE.SI.ENS filtrent avant de moyenner.","AVERAGEIF / AVERAGEIFS filter before averaging."]],
pit:[["MOYENNE inclut les zéros ; diviser par NB évite le piège si les vides doivent être exclus… en fait MOYENNE ignore déjà les vides.","AVERAGE includes zeros; it already ignores empty cells."]]},
VLOOKUP:{d:["Cherche une valeur dans la première colonne d'un tableau et renvoie la colonne choisie.","Looks up a value in a table's first column and returns another column."],
args:[["valeur_cherchée","lookup_value","Valeur recherchée.","Value to look up.",1],["table_matrice","table_array","Tableau de recherche complet.","The whole lookup table.",1],["no_index_col","col_index_num","Numéro de colonne à renvoyer (1 = première).","Column number to return (1 = first).",1],["valeur_proche","range_lookup","FAUX = correspondance exacte.","FALSE = exact match."]],
ex:[["Prix par code produit","Price by product code","=RECHERCHEV(E2;A2:B10;2;FAUX)","=VLOOKUP(E2,A2:B10,2,FALSE)","Trouve le code et renvoie le prix (2e colonne).","Finds the code and returns the price (2nd column)."]],
adv:["Migration douce vers RECHERCHEX","Smooth migration to XLOOKUP","=RECHERCHEX(E2;A2:A10;B2:B10)","=XLOOKUP(E2,A2:A10,B2:B10)","Même résultat, sans le numéro de colonne fragile ni la limite « vers la droite ».","Same result, with no fragile column number and no rightward limit."],
tips:[["Préférez RECHERCHEX pour tout nouveau classeur ; RECHERCHEV reste partout compatible.","Prefer XLOOKUP in new workbooks; VLOOKUP stays universally compatible."]],
pit:[["Insérer une colonne décale les prix : le « 2 » renvoie alors la mauvaise colonne.","Inserting a column shifts prices: the \"2\" then returns the wrong column."]]},
INDEX:{d:["Renvoie la valeur d'une cellule selon son numéro de ligne et de colonne.","Returns the value at a given row and column number."],
args:[["référence","reference","Plage ou tableau.","Range or table.",1],["no_ligne","row_num","Numéro de ligne (dans la plage).","Row number (within the range).",1],["no_colonne","column_num","Numéro de colonne.","Column number."]],
ex:[["3e ligne, 2e colonne","3rd row, 2nd column","=INDEX(A2:B10;3;2)","=INDEX(A2:B10,3,2)","Cible directement la cellule visée.","Targets the exact cell."]],
adv:["INDEX + EQUIV, le couple légendaire","INDEX + MATCH, the legendary duo","=INDEX(B2:B10;EQUIV(E2;A2:A10;0))","=INDEX(B2:B10,MATCH(E2,A2:A10,0))","EQUIV trouve la position, INDEX renvoie la valeur : robuste et bidirectionnel.","MATCH finds the position, INDEX returns the value: robust and two-way."],
tips:[["INDEX(Plage;0) renvoie toute une colonne — parfait dans les tableaux dynamiques.","INDEX(range,0) returns a whole column — great in dynamic arrays."]],
pit:[["INDEX compte à partir du début de la plage donnée, pas de la feuille.","INDEX counts from the start of the given range, not the sheet."]]},
MATCH:{d:["Trouve la position (le numéro) d'une valeur dans une plage.","Finds the position (number) of a value in a range."],
args:[["valeur_cherchée","lookup_value","Valeur à trouver.","Value to find.",1],["plage","lookup_array","Plage de recherche.","Search range.",1],["type","match_type","0 = exacte ; 1 = plus grand inférieur ; -1 = plus petit supérieur.","0 = exact; 1 = largest ≤; -1 = smallest ≥."]],
ex:[["Position d'un produit","Position of a product","=EQUIV(E2;A2:A10;0)","=MATCH(E2,A2:A10,0)","Indique en quelle ligne se trouve le code.","Tells at which row the code sits."]],
adv:["Dernière occurrence avec EQUIVX","Last occurrence with XMATCH","=EQUIVX(E2;A2:A10;0;-1)","=XMATCH(E2,A2:A10,0,-1)","EQUIVX en mode -1 remonte la liste à l'envers.","XMATCH with mode -1 scans the list backwards."],
tips:[["EQUIVX (XMATCH) remplace EQUIV dans les classeurs récents.","XMATCH replaces MATCH in recent workbooks."]],
pit:[["Type 1 exige des données triées croissant, sinon résultat faux sans erreur.","Type 1 needs ascending data, otherwise a silent wrong answer."]]},
IFERROR:{d:["Renvoie une valeur de remplacement quand une formule échoue.","Returns a fallback value when a formula fails."],
args:[["valeur","value","Formule à protéger.","Formula to protect.",1],["valeur_si_erreur","value_if_error","Résultat si erreur (#DIV/0!, #N/A…).","Result on error (#DIV/0!, #N/A…).",1]],
ex:[["Division protégée","Safe division","=SI.ERREUR(A1/B1;0)","=IFERROR(A1/B1,0)","Renvoie 0 si B1 est nul ou vide.","Returns 0 if B1 is zero or empty."]],
adv:["Recherche propre sans #N/A","Clean lookup without #N/A","=SI.ERREUR(RECHERCHEX(E2;A2:A10;B2:B10);\"—\")","=IFERROR(XLOOKUP(E2,A2:A10,B2:B10),\"—\")","Un tiret propre plutôt qu'une erreur moche — mais RECHERCHEX a déjà un 4e argument dédié.","A neat dash instead of an ugly error — though XLOOKUP already has a dedicated 4th argument."],
tips:[["SI.NA ne capture que #N/A ; SI.ERREUR capture tout.","IFNA catches only #N/A; IFERROR catches everything."]],
pit:[["SI.ERREUR partout masque les vraies erreurs de conception : réservez-le aux cas limites.","Blanket IFERROR hides real design bugs: reserve it for edge cases."]]},
CONCAT:{d:["Réunit plusieurs textes (et plages) dans une seule cellule.","Joins several texts (and ranges) into one cell."],
args:[["texte1","text1","Premier texte ou plage.","First text or range.",1],["texte2…","text2…","Textes supplémentaires.","More texts."]],
ex:[["Nom complet","Full name","=CONCAT(A2;\" \";B2)","=CONCAT(A2,\" \",B2)","Assemble prénom, espace et nom.","Joins first name, space and surname."]],
adv:["Assemblage vertical avec JOINTEXTE","Vertical assembly with TEXTJOIN","=JOINTEXTE(\", \";VRAI;A2:A5)","=TEXTJOIN(\", \",TRUE,A2:A5)","JOINTEXTE ajoute un séparateur et ignore les vides.","TEXTJOIN adds a separator and skips empties."],
tips:[["CONCAT accepte des plages entières là où CONCATENER demandait cellule par cellule.","CONCAT accepts whole ranges where CONCATENATE needed cell by cell."]],
pit:[["Oublier l'espace « \" \" » colle les mots : « JeanDupont ».","Forgetting the \" \" space glues words together: \"JeanDupont\"."]]},
TEXTJOIN:{d:["Assemble des textes avec un séparateur, en ignorant les vides si demandé.","Joins texts with a separator, optionally skipping empties."],
args:[["délimiteur","delimiter","Texte de séparation (ex. \", \").","Separator text (e.g. \", \").",1],["ignorer_vide","ignore_empty","VRAI = saute les cellules vides.","TRUE = skip empty cells.",1],["texte…","text…","Plages ou textes à joindre.","Ranges or texts to join.",1]],
ex:[["Liste de prénoms","First-name list","=JOINTEXTE(\", \";VRAI;A2:A5)","=TEXTJOIN(\", \",TRUE,A2:A5)","« Léa, Hugo, Mia » en une cellule.","\"Léa, Hugo, Mia\" in one cell."]],
adv:["Filtré + joint","Filtered + joined","=JOINTEXTE(\", \";VRAI;FILTRE(A2:A20;B2:B20=\"Actif\"))","=TEXTJOIN(\", \",TRUE,FILTER(A2:A20,B2:B20=\"Active\"))","Ne joint que les lignes actives.","Joins only the active rows."],
tips:[["Le séparateur peut être un saut de ligne : CAR(10).","The separator can be a line break: CHAR(10)."]],
pit:[["JOINTEXTE exige Excel 2019+ ou Microsoft 365.","TEXTJOIN needs Excel 2019+ or Microsoft 365."]]},
TODAY:{d:["Affiche la date du jour, toujours à jour.","Displays today's date, always current."],
args:[],
ex:[["Date du jour","Today's date","=AUJOURDHUI()","=TODAY()","La date se recalcule à chaque ouverture.","The date recomputes on every open."]],
adv:["Anticipation d'échéance","Deadline heads-up","=SI(AUJOURDHUI()>=E2;\"À relancer\";\"OK\")","=IF(TODAY()>=E2,\"Chase up\",\"OK\")","Signale les échéances dépassées dès l'ouverture.","Flags overdue deadlines as soon as you open the file."],
tips:[["MAINTENANT() ajoute l'heure courante.","NOW() also adds the current time."]],
pit:[["AUJOURDHUI() est volatile : la valeur change à chaque recalcul, ne la figez pas dans un historique.","TODAY() is volatile: it changes on each recalculation — don't freeze it into history."]]},
NOW:{d:["Affiche la date et l'heure courantes.","Displays the current date and time."],
args:[],ex:[["Horodatage","Timestamp","=MAINTENANT()","=NOW()","Date + heure du moment.","Current date + time."]],
adv:["Délai écoulé en direct","Live elapsed time","=MAINTENANT()-A2","=NOW()-A2","Durée écoulée depuis l'instant en A2 (formattez en [h]:mm).","Time elapsed since A2 (format as [h]:mm)."],
tips:[["MAINTENANT() se recalcule souvent : parfait pour un journal d'actions.","NOW() recalculates often: perfect for an activity log."]],
pit:[["Ne l'utilisez pas comme clé de tri stable : elle bouge à chaque recalcul.","Don't use it as a stable sort key: it moves at every recalculation."]]},
ROUND:{d:["Arrondit un nombre au nombre de décimales indiqué.","Rounds a number to the specified decimals."],
args:[["nombre","number","Valeur à arrondir.","Value to round.",1],["no_chiffres","num_digits","Décimales (négatif = dizaines, centaines…).","Decimals (negative = tens, hundreds…).",1]],
ex:[["Deux décimales","Two decimals","=ARRONDI(12,3456;2)","=ROUND(12.3456,2)","Donne 12,35.","Gives 12.35."]],
adv:["Arrondi bancaire propre via SOMMEPROD","Clean banker's rounding via SUMPRODUCT","=ARRONDI(SOMMEPROD(A2:A100)/NB(A2:A100);2)","=ROUND(SUMPRODUCT(A2:A100)/COUNT(A2:A100),2)","Moyenne puis arrondi, sans cellule intermédiaire.","Average then round, no helper cell."],
tips:[["ARRONDI.INF / ARRONDI.SUP forcent la direction.","ROUNDDOWN / ROUNDUP force the direction."]],
pit:[["L'affichage à 2 décimales n'arrondit pas la valeur ; utilisez ARRONDI pour les calculs.","Number formatting doesn't round the value; use ROUND for calculations."]]},
MAX:{d:["Renvoie la plus grande valeur d'une plage.","Returns the largest value in a range."],
args:[["nombre1","number1","Première valeur ou plage.","First value or range.",1],["nombre2…","number2…","Autres valeurs.","More values."]],
ex:[["Meilleure vente","Best sale","=MAX(B2:B10)","=MAX(B2:B10)","Le montant le plus élevé.","The highest amount."]],
adv:["Record par catégorie","Record per category","=MAX.SI.ENS(B2:B100;A2:A100;\"Paris\")","=MAXIFS(B2:B100,A2:A100,\"Paris\")","Le maximum ne concerne que Paris.","The maximum only within Paris."],
tips:[["GRANDE.VALEUR(plage;2) donne la 2e plus grande valeur.","LARGE(range,2) gives the 2nd largest value."]],
pit:[["MAX ignore le texte ; MAXA inclut les cellules texte comme 0… et le logique.","MAX ignores text; MAXA counts text as 0… and logicals."]]},
MIN:{d:["Renvoie la plus petite valeur d'une plage.","Returns the smallest value in a range."],
args:[["nombre1","number1","Première valeur ou plage.","First value or range.",1],["nombre2…","number2…","Autres valeurs.","More values."]],
ex:[["Plus petit montant","Smallest amount","=MIN(B2:B10)","=MIN(B2:B10)","La valeur la plus basse.","The lowest value."]],
adv:["Minimum hors zéros","Minimum excluding zeros","=MIN.SI.ENS(B2:B100;B2:B100;\">0\")","=MINIFS(B2:B100,B2:B100,\">0\")","Ignore les zéros qui faussent souvent le minimum.","Ignores zeros that often spoil the minimum."],
tips:[["PETITE.VALEUR(plage;1) équivaut à MIN.","SMALL(range,1) equals MIN."]],
pit:[["MIN sur une plage vide renvoie 0, pas un vide.","MIN of an empty range returns 0, not blank."]]},
OFFSET:{d:["Renvoie une plage décalée par rapport à une cellule de départ (dynamique).","Returns a range offset from a starting cell (dynamic)."],
args:[["référence","reference","Cellule d'origine.","Starting cell.",1],["lignes","rows","Décalage vertical (+ bas, − haut).","Vertical offset (+ down, − up).",1],["colonnes","cols","Décalage horizontal.","Horizontal offset.",1],["hauteur","height","Hauteur de la plage renvoyée.","Height of the returned range."],["largeur","width","Largeur de la plage renvoyée.","Width of the returned range."]],
ex:[["Dernière ligne d'une liste","Last row of a list","=DECALER(A1;NB(A:A);0)","=OFFSET(A1,COUNTA(A:A),0)","Suit la liste quand elle grandit.","Follows the list as it grows."]],
adv:["Fenêtre glissante de 7 jours","7-day sliding window","=MOYENNE(DECALER(B2;-6;0;7;1))","=AVERAGE(OFFSET(B2,-6,0,7,1))","Moyenne des 7 derniers jours, recopiable vers le bas.","Rolling 7-day average, copyable down."],
tips:[["DECALER est volatile : Excel recalcule tout à chaque changement.","OFFSET is volatile: Excel recalculates everything on each change."]],
pit:[["Préférez INDEX:INDEX ou les tableaux structurés pour les gros classeurs (performance).","Prefer INDEX:INDEX or structured tables on large workbooks (performance)."]]},
INDIRECT:{d:["Transforme un texte en référence de cellule.","Turns text into a cell reference."],
args:[["réf_texte","ref_text","Texte de la référence (ex. \"B2\").","Reference text (e.g. \"B2\").",1],["a1","a1","VRAI = notation A1 ; FAUX = L1C1.","TRUE = A1 notation; FALSE = R1C1."]],
ex:[["Onglet dynamique","Dynamic sheet","=INDIRECT(\"'\"&A1&\"'!B2\")","=INDIRECT(\"'\"&A1&\"'!B2\")","Le nom d'onglet vient de A1.","The sheet name comes from A1."]],
adv:["Total tous onglets via SOMME + INDIRECT","All-sheets total via SUM + INDIRECT","=SOMME(INDIRECT(\"'\"&A1&\"'!B2:B10\"))","=SUM(INDIRECT(\"'\"&A1&\"'!B2:B10\"))","Additionne la plage de l'onglet choisi.","Sums the chosen sheet's range."],
tips:[["INDIRECT + DECALER = navigation par menus déroulants.","INDIRECT + OFFSET = dropdown-driven navigation."]],
pit:[["INDIRECT sur un classeur fermé renvoie #REF! : la cible doit être ouverte.","INDIRECT to a closed workbook returns #REF!: the target must be open."]]},
UNIQUE:{d:["Extrait les valeurs distinctes d'une plage (tableau dynamique).","Extracts the distinct values of a range (dynamic array)."],
args:[["tableau","array","Plage source.","Source range.",1],["par_colonne","by_col","VRAI = comparer les colonnes.","TRUE = compare columns."],["exactement_une_fois","exactly_once","VRAI = valeurs apparues une seule fois.","TRUE = values appearing exactly once."]],
ex:[["Villes distinctes","Distinct cities","=UNIQUE(A2:A100)","=UNIQUE(A2:A100)","Une ligne par ville.","One row per city."]],
adv:["Comptage des doublons","Duplicate counting","=NB(UNIQUE(A2:A100;;VRAI))","=COUNT(UNIQUE(A2:A100,,TRUE))","Compte les valeurs uniques apparues une fois.","Counts values that appear exactly once."],
tips:[["UNIQUE + TRIER donne la liste propre d'un coup.","UNIQUE + SORT gives a clean list in one go."]],
pit:[["Nécessite les tableaux dynamiques (Microsoft 365 / Excel 2021+).","Needs dynamic arrays (Microsoft 365 / Excel 2021+)."]]},
FILTER:{d:["Ne garde que les lignes qui satisfont une condition (tableau dynamique).","Keeps only the rows matching a condition (dynamic array)."],
args:[["tableau","array","Plage complète à filtrer.","Full range to filter.",1],["inclure","include","Condition booléenne par ligne.","Boolean per-row condition.",1],["si_vide","if_empty","Texte si aucun résultat.","Text if no results."]],
ex:[["Lignes « Actif »","\"Active\" rows","=FILTRE(A2:B100;B2:B100=\"Actif\")","=FILTER(A2:B100,B2:B100=\"Active\")","Extrait les lignes actives.","Extracts the active rows."]],
adv:["Filtre + tri + joint","Filter + sort + join","=JOINTEXTE(\", \";VRAI;TRIER(FILTRE(A2:A100;B2:B100=\"Actif\")))","=TEXTJOIN(\", \",TRUE,SORT(FILTER(A2:A100,B2:B100=\"Active\")))","La chaîne complète des tableaux dynamiques.","The full dynamic-array chain."],
tips:[["Le 3e argument évite #CALC! quand rien ne correspond.","The 3rd argument avoids #CALC! when nothing matches."]],
pit:[["FILTRE débordant (spill) écrase les cellules en dessous s'il n'y a pas de place.","A spilling FILTER overwrites cells below if there's no room."]]},
SORT:{d:["Trie un tableau selon une colonne (tableau dynamique).","Sorts a table by a column (dynamic array)."],
args:[["tableau","array","Plage à trier.","Range to sort.",1],["par_colonne","sort_index","Colonne de tri (1 = première).","Sort column (1 = first).",1],["ordre","sort_order","1 = croissant, -1 = décroissant.","1 = ascending, -1 = descending."],["par_ligne","by_col","VRAI = trier par lignes.","TRUE = sort by rows."]],
ex:[["Villes triées","Sorted cities","=TRIER(UNIQUE(A2:A100))","=SORT(UNIQUE(A2:A100))","Liste des villes dans l'ordre alphabétique.","City list in alphabetical order."]],
adv:["Top 10 des ventes","Top 10 sales","=PRENDRE(TRIER(B2:B100;A2:A100;-1);10)","=TAKE(SORT(B2:B100,A2:A100,-1),10)","Trie décroissant puis garde les 10 premiers.","Sorts descending then keeps the top 10."],
tips:[["TRIERPAR trie une plage selon une autre.","SORTBY sorts one range by another."]],
pit:[["TRIER ne modifie pas la source : c'est une vue, pas un tri destructif.","SORT doesn't alter the source: it's a view, not a destructive sort."]]},
NETWORKDAYS:{d:["Compte les jours ouvrés entre deux dates, jours fériés exclus si fournis.","Counts working days between two dates, optionally excluding holidays."],
args:[["début","start_date","Date de début.","Start date.",1],["fin","end_date","Date de fin.","End date.",1],["fériés","holidays","Plage des jours fériés à exclure.","Holiday range to exclude."]],
ex:[["Jours ouvrés du mois","Working days in the month","=NB.JOURS.OUVRES(A1;FIN.MOIS(A1;0))","=NETWORKDAYS(A1,EOMONTH(A1,0))","Du 1er à la fin du mois, week-ends exclus.","From the 1st to month-end, weekends excluded."]],
adv:["Délai contractuel réel","Real contractual deadline","=NB.JOURS.OUVRES(A2;B2;JoursFeries)","=NETWORKDAYS(A2,B2,Holidays)","Jours réellement travaillables entre signature et livraison.","Truly workable days between signing and delivery."],
tips:[["NB.JOURS.OUVRES.INTL choisit quels jours sont le week-end.","NETWORKDAYS.INTL picks which days are the weekend."]],
pit:[["Les fériés tombant un week-end ne comptent pas double.","Holidays falling on weekends aren't double-counted."]]},
EOMONTH:{d:["Renvoie la date du dernier jour du mois décalé.","Returns the last day of the offset month."],
args:[["date","start_date","Date de départ.","Start date.",1],["mois","months","Nombre de mois (+ futur, − passé).","Months to offset (+ future, − past).",1]],
ex:[["Fin du mois courant","End of this month","=FIN.MOIS(AUJOURDHUI();0)","=EOMONTH(TODAY(),0)","Dernier jour du mois en cours.","Last day of the current month."]],
adv:["Échéancier mensuel","Monthly schedule","=FIN.MOIS($A$2;LIGNE()-2)","=EOMONTH($A$2,ROW()-2)","Une ligne par mois, recopiable vers le bas.","One row per month, copyable downward."],
tips:[["MOIS.DECALER conserve le jour (avec ajustements de fin de mois).","EDATE keeps the day (with end-of-month adjustments)."]],
pit:[["FIN.MOIS(31/01;1) donne le 28/29 février : normal, pas un bug.","EOMONTH(31 Jan,1) gives 28/29 Feb: correct, not a bug."]]},
LEFT:{d:["Extrait les premiers caractères d'un texte.","Extracts the first characters of a text."],
args:[["texte","text","Texte source.","Source text.",1],["nb_caractères","num_chars","Nombre de caractères (défaut 1).","Number of characters (default 1)."]],
ex:[["3 premières lettres","First 3 letters","=GAUCHE(A2;3)","=LEFT(A2,3)","Le code à 3 lettres.","The 3-letter code."]],
adv:["Initiales proprement","Neat initials","=GAUCHE(A2;1)&\". \"&B2","=LEFT(A2,1)&\". \"&B2","Initiale du prénom + nom.","First-name initial + surname."],
tips:[["GAUCHE sans 2e argument renvoie 1 caractère.","LEFT without a 2nd argument returns 1 character."]],
pit:[["Si le texte est plus court, LEFT renvoie le texte entier (pas d'erreur).","If the text is shorter, LEFT returns all of it (no error)."]]},
MID:{d:["Extrait un segment de texte à partir d'un rang donné.","Extracts a substring starting at a given position."],
args:[["texte","text","Texte source.","Source text.",1],["premier_car","start_num","Position du 1er caractère.","Position of the 1st character.",1],["nb_caractères","num_chars","Longueur à extraire.","How many characters to extract.",1]],
ex:[["Milieu d'un code","Middle of a code","=STXT(A2;4;2)","=MID(A2,4,2)","Caractères 4 et 5.","Characters 4 and 5."]],
adv:["Extrait adaptatif cherchant un tiret","Adaptive extraction around a dash","=STXT(A2;TROUVE(\"-\",A2)+1;99)","=MID(A2,FIND(\"-\",A2)+1,99)","Lit tout ce qui suit le premier tiret.","Reads everything after the first dash."],
tips:[["TROUVE/CHERCHE donnent la position : parfaits partenaires de STXT.","FIND/SEARCH give the position: perfect MID partners."]],
pit:[["STXT compte à partir de 1, pas de 0.","MID counts from 1, not 0."]]},
PROPER:{d:["Met une majuscule au début de chaque mot.","Capitalizes the first letter of every word."],
args:[["texte","text","Texte à convertir.","Text to convert.",1]],
ex:[["Nom propre","Proper name","=NOMPROPRE(A2)","=PROPER(A2)","« jean dupont » devient « Jean Dupont ».","\"jean dupont\" becomes \"Jean Dupont\"."]],
adv:["Nettoyage en deux temps","Two-step cleanup","=NOMPROPRE(SUPPRESPACE(A2))","=PROPER(TRIM(A2))","Supprime les espaces doubles puis capitalise.","Removes double spaces then capitalizes."],
tips:[["NOMPROPRE force aussi la majuscule après un tiret.","PROPER also capitalizes after a hyphen."]],
pit:[["« McDONALD » devient « Mcdonald » : corrigez les cas particuliers à la main.","\"McDONALD\" becomes \"Mcdonald\": fix special cases by hand."]]},
DATE:{d:["Construit une date à partir d'année, mois et jour.","Builds a date from year, month and day."],
args:[["année","year","Année (0-1899 → +1900).","Year (0-1899 → +1900).",1],["mois","month","Mois (1-12, déborde proprement).","Month (1-12, overflows neatly).",1],["jour","day","Jour du mois.","Day of the month.",1]],
ex:[["Date fixe","Fixed date","=DATE(2026;12;18)","=DATE(2026,12,18)","18 décembre 2026.","18 December 2026."]],
adv:["Date d'échéance calculée","Computed due date","=DATE(ANNEE(A2);MOIS(A2)+1;1)","=DATE(YEAR(A2),MONTH(A2)+1,1)","Premier du mois suivant.","First of next month."],
tips:[["DATE(2026;13;1) = 1er janvier 2027 : Excel déborde les mois.","DATE(2026,13,1) = 1 Jan 2027: Excel overflows months."]],
pit:[["Les dates Excel sont des nombres : formatez-les en date pour les lire.","Excel dates are numbers: format them as dates to read them."]]},
LET:{d:["Nomme des sous-résultats pour éviter les répétitions et rendre la formule lisible.","Names intermediate results to avoid repetition and keep formulas readable."],
args:[["nom1; valeur1","name1; value1","Première paire nom/valeur.","First name/value pair.",1],["nom2; valeur2…","name2; value2…","Paires supplémentaires.","Further pairs."],["calcul","calculation","Formule finale utilisant les noms.","Final formula using the names.",1]],
ex:[["Total nommé","Named total","=LET(t;SOMME(A2:A10);t*1,2)","=LET(t,SUM(A2:A10),t*1.2)","t = total, puis t × 1,2.","t = total, then t × 1.2."]],
adv:["RECHERCHEX lisible","Readable XLOOKUP","=LET(code;E2;RECHERCHEX(code;A2:A10;B2:B10))","=LET(code,E2,XLOOKUP(code,A2:A10,B2:B10))","Le nom « code » documente l'intention.","The name \"code\" documents intent."],
tips:[["LET accélère sans STXT partout : chaque nom est calculé une fois.","LET speeds things up: each name is computed once."]],
pit:[["Les noms ne doivent pas ressembler à des références (A1, R1C1…).","Names must not look like references (A1, R1C1…)."]]},
LAMBDA:{d:["Crée votre propre fonction réutilisable dans une cellule.","Creates your own reusable function inside a cell."],
args:[["param1…","param1…","Paramètres de votre fonction.","Your function's parameters.",1],["calcul","calculation","Formule utilisant les paramètres.","Formula using the parameters.",1]],
ex:[["TVA sur mesure","Custom VAT","=LAMBDA(x;x*1,2)(100)","=LAMBDA(x,x*1.2)(100)","Applique ×1,2 à 100.","Applies ×1.2 to 100."]],
adv:["Figure dans le gestionnaire de noms","Stored in Name Manager","=LAMBDA(montant;taux;montant*(1+taux))","=LAMBDA(amount,rate,amount*(1+rate))","Définie une fois dans le Gestionnaire de noms, utilisable partout.","Defined once in Name Manager, usable everywhere."],
tips:[["Nommez-la TVA puis =TVA(A2;0,2) : votre fonction devient native.","Name it VAT then =VAT(A2,0.2): your function becomes native."]],
pit:[["LAMBDA exige Microsoft 365 / Excel 2024+.","LAMBDA needs Microsoft 365 / Excel 2024+."]]},
SEQUENCE:{d:["Génère une suite de nombres (tableau dynamique).","Generates a sequence of numbers (dynamic array)."],
args:[["lignes","rows","Nombre de lignes.","Number of rows.",1],["colonnes","cols","Nombre de colonnes (défaut 1).","Number of columns (default 1)."],["début","start","Premier nombre (défaut 1).","First number (default 1)."],["pas","step","Pas d'incrément (défaut 1).","Step increment (default 1)."]],
ex:[["Suite 1 à 5","Sequence 1 to 5","=SEQUENCE(5)","=SEQUENCE(5)","1, 2, 3, 4, 5.","1, 2, 3, 4, 5."]],
adv:["Calendrier automatique","Automatic calendar","=SEQUENCE(7;1;AUJOURDHUI();1)","=SEQUENCE(7,1,TODAY(),1)","7 dates à partir d'aujourd'hui.","7 dates starting today."],
tips:[["SEQUENCE + CHOISIRCOLS construit des grilles entières.","SEQUENCE + CHOOSECOLS builds whole grids."]],
pit:[["SEQUENCE déborde : gardez de la place dessous.","SEQUENCE spills: leave room below."]]},
TEXTSPLIT:{d:["Découpe un texte en colonnes/lignes selon un délimiteur (dynamique).","Splits text into columns/rows by a delimiter (dynamic)."],
args:[["texte","text","Texte à découper.","Text to split.",1],["délimiteur_colonnes","col_delimiter","Séparateur de colonnes (ex. \";\").","Column separator (e.g. \";\").",1],["délimiteur_lignes","row_delimiter","Séparateur de lignes.","Row separator."]],
ex:[["Mots en colonnes","Words into columns","=FRACTIONNER.TEXTE(A1;\";\")","=TEXTSPLIT(A1,\";\")","« a;b;c » devient trois colonnes.","\"a;b;c\" becomes three columns."]],
adv:["Découpage sur plusieurs délimiteurs","Split on several delimiters","=FRACTIONNER.TEXTE(A1;{\";\";\" \"})","=TEXTSPLIT(A1,{\";\"\" \"})","Point-virgule OU espace sépare.","Semicolon OR space separates."],
tips:[["Combiné à FILTRE : découpez puis nettoyez en une formule.","Combined with FILTER: split then clean in one formula."]],
pit:[["Nécessite Microsoft 365 récent.","Needs a recent Microsoft 365."]]},
PMT:{d:["Calcule la mensualité constante d'un emprunt.","Computes the constant monthly payment of a loan."],
args:[["taux","rate","Taux périodique (annuel/12 pour du mensuel).","Periodic rate (annual/12 for monthly).",1],["npm","nper","Nombre total de périodes.","Total number of periods.",1],["va","pv","Valeur actuelle (le prêt, en négatif).","Present value (the loan, negative).",1],["vc","fv","Valeur future cible (défaut 0).","Target future value (default 0)."]],
ex:[["Mensualité d'un prêt","Loan monthly payment","=VPM(0,05/12;60;-10000)","=PMT(0.05/12,60,-10000)","Prêt de 10 000 € sur 5 ans à 5 %.","€10,000 over 5 years at 5%."]],
adv:["Capacité d'emprunt inverse","Reverse borrowing capacity","=VA(0,04/12;240;-VPM(0,04/12;240;100000))","=PV(0.04/12,240,-PMT(0.04/12,240,100000))","Retrouve le capital pour une mensualité cible.","Finds the principal for a target payment."],
tips:[["VPM renvoie un négatif : les remboursements sont des sorties.","PMT returns a negative: repayments are outflows."]],
pit:[["Oublier de diviser le taux annuel par 12 fausse tout.","Forgetting to divide the annual rate by 12 wrecks everything."]]},
NPV:{d:["Calcule la valeur actuelle nette d'une série de flux.","Computes the net present value of a cash-flow series."],
args:[["taux","rate","Taux d'actualisation.","Discount rate.",1],["valeur1…","value1…","Flux annuels (années 1, 2, 3…).","Yearly flows (years 1, 2, 3…).",1]],
ex:[["VAN d'un projet","Project NPV","=VAN(0,08;1000;1200;1300)","=NPV(0.08,1000,1200,1300)","Flux actualisés à 8 %.","Flows discounted at 8%."]],
adv:["VAN avec investissement initial","NPV with initial investment","=VAN(0,08;B2:B6)-5000","=NPV(0.08,B2:B6)-5000","L'investissement n'est pas actualisé : il part en année 0.","The investment isn't discounted: it's year 0."],
tips:[["VAN suppose des flux annuels réguliers ; sinon VAN.PAIEMENTS (datés).","NPV assumes regular yearly flows; otherwise XNPV (dated)."]],
pit:[["VAN actualise le 1er flux d'une période : mettez l'investissement hors VAN.","NPV discounts the first flow by a period: keep the investment outside NPV."]]},
MEDIAN:{d:["Renvoie la valeur centrale d'une série (robuste aux extrêmes).","Returns the middle value of a series (outlier-proof)."],
args:[["nombre1","number1","Première valeur ou plage.","First value or range.",1],["nombre2…","number2…","Autres valeurs.","More values."]],
ex:[["Revenu médian","Median income","=MEDIANE(B2:B100)","=MEDIAN(B2:B100)","50 % gagnent moins, 50 % plus.","50% earn less, 50% more."]],
adv:["Médiane des clients actifs","Median of active customers","=MEDIANE(FILTRE(B2:B100;A2:A100=\"Actif\"))","=MEDIAN(FILTER(B2:B100,A2:A100=\"Active\"))","Filtre puis médiane en une formule.","Filter then median in one formula."],
tips:[["Préférez la médiane à la moyenne dès qu'il y a des extrêmes.","Prefer the median over the mean whenever outliers exist."]],
pit:[["MEDIANE d'un nombre pair moyen les deux valeurs centrales.","MEDIAN of an even count averages the two middle values."]]},
CORREL:{d:["Mesure la corrélation linéaire entre deux séries (−1 à 1).","Measures the linear correlation between two series (−1 to 1)."],
args:[["plage1","array1","Première série.","First series.",1],["plage2","array2","Seconde série (même taille).","Second series (same size).",1]],
ex:[["Pub vs ventes","Ads vs sales","=COEFFICIENT(A2:A12;B2:B12)","=CORREL(A2:A12,B2:B12)","0,85 : forte relation positive.","0.85: strong positive relationship."]],
adv:["Matrice de corrélations","Correlation matrix","=COEFFICIENT($A$2:$A$12;B$2:B$12)","=CORREL($A$2:$A$12,B$2:B$12)","Références mixtes : toute la matrice en un glissement.","Mixed references: the whole matrix in one fill."],
tips:[["Corrélation ≠ causalité : vérifiez toujours le contexte.","Correlation ≠ causation: always check the context."]],
pit:[["Une corrélation sur 3 points ne signifie presque rien.","A correlation on 3 points means almost nothing."]]},
"STDEV.S":{d:["Écart-type d'un échantillon (la version la plus courante).","Standard deviation of a sample (the most common flavour)."],
args:[["nombre1","number1","Première valeur ou plage.","First value or range.",1],["nombre2…","number2…","Autres valeurs.","More values."]],
ex:[["Dispersion des notes","Grade spread","=ECARTYPE.S(B2:B8)","=STDEV.S(B2:B8)","Écart moyen autour de la moyenne.","Average deviation around the mean."]],
adv:["Coefficient de variation","Coefficient of variation","=ECARTYPE.S(B2:B8)/MOYENNE(B2:B8)","=STDEV.S(B2:B8)/AVERAGE(B2:B8)","Dispersion relative, comparable entre séries.","Relative spread, comparable across series."],
tips:[["ECARTYPE.S pour un échantillon ; ECARTYPE.P si population complète.","STDEV.S for a sample; STDEV.P for a full population."]],
pit:[["Choisir .S ou .P change peu dès 30 points, mais tranchez en connaissance de cause.","Choosing .S vs .P matters little past 30 points, but choose knowingly."]]}
};

/* Liste brute : Catégorie|FR|EN|Niveau|Desc FR|Desc EN  (Niveau 1=Débutant 2=Intermédiaire 3=Avancé) */
const BULK_RAW = `
maths|ABS|ABS|1|Valeur absolue d'un nombre.|Absolute value of a number.
maths|ACOS|ACOS|3|Arc cosinus d'un nombre (radians).|Arc cosine of a number (radians).
maths|ACOSH|ACOSH|3|Cosinus hyperbolique inverse.|Inverse hyperbolic cosine.
maths|ARABIC|ARABIC|3|Convertit un nombre romain en chiffre arabe.|Converts a Roman numeral to Arabic.
maths|ASIN|ASIN|3|Arc sinus d'un nombre (radians).|Arc sine of a number (radians).
maths|ASINH|ASINH|3|Sinus hyperbolique inverse.|Inverse hyperbolic sine.
maths|ATAN|ATAN|3|Arc tangente d'un nombre.|Arc tangent of a number.
maths|ATAN2|ATAN2|2|Arc tangente des coordonnées x et y.|Arc tangent from x and y coordinates.
maths|ATANH|ATANH|3|Tangente hyperbolique inverse.|Inverse hyperbolic tangent.
maths|BASE|BASE|2|Convertit un nombre dans une autre base.|Converts a number to another base.
maths|PLAFOND.MATH|CEILING.MATH|2|Arrondit au multiple supérieur le plus proche.|Rounds up to the nearest multiple.
maths|PLAFOND|CEILING|2|Arrondit au plafond (variante héritée).|Rounds up (legacy variant).
maths|COMBIN|COMBIN|2|Combinaisons : façons de choisir k éléments.|Combinations: ways to pick k items.
maths|COMBINA|COMBINA|2|Combinaisons avec répétition.|Combinations with repetition.
maths|COS|COS|2|Cosinus d'un angle (radians).|Cosine of an angle (radians).
maths|COSH|COSH|3|Cosinus hyperbolique.|Hyperbolic cosine.
maths|DEGRES|DEGREES|2|Convertit des radians en degrés.|Converts radians to degrees.
maths|PAIR|EVEN|1|Arrondit au nombre pair le plus proche.|Rounds to the nearest even number.
maths|EXP|EXP|2|Exponentielle de e^x.|Exponential e^x.
maths|FACT|FACT|2|Factorielle d'un nombre.|Factorial of a number.
maths|FACT.DOUBLE|FACTDOUBLE|3|Double factorielle.|Double factorial.
maths|PLANCHER.MATH|FLOOR.MATH|2|Arrondit au multiple inférieur le plus proche.|Rounds down to the nearest multiple.
maths|PLANCHER|FLOOR|2|Arrondit au plancher (variante héritée).|Rounds down (legacy variant).
maths|PGCD|GCD|2|Plus grand commun diviseur.|Greatest common divisor.
maths|ENT|INT|1|Partie entière d'un nombre.|Integer part of a number.
maths|PPCM|LCM|2|Plus petit commun multiple.|Least common multiple.
maths|LN|LN|2|Logarithme népérien.|Natural logarithm.
maths|LOG|LOG|2|Logarithme en base donnée.|Logarithm in a given base.
maths|LOG10|LOG10|2|Logarithme décimal.|Base-10 logarithm.
maths|DETERM|MDETERM|3|Déterminant d'une matrice.|Determinant of a matrix.
maths|INVERSEMAT|MINVERSE|3|Matrice inverse.|Inverse matrix.
maths|PRODUITMAT|MMULT|3|Produit de deux matrices.|Product of two matrices.
maths|MOD|MOD|1|Reste de la division euclidienne.|Remainder of Euclidean division.
maths|ARRONDI.AU.MULTIPLE|MROUND|2|Arrondit au multiple précisé.|Rounds to a specified multiple.
maths|MULTINOMIALE|MULTINOMIAL|3|Factorielle multinomiale.|Multinomial factorial.
maths|MUNIT|MUNIT|3|Matrice identité de taille n.|Identity matrix of size n.
maths|IMPAIR|ODD|1|Arrondit au nombre impair le plus proche.|Rounds to the nearest odd number.
maths|PI|PI|1|Constante pi (3,14159…).|The constant pi (3.14159…).
maths|PUISSANCE|POWER|1|Élève un nombre à une puissance.|Raises a number to a power.
maths|PRODUIT|PRODUCT|1|Multiplie toutes les valeurs d'une plage.|Multiplies all values in a range.
maths|QUOTIENT|QUOTIENT|2|Partie entière d'une division.|Integer part of a division.
maths|RADIANS|RADIANS|2|Convertit des degrés en radians.|Converts degrees to radians.
maths|ALEA|RAND|1|Nombre aléatoire entre 0 et 1.|Random number between 0 and 1.
maths|TABLEAU.ALEA|RANDARRAY|2|Tableau de nombres aléatoires.|Array of random numbers.
maths|ALEA.ENTRE.BORNES|RANDBETWEEN|1|Entier aléatoire entre deux bornes.|Random integer between bounds.
maths|ROMAIN|ROMAN|3|Convertit un chiffre arabe en romain.|Converts Arabic to Roman numerals.
maths|ARRONDI|ROUND|1|Arrondit au nombre de décimales voulu.|Rounds to the wanted decimals.
maths|ARRONDI.INF|ROUNDDOWN|1|Tronque vers zéro au nombre de décimales.|Truncates toward zero at the decimals.
maths|ARRONDI.SUP|ROUNDUP|1|Arrondit en s'éloignant de zéro.|Rounds away from zero.
maths|SEC|SEC|3|Sécante d'un angle.|Secant of an angle.
maths|SECH|SECH|3|Sécante hyperbolique.|Hyperbolic secant.
maths|SERIE.SOMME|SERIESSUM|3|Sommes de séries puissance.|Power series sums.
maths|SEQUENCE|SEQUENCE|2|Suite de nombres générée.|Generated number sequence.
maths|SIGNE|SIGN|2|Signe : 1, 0 ou −1.|Sign: 1, 0 or −1.
maths|SIN|SIN|2|Sinus d'un angle (radians).|Sine of an angle (radians).
maths|SINH|SINH|3|Sinus hyperbolique.|Hyperbolic sine.
maths|RACINE|SQRT|1|Racine carrée.|Square root.
maths|RACINE.PI|SQRTPI|3|Racine carrée de pi × nombre.|Square root of pi × number.
maths|SOUS.TOTAL|SUBTOTAL|2|Total partiel en ignorant les sous-totaux imbriqués.|Subtotal ignoring nested subtotals.
maths|SOMME|SUM|1|Additionne une plage.|Adds up a range.
maths|SOMME.SI|SUMIF|1|Sommer avec un critère.|Sum with one criterion.
maths|SOMME.SI.ENS|SUMIFS|2|Sommer avec plusieurs critères.|Sum with several criteria.
maths|SOMMEPROD|SUMPRODUCT|2|Sommes de produits terme à terme.|Sums of term-by-term products.
maths|SOMME.CARRES|SUMSQ|2|Somme des carrés.|Sum of squares.
maths|SOMMEX2MY2|SUMX2MY2|3|Somme de (x²−y²).|Sum of (x²−y²).
maths|SOMMEX2PY2|SUMX2PY2|3|Somme de (x²+y²).|Sum of (x²+y²).
maths|SOMMEXMY2|SUMXMY2|3|Somme de (x−y)².|Sum of (x−y)².
maths|TAN|TAN|2|Tangente d'un angle.|Tangent of an angle.
maths|TANH|TANH|3|Tangente hyperbolique.|Hyperbolic tangent.
maths|TRONQUE|TRUNC|2|Tronque les décimales.|Truncates decimals.
logique|ET|AND|1|Vrai si toutes les conditions sont vraies.|True if all conditions are true.
logique|FAUX|FALSE|1|Renvoie la valeur logique FAUX.|Returns the logical value FALSE.
logique|SI|IF|1|Choix selon une condition.|Choice based on a condition.
logique|SI.ERREUR|IFERROR|2|Remplace une erreur par une valeur propre.|Replaces an error with a fallback.
logique|SI.NA|IFNA|2|Remplace seulement #N/A.|Replaces only #N/A.
logique|SI.CONDITIONS|IFS|2|Plusieurs conditions en cascade, lisibles.|Several cascading conditions, readable.
logique|LAMBDA|LAMBDA|3|Crée une fonction personnalisée.|Creates a custom function.
logique|LET|LET|3|Nomme des résultats intermédiaires.|Names intermediate results.
logique|MAP|MAP|3|Applique LAMBDA à chaque élément.|Applies LAMBDA to each element.
logique|SCAN|SCAN|3|Accumule une valeur avec LAMBDA.|Accumulates a value with LAMBDA.
logique|REDUCE|REDUCE|3|Réduit un tableau en une valeur.|Reduces an array to one value.
logique|BYCOL|BYCOL|3|Applique LAMBDA par colonne.|Applies LAMBDA per column.
logique|BYROW|BYROW|3|Applique LAMBDA par ligne.|Applies LAMBDA per row.
logique|MAKEARRAY|MAKEARRAY|3|Construit un tableau par LAMBDA.|Builds an array via LAMBDA.
logique|NON|NOT|1|Inverse une condition logique.|Inverts a logical condition.
logique|OU|OR|1|Vrai si au moins une condition est vraie.|True if any condition is true.
logique|SWITCH|SWITCH|2|Choisit selon la valeur d'une expression.|Picks based on an expression's value.
logique|VRAI|TRUE|1|Renvoie la valeur logique VRAI.|Returns the logical value TRUE.
logique|XOR|XOR|3|Ou exclusif : vrai si un seul est vrai.|Exclusive or: true if exactly one is true.
logique|ISOMITTED|ISOMITTED|3|Teste si un argument LAMBDA est omis.|Tests whether a LAMBDA argument is omitted.
recherche|ADRESSE|ADDRESS|2|Texte d'une adresse de cellule.|Text of a cell address.
recherche|ZONES|AREAS|3|Nombre de zones d'une référence.|Number of areas in a reference.
recherche|CHOISIR|CHOOSE|2|Choisit la n-ième valeur d'une liste.|Picks the nth value of a list.
recherche|CHOISIRCOLS|CHOOSECOLS|3|Extrait des colonnes d'un tableau.|Extracts columns from an array.
recherche|CHOISIRLIGNES|CHOOSEROWS|3|Extrait des lignes d'un tableau.|Extracts rows from an array.
recherche|COLONNE|COLUMN|1|Numéro de colonne d'une référence.|Column number of a reference.
recherche|COLONNES|COLUMNS|2|Nombre de colonnes d'une plage.|Number of columns in a range.
recherche|EXTRAIRE|DROP|3|Supprime lignes/colonnes en bordure.|Drops rows/columns from the edges.
recherche|ETENDRE|EXPAND|3|Étend un tableau avec une valeur.|Expands an array with a filler value.
recherche|FILTRE|FILTER|3|Filtre un tableau par condition.|Filters an array by condition.
recherche|FORMULETEXTE|FORMULATEXT|3|Affiche la formule d'une cellule.|Shows a cell's formula as text.
recherche|LIREDONNEESTABCROISDYNAMIQUE|GETPIVOTDATA|3|Lit une valeur de tableau croisé.|Reads a pivot-table value.
recherche|RECHERCHEH|HLOOKUP|1|Recherche horizontale (héritée).|Horizontal lookup (legacy).
recherche|PILEH|HSTACK|3|Empile des tableaux côte à côte.|Stacks arrays side by side.
recherche|LIEN.HYPERTEXTE|HYPERLINK|2|Crée un lien hypertexte cliquable.|Creates a clickable hyperlink.
recherche|INDEX|INDEX|2|Valeur à la croisée ligne/colonne.|Value at a row/column crossing.
recherche|INDIRECT|INDIRECT|3|Référence construite depuis un texte.|Reference built from text.
recherche|RECHERCHE|LOOKUP|2|Recherche vectorielle ou matricielle.|Vector or matrix lookup.
recherche|EQUIV|MATCH|2|Position d'une valeur dans une plage.|Position of a value in a range.
recherche|DECALER|OFFSET|3|Plage décalée depuis une origine.|Range offset from an origin.
recherche|LIGNE|ROW|1|Numéro de ligne d'une référence.|Row number of a reference.
recherche|LIGNES|ROWS|2|Nombre de lignes d'une plage.|Number of rows in a range.
recherche|TRIER|SORT|3|Trie un tableau dynamique.|Sorts a dynamic array.
recherche|TRIERPAR|SORTBY|3|Trie selon une autre plage.|Sorts by another range.
recherche|PRENDRE|TAKE|3|Garde les premières lignes/colonnes.|Keeps the first rows/columns.
recherche|TOCOL|TOCOL|3|Convertit un tableau en une colonne.|Flattens an array into one column.
recherche|TOROW|TOROW|3|Convertit un tableau en une ligne.|Flattens an array into one row.
recherche|TRANSPOSER|TRANSPOSE|2|Transforme lignes en colonnes.|Turns rows into columns.
recherche|UNIQUE|UNIQUE|2|Valeurs distinctes d'une plage.|Distinct values of a range.
recherche|RECHERCHEV|VLOOKUP|1|Recherche verticale classique.|Classic vertical lookup.
recherche|PILEV|VSTACK|3|Empile des tableaux verticalement.|Stacks arrays vertically.
recherche|RECHERCHEX|XLOOKUP|2|Recherche moderne toutes directions.|Modern lookup, any direction.
recherche|EQUIVX|XMATCH|2|Position exacte ou approchée moderne.|Modern exact/approximate position.
texte|ASC|ASC|3|Convertit les caractères pleine chasse.|Converts full-width characters.
texte|BAHTTEXT|BAHTTEXT|3|Texte en bahts thaïlandais.|Text in Thai baht.
texte|CAR|CHAR|2|Caractère depuis son code numérique.|Character from its numeric code.
texte|EPURAGE|CLEAN|3|Supprime les caractères non imprimables.|Removes non-printable characters.
texte|CODE|CODE|2|Code numérique du premier caractère.|Numeric code of the first character.
texte|CONCAT|CONCAT|1|Assemble des plages de textes.|Joins text ranges.
texte|CONCATENER|CONCATENATE|1|Assemble des textes (héritée).|Joins texts (legacy).
texte|DBCS|DBCS|3|Convertit en caractères demie-chasse.|Converts to half-width characters.
texte|MONETAIRE|DOLLAR|2|Formate un nombre en devise texte.|Formats a number as currency text.
texte|EXACT|EXACT|2|Compare deux textes exactement.|Compares two texts exactly.
texte|TROUVE|FIND|2|Sensible à la casse : position d'un texte.|Case-sensitive text position.
texte|FIXE|FIXED|3|Nombre formaté avec décimales fixes.|Number formatted with fixed decimals.
texte|GAUCHE|LEFT|1|Extrait les premiers caractères.|Extracts the first characters.
texte|NBCAR|LEN|1|Longueur d'un texte.|Length of a text.
texte|MINUSCULE|LOWER|1|Tout en minuscules.|All lowercase.
texte|STXT|MID|1|Segment de texte au milieu.|Middle text segment.
texte|VALEUR.NOMBRE|NUMBERVALUE|3|Convertit un texte en nombre.|Converts text to a number.
texte|PHONETIQUE|PHONETIC|3|Texte phonétique (furigana).|Phonetic text (furigana).
texte|NOMPROPRE|PROPER|1|Majuscule à chaque mot.|Capitalizes each word.
texte|REMPLACER|REPLACE|2|Remplace une partie de texte.|Replaces part of a text.
texte|REPT|REPT|3|Répète un texte n fois.|Repeats a text n times.
texte|DROITE|RIGHT|1|Extrait les derniers caractères.|Extracts the last characters.
texte|CHERCHE|SEARCH|2|Position d'un texte (jokers).|Position of text (wildcards).
texte|SUBSTITUE|SUBSTITUTE|2|Remplace un texte par un autre.|Replaces text with other text.
texte|T|T|3|Texte si la cellule en contient un.|Text if the cell holds text.
texte|TEXTE|TEXT|2|Formate un nombre en texte affichable.|Formats a number as display text.
texte|TEXTEAPRES|TEXTAFTER|3|Tout ce qui suit un délimiteur.|Everything after a delimiter.
texte|TEXTEAVANT|TEXTBEFORE|3|Tout ce qui précède un délimiteur.|Everything before a delimiter.
texte|JOINTEXTE|TEXTJOIN|2|Joint avec séparateur, vides ignorés.|Joins with separator, skipping empties.
texte|FRACTIONNER.TEXTE|TEXTSPLIT|3|Découpe un texte en tableau.|Splits text into an array.
texte|SUPPRESPACE|TRIM|1|Nettoie les espaces superflus.|Cleans up extra spaces.
texte|MAJUSCULE|UPPER|1|Tout en majuscules.|All uppercase.
texte|VALEUR|VALUE|2|Convertit un texte en nombre.|Converts text to a number.
texte|VALEURTOTEXTE|VALUETOTEXT|3|Convertit une valeur en texte.|Converts a value to text.
texte|TABLEAUTOTEXTE|ARRAYTOTEXT|3|Convertit un tableau en texte.|Converts an array to text.
dates|DATE|DATE|1|Construit une date.|Builds a date.
dates|DATEVAL|DATEVALUE|2|Convertit un texte en date.|Converts text to a date.
dates|DATEDIF|DATEDIF|2|Écart complet entre deux dates.|Complete gap between two dates.
dates|JOUR|DAY|1|Jour du mois d'une date.|Day of month of a date.
dates|JOURS|DAYS|2|Jours entre deux dates.|Days between two dates.
dates|JOURS360|DAYS360|3|Jours selon l'année commerciale 360.|Days on a 360-day commercial year.
dates|MOIS.DECALER|EDATE|2|Décale une date de mois entiers.|Shifts a date by whole months.
dates|FIN.MOIS|EOMONTH|2|Dernier jour du mois décalé.|Last day of the offset month.
dates|HEURE|HOUR|1|Heure d'une date-heure.|Hour of a datetime.
dates|NO.SEMAINE.ISO|ISOWEEKNUM|3|Numéro de semaine ISO.|ISO week number.
dates|MINUTE|MINUTE|1|Minutes d'une date-heure.|Minutes of a datetime.
dates|MOIS|MONTH|1|Mois d'une date.|Month of a date.
dates|NB.JOURS.OUVRES|NETWORKDAYS|2|Jours ouvrés entre deux dates.|Working days between dates.
dates|NB.JOURS.OUVRES.INTL|NETWORKDAYS.INTL|3|Jours ouvrés, week-end personnalisable.|Working days, custom weekend.
dates|MAINTENANT|NOW|1|Date et heure courantes.|Current date and time.
dates|SECONDE|SECOND|1|Secondes d'une date-heure.|Seconds of a datetime.
dates|TEMPS|TIME|2|Construit une heure.|Builds a time.
dates|TEMPSVAL|TIMEVALUE|2|Convertit un texte en heure.|Converts text to a time.
dates|AUJOURD'HUI|TODAY|1|Date du jour.|Today's date.
dates|JOURSEM|WEEKDAY|1|Jour de la semaine (1-7).|Weekday (1-7).
dates|NO.SEMAINE|WEEKNUM|2|Numéro de semaine.|Week number.
dates|JOUR.OUVRE|WORKDAY|2|Décale de jours ouvrés.|Shifts by working days.
dates|JOUR.OUVRE.INTL|WORKDAY.INTL|3|Décale, week-end personnalisable.|Shifts, custom weekend.
dates|ANNEE|YEAR|1|Année d'une date.|Year of a date.
dates|FRACTION.ANNEE|YEARFRAC|3|Fraction d'année entre deux dates.|Year fraction between two dates.
stats|ECART.MOYEN|AVEDEV|3|Écart moyen absolu.|Average absolute deviation.
stats|MOYENNE|AVERAGE|1|Moyenne arithmétique.|Arithmetic mean.
stats|MOYENNEA|AVERAGEA|2|Moyenne incluant texte et logique.|Mean including text and logicals.
stats|MOYENNE.SI|AVERAGEIF|2|Moyenne avec un critère.|Mean with one criterion.
stats|MOYENNE.SI.ENS|AVERAGEIFS|2|Moyenne avec plusieurs critères.|Mean with several criteria.
stats|LOI.BETA.DIST|BETA.DIST|3|Loi bêta (fonction de répartition).|Beta distribution (CDF).
stats|LOI.BETA.INV|BETA.INV|3|Inverse de la loi bêta.|Inverse beta distribution.
stats|LOI.BINOMIALE|BINOM.DIST|3|Loi binomiale.|Binomial distribution.
stats|LOI.BINOMIALE.PLAGE|BINOM.DIST.RANGE|3|Probabilité binomiale sur une plage.|Binomial probability over a range.
stats|LOI.BINOMIALE.INV|BINOM.INV|3|Inverse binomiale (essais requis).|Inverse binomial (trials needed).
stats|LOI.KHIDEUX.DIST|CHIDIST|3|Queue droite du khi-deux (héritée).|Chi-squared right tail (legacy).
stats|LOI.KHIDEUX.INV|CHIINV|3|Inverse khi-deux queue droite (héritée).|Inverse chi-squared right tail (legacy).
stats|LOI.KHIDEUX.DIST|CHISQ.DIST|3|Khi-deux cumulée.|Chi-squared CDF.
stats|LOI.KHIDEUX.DIST.RT|CHISQ.DIST.RT|3|Khi-deux queue droite.|Chi-squared right tail.
stats|LOI.KHIDEUX.INV|CHISQ.INV|3|Inverse khi-deux.|Inverse chi-squared.
stats|LOI.KHIDEUX.INV.RT|CHISQ.INV.RT|3|Inverse khi-deux queue droite.|Inverse right-tail chi-squared.
stats|TEST.KHIDEUX|CHISQ.TEST|3|Test d'indépendance du khi-deux.|Chi-squared independence test.
stats|TEST.KHIDEUX|CHITEST|3|Test khi-deux (variante héritée).|Chi-squared test (legacy variant).
stats|INTERVALLE.CONFIANCE|CONFIDENCE.NORM|3|Intervalle de confiance normal.|Normal confidence interval.
stats|INTERVALLE.CONFIANCE.T|CONFIDENCE.T|3|Intervalle de confiance de Student.|Student confidence interval.
stats|INTERVALLE.CONFIANCE|CONFIDENCE|3|Intervalle de confiance (héritée).|Confidence interval (legacy).
stats|COEFFICIENT|CORREL|3|Corrélation de Pearson entre séries.|Pearson correlation between series.
stats|NB|COUNT|1|Compte les nombres.|Counts numbers.
stats|NBVAL|COUNTA|1|Compte les cellules non vides.|Counts non-empty cells.
stats|NB.VIDE|COUNTBLANK|2|Compte les cellules vides.|Counts empty cells.
stats|NB.SI|COUNTIF|1|Compte avec un critère.|Count with one criterion.
stats|NB.SI.ENS|COUNTIFS|2|Compte avec plusieurs critères.|Count with several criteria.
stats|COVARIANCE.P|COVAR.P|3|Covariance de population.|Population covariance.
stats|COVARIANCE.S|COVAR.S|3|Covariance d'échantillon.|Sample covariance.
stats|COVARIANCE|COVAR|3|Covariance héritée.|Covariance (legacy).
stats|CRITERE.BINOMIAL|CRITBINOM|3|Plus petit nombre d'essais (critère).|Smallest trials count (criterion).
stats|ECARTS.Q|DEVSQ|3|Somme des carrés des écarts.|Sum of squared deviations.
stats|LOI.EXPONENTIELLE|EXPON.DIST|3|Loi exponentielle.|Exponential distribution.
stats|LOI.EXPONENTIELLE|EXPONDIST|3|Loi exponentielle (héritée).|Exponential distribution (legacy).
stats|LOI.F.DIST|F.DIST|3|Loi de Fisher cumulative.|F distribution CDF.
stats|LOI.F.DIST.RT|F.DIST.RT|3|Loi de Fisher queue droite.|F distribution right tail.
stats|LOI.F.INV|F.INV|3|Inverse de la loi de Fisher.|Inverse F distribution.
stats|LOI.F.INV.RT|F.INV.RT|3|Inverse Fisher queue droite.|Inverse right-tail F.
stats|TEST.F|F.TEST|3|Test F de comparaison de variances.|F-test for variances.
stats|LOI.F|FDIST|3|Loi de Fisher queue droite (héritée).|F right tail (legacy).
stats|LOI.F.INV|FINV|3|Inverse Fisher (héritée).|Inverse F (legacy).
stats|LOI.F|FTEST|3|Test F (variante héritée).|F-test (legacy variant).
stats|FISHER|FISHER|3|Transformation z de Fisher.|Fisher z-transformation.
stats|FISHERINV|FISHERINV|3|Inverse de la transformation de Fisher.|Inverse Fisher transformation.
stats|PREVISION|FORECAST|2|Valeur future linéaire (héritée).|Linear future value (legacy).
stats|PREVISION.ETS|FORECAST.ETS|3|Prévision exponentielle saisonnière.|Seasonal exponential forecast.
stats|PREVISION.ETS.CONFINT|FORECAST.ETS.CONFINT|3|Intervalle de confiance ETS.|ETS confidence interval.
stats|PREVISION.ETS.SAISON|FORECAST.ETS.SEASONALITY|3|Longueur de saison détectée.|Detected seasonality length.
stats|PREVISION.ETS.STAT|FORECAST.ETS.STAT|3|Statistiques de la prévision ETS.|ETS forecast statistics.
stats|PREVISION.LINEAIRE|FORECAST.LINEAR|2|Prévision linéaire.|Linear forecast.
stats|FREQUENCE|FREQUENCY|3|Distribution de fréquences.|Frequency distribution.
stats|GAMMA|GAMMA|3|Fonction gamma.|Gamma function.
stats|LOI.GAMMA.DIST|GAMMA.DIST|3|Loi gamma.|Gamma distribution.
stats|LOI.GAMMA|GAMMADIST|3|Loi gamma (héritée).|Gamma distribution (legacy).
stats|LOI.GAMMA.INV|GAMMA.INV|3|Inverse de la loi gamma.|Inverse gamma distribution.
stats|LOI.GAMMA.INV|GAMMAINV|3|Inverse gamma (héritée).|Inverse gamma (legacy).
stats|GAMMALN|GAMMALN|3|Logarithme de la fonction gamma.|Log gamma function.
stats|GAMMALN.PRECIS|GAMMALN.PRECISE|3|Log gamma précis.|Precise log gamma.
stats|GAUSS|GAUSS|3|Intégrale de la gaussienne.|Gaussian integral.
stats|MOYENNE.GEOMETRIQUE|GEOMEAN|3|Moyenne géométrique.|Geometric mean.
stats|CROISSANCE|GROWTH|3|Croissance exponentielle prévue.|Predicted exponential growth.
stats|MOYENNE.HARMONIQUE|HARMEAN|3|Moyenne harmonique.|Harmonic mean.
stats|LOI.HYPERGEOMETRIQUE|HYPGEOM.DIST|3|Loi hypergéométrique.|Hypergeometric distribution.
stats|LOI.HYPERGEOMETRIQUE|HYPGEOMDIST|3|Loi hypergéométrique (héritée).|Hypergeometric distribution (legacy).
stats|ORDONNEE.ORIGINE|INTERCEPT|3|Ordonnée à l'origine d'une droite.|Regression intercept.
stats|KURTOSIS|KURT|3|Aplatissement d'une distribution.|Kurtosis of a distribution.
stats|GRANDE.VALEUR|LARGE|2|k-ième plus grande valeur.|k-th largest value.
stats|DROITEREG|LINEST|3|Régression linéaire (matrice).|Linear regression (array).
stats|REGEXPP|LOGEST|3|Régression exponentielle.|Exponential regression.
stats|LOI.LOGINV|LOGINV|3|Inverse log-normale (héritée).|Inverse lognormal (legacy).
stats|LOI.LOGNORMALE.DIST|LOGNORM.DIST|3|Loi log-normale.|Lognormal distribution.
stats|LOI.LOGNORMALE|LOGNORMDIST|3|Loi log-normale (héritée).|Lognormal distribution (legacy).
stats|LOI.LOGNORMALE.INV|LOGNORM.INV|3|Inverse log-normale.|Inverse lognormal.
stats|MAX|MAX|1|Plus grande valeur.|Largest value.
stats|MAXA|MAXA|2|Max incluant texte/logique.|Max including text/logicals.
stats|MAX.SI.ENS|MAXIFS|2|Max avec critères.|Max with criteria.
stats|MEDIANE|MEDIAN|2|Valeur centrale d'une série.|Middle value of a series.
stats|MIN|MIN|1|Plus petite valeur.|Smallest value.
stats|MINA|MINA|2|Min incluant texte/logique.|Min including text/logicals.
stats|MIN.SI.ENS|MINIFS|2|Min avec critères.|Min with criteria.
stats|MODE|MODE|1|Valeur la plus fréquente (héritée).|Most frequent value (legacy).
stats|MODE.MULTIPLE|MODE.MULT|3|Toutes les valeurs modales.|All modal values.
stats|MODE.SIMPLE|MODE.SNGL|2|Valeur modale unique.|Single modal value.
stats|LOI.BINOMIALE.NEGATIVE|NEGBINOM.DIST|3|Loi binomiale négative.|Negative binomial distribution.
stats|LOI.BINOMIALE.NEGATIVE|NEGBINOMDIST|3|Loi binomiale négative (héritée).|Negative binomial (legacy).
stats|LOI.NORMALE.DIST|NORM.DIST|3|Loi normale.|Normal distribution.
stats|LOI.NORMALE|NORMDIST|3|Loi normale (héritée).|Normal distribution (legacy).
stats|LOI.NORMALE.INV|NORM.INV|3|Inverse de la loi normale.|Inverse normal distribution.
stats|LOI.NORMALE.INV|NORMINV|3|Inverse normale (héritée).|Inverse normal (legacy).
stats|LOI.NORMALE.STANDARD|NORM.S.DIST|3|Loi normale centrée réduite.|Standard normal distribution.
stats|LOI.NORMALE.STANDARD|NORMSDIST|3|Loi normale standard (héritée).|Standard normal (legacy).
stats|LOI.NORMALE.STANDARD.INV|NORM.S.INV|3|Inverse normale standard.|Inverse standard normal.
stats|LOI.NORMALE.STANDARD.INV|NORMSINV|3|Inverse normale standard (héritée).|Inverse standard normal (legacy).
stats|PEARSON|PEARSON|3|Coefficient de corrélation de Pearson.|Pearson correlation coefficient.
stats|CENTILE.EXCLU|PERCENTILE.EXC|3|Centile exclusif.|Exclusive percentile.
stats|CENTILE.INC|PERCENTILE.INC|3|Centile inclusif.|Inclusive percentile.
stats|CENTILE|PERCENTILE|3|Centile (héritée).|Percentile (legacy).
stats|RANG.POURCENTAGE.EXCLU|PERCENTRANK.EXC|3|Rang en pourcentage exclusif.|Exclusive percent rank.
stats|RANG.POURCENTAGE.INC|PERCENTRANK.INC|3|Rang en pourcentage inclusif.|Inclusive percent rank.
stats|RANG.POURCENTAGE|PERCENTRANK|3|Rang en pourcentage (héritée).|Percent rank (legacy).
stats|PERMUT|PERMUT|3|Permutations sans répétition.|Permutations without repetition.
stats|PERMUTATIONA|PERMUTATIONA|3|Permutations avec répétition.|Permutations with repetition.
stats|PHI|PHI|3|Densité normale standard en x.|Standard normal density at x.
stats|LOI.POISSON|POISSON.DIST|3|Loi de Poisson.|Poisson distribution.
stats|LOI.POISSON|POISSON|3|Loi de Poisson (héritée).|Poisson distribution (legacy).
stats|PROBA|PROB|3|Probabilité dans une plage.|Probability in a range.
stats|QUARTILE.EXCLU|QUARTILE.EXC|3|Quartile exclusif.|Exclusive quartile.
stats|QUARTILE.INC|QUARTILE.INC|3|Quartile inclusif.|Inclusive quartile.
stats|QUARTILE|QUARTILE|3|Quartile (héritée).|Quartile (legacy).
stats|RANG.MOYEN|RANK.AVG|2|Rang moyen en cas d'égalité.|Average rank on ties.
stats|RANG.EQ|RANK.EQ|2|Rang (1 = plus grand).|Rank (1 = largest).
stats|RANG|RANK|2|Rang (héritée).|Rank (legacy).
stats|RSQ|RSQ|3|Carré du coefficient de corrélation.|Squared correlation coefficient.
stats|ASYMETRIE|SKEW|3|Asymétrie d'une distribution.|Skewness of a distribution.
stats|ASYMETRIE.P|SKEW.P|3|Asymétrie de population.|Population skewness.
stats|PENTE|SLOPE|3|Pente d'une droite de régression.|Regression slope.
stats|PETITE.VALEUR|SMALL|2|k-ième plus petite valeur.|k-th smallest value.
stats|NORMALISER|STANDARDIZE|3|Valeur normalisée (z-score).|Standardized value (z-score).
stats|ECARTYPE|STDEV|2|Écart-type échantillon (héritée).|Sample stdev (legacy).
stats|ECARTYPE.P|STDEV.P|3|Écart-type de population.|Population stdev.
stats|ECARTYPE.S|STDEV.S|2|Écart-type d'échantillon.|Sample stdev.
stats|ECARTYPEA|STDEVA|3|Écart-type incluant texte/logique.|Stdev including text/logicals.
stats|ECARTYPEP|STDEVP|3|Écart-type population (héritée).|Population stdev (legacy).
stats|ERREUR.TYPE.REG|STEYX|3|Erreur-type de l'estimation.|Standard error of estimate.
stats|TEST.T|T.TEST|3|Test t de comparaison.|t-test comparison.
stats|TEST.T|TTEST|3|Test t (variante héritée).|t-test (legacy variant).
stats|LOI.T.DIST|T.DIST|3|Loi de Student (queue gauche).|Student t (left tail).
stats|LOI.T.DIST.2T|T.DIST.2T|3|Loi de Student bilatérale.|Two-tailed Student t.
stats|LOI.T.DIST.RT|T.DIST.RT|3|Loi de Student queue droite.|Student t right tail.
stats|LOI.T|TDIST|3|Loi de Student (héritée).|Student t (legacy).
stats|LOI.T.INV|T.INV|3|Inverse bilatérale de Student.|Two-tailed inverse t.
stats|LOI.T.INV.2T|T.INV.2T|3|Inverse de Student bilatérale.|Inverse two-tailed t.
stats|LOI.T.INV|TINV|3|Inverse de Student (héritée).|Inverse t (legacy).
stats|TENDANCE|TREND|3|Valeurs prévues linéairement.|Linearly predicted values.
stats|MOYENNE.REDUITE|TRIMMEAN|3|Moyenne tronquée des extrêmes.|Trimmed mean of extremes.
stats|VAR|VAR|2|Variance d'échantillon (héritée).|Sample variance (legacy).
stats|VAR.P|VAR.P|3|Variance de population.|Population variance.
stats|VAR.S|VAR.S|2|Variance d'échantillon.|Sample variance.
stats|VARA|VARA|3|Variance incluant texte/logique.|Variance including text/logicals.
stats|VARP|VARP|3|Variance de population (héritée).|Population variance (legacy).
stats|LOI.WEIBULL.DIST|WEIBULL.DIST|3|Loi de Weibull.|Weibull distribution.
stats|LOI.WEIBULL|WEIBULL|3|Loi de Weibull (héritée).|Weibull distribution (legacy).
stats|TEST.Z|Z.TEST|3|Test z sur une moyenne.|z-test on a mean.
finance|INTERETS.CUMULES|ACCRINT|3|Intérêts courus d'un titre.|Accrued interest of a security.
finance|INTERETS.COURUS.M|ACCRINTM|3|Intérêts courus à l'échéance.|Accrued interest at maturity.
finance|AMORDEGRC|DB|2|Amortissement dégressif.|Declining-balance depreciation.
finance|AMORDEGRC|DDB|2|Double amortissement dégressif.|Double declining-balance.
finance|DOUBLE.AMORT|DDB2|2|Double amortissement (variante FR).|Double depreciation (FR variant).
finance|LINAMOR|SLN|2|Amortissement linéaire.|Straight-line depreciation.
finance|AMORLINC|AMORLINC|2|Amortissement linéaire (FR).|Linear depreciation (FR).
finance|SYD|SYD|2|Amortissement dégressif aux sommes.|Sum-of-years-digits depreciation.
finance|AMORDEGRC.VAR|VDB|3|Amortissement variable par période.|Variable depreciation by period.
finance|COUPDAYBS|COUPDAYBS|3|Jours courus depuis le dernier coupon.|Days accrued since last coupon.
finance|COUPDAYS|COUPDAYS|3|Jours dans la période du coupon.|Days in the coupon period.
finance|COUPDAYSNC|COUPDAYSNC|3|Jours du prochain coupon au règlement.|Days from settlement to next coupon.
finance|COUPNCD|COUPNCD|3|Date du prochain coupon.|Next coupon date.
finance|COUPNUM|COUPNUM|3|Nombre de coupons restants.|Number of remaining coupons.
finance|COUPPCD|COUPPCD|3|Date du coupon précédent.|Previous coupon date.
finance|CUMUL.INT|CUMIPMT|3|Intérêts cumulés entre deux périodes.|Cumulative interest between periods.
finance|CUMUL.PRINC|CUMPRINC|3|Capital cumulé entre deux périodes.|Cumulative principal between periods.
finance|ESCOMPTE|DISC|3|Taux d'escompte d'un titre.|Discount rate of a security.
finance|CONVERT.DEC|DOLLARDE|3|Décimal en fraction (décote).|Decimal to fractional quote.
finance|CONVERT.FRAC|DOLLARFR|3|Fraction en décimal.|Fractional to decimal quote.
finance|DUREE|DURATION|3|Durée de Macaulay d'un titre.|Macaulay duration of a security.
finance|TAUX.EFFECTIF|EFFECT|2|Taux effectif annuel équivalent.|Equivalent effective annual rate.
finance|VC|FV|2|Valeur future d'un placement.|Future value of an investment.
finance|VC.PAIEMENTS|FVSCHEDULE|3|Valeur future avec taux variables.|Future value with varying rates.
finance|TAUX.INTERET|INTRATE|3|Taux d'intérêt d'un titre escompté.|Interest rate of a discounted security.
finance|INTPER|IPMT|2|Intérêts d'une période donnée.|Interest for a given period.
finance|TRI|IRR|2|Taux de rentabilité interne.|Internal rate of return.
finance|INTPERCUMULE|ISPMT|3|Intérêts d'une période (linéaire).|Interest for a period (linear).
finance|DUREE.MOD|MDURATION|3|Durée modifiée d'un titre.|Modified duration of a security.
finance|TRIM|MIRR|2|TRI avec taux de réinvestissement.|IRR with reinvestment rates.
finance|TAUX.NOMINAL|NOMINAL|2|Taux nominal équivalent.|Equivalent nominal rate.
finance|NPM|NPER|2|Nombre de périodes d'un prêt.|Number of periods of a loan.
finance|VAN|NPV|2|Valeur actuelle nette.|Net present value.
finance|PRIX.ODDF|ODDFPRICE|3|Prix (premier coupon irrégulier).|Price (first odd coupon).
finance|RENDEMENT.ODDF|ODDFYIELD|3|Rendement (premier coupon irrégulier).|Yield (first odd coupon).
finance|PRIX.ODDL|ODDLPRICE|3|Prix (dernier coupon irrégulier).|Price (last odd coupon).
finance|RENDEMENT.ODDL|ODDLYIELD|3|Rendement (dernier coupon irrégulier).|Yield (last odd coupon).
finance|DUREE.PERIODES|PDURATION|3|Périodes pour atteindre une valeur cible.|Periods to reach a target value.
finance|VPM|PMT|2|Mensualité constante d'un emprunt.|Constant loan payment.
finance|PRINCPER|PPMT|2|Capital remboursé sur une période.|Principal repaid in a period.
finance|PRIX|PRICE|3|Prix d'un titre à coupons.|Price of a coupon security.
finance|PRIX.ESCOMPTE|PRICEDISC|3|Prix d'un titre escompté.|Price of a discounted security.
finance|PRIX.ECHEANCE|PRICEMAT|3|Prix à l'échéance.|Price at maturity.
finance|VA|PV|2|Valeur actuelle d'un placement.|Present value of an investment.
finance|TAUX|RATE|2|Taux par période d'un prêt.|Rate per period of a loan.
finance|VALEUR.ENCAISSEE|RECEIVED|3|Montant reçu à l'échéance.|Amount received at maturity.
finance|TAUX.DELAI|RRI|3|Taux équivalent sur une durée.|Equivalent rate over a span.
finance|EQUIV.BON.TRESOR|TBILLEQ|3|Rendement équivalent d'un bon du Trésor.|Treasury bill equivalent yield.
finance|PRIX.BON.TRESOR|TBILLPRICE|3|Prix d'un bon du Trésor.|Treasury bill price.
finance|RENDEMENT.BON|TBILLYIELD|3|Rendement d'un bon du Trésor.|Treasury bill yield.
finance|TRI.PAIEMENTS|XIRR|2|TRI avec dates de flux.|IRR with dated flows.
finance|VAN.PAIEMENTS|XNPV|2|VAN avec dates de flux.|NPV with dated flows.
finance|RENDEMENT|YIELD|3|Rendement d'un titre à coupons.|Yield of a coupon security.
finance|RENDEMENT.ESCOMPTE|YIELDDISC|3|Rendement annuel escompté.|Annual discount yield.
finance|RENDEMENT.ECHEANCE|YIELDMAT|3|Rendement à l'échéance.|Yield at maturity.
info|CELLULE|CELL|3|Informations sur une cellule (format, ligne…).|Information about a cell (format, row…).
info|TYPE.ERREUR|ERROR.TYPE|2|Numéro du type d'erreur.|Error type number.
info|INFO|INFO|3|Infos système (répertoire, calcul…).|System info (path, calculation…).
info|ESTVIDE|ISBLANK|1|Vrai si la cellule est vide.|True if the cell is empty.
info|ESTERR|ISERR|2|Vrai si erreur sauf #N/A.|True for errors except #N/A.
info|ESTERREUR|ISERROR|2|Vrai si la valeur est une erreur.|True if the value is an error.
info|ESTPAIR|ISEVEN|2|Pair ou impair (est pair).|Even or odd (is even).
info|ESTFORMULE|ISFORMULA|3|Vrai si la cellule contient une formule.|True if the cell holds a formula.
info|ESTLOGIQUE|ISLOGICAL|2|Vrai si la valeur est logique.|True if the value is logical.
info|ESTNA|ISNA|2|Vrai si la valeur est #N/A.|True if the value is #N/A.
info|ESTNONTEXTE|ISNONTEXT|2|Vrai si ce n'est pas du texte.|True if not text.
info|ESTNUM|ISNUMBER|1|Vrai si la valeur est un nombre.|True if the value is a number.
info|ESTIMPAIR|ISODD|2|Vrai si le nombre est impair.|True if the number is odd.
info|ESTREF|ISREF|2|Vrai si la valeur est une référence.|True if the value is a reference.
info|ESTTEXTE|ISTEXT|1|Vrai si la valeur est du texte.|True if the value is text.
info|N|N|2|Convertit en nombre.|Converts to a number.
info|NA|NA|2|Renvoie l'erreur #N/A.|Returns the #N/A error.
info|FEUILLE|SHEET|3|Numéro d'onglet d'une référence.|Sheet number of a reference.
info|FEUILLES|SHEETS|3|Nombre d'onglets d'une plage.|Number of sheets in a range.
info|TYPE|TYPE|3|Type de la valeur (1 nombre, 2 texte…).|Value type (1 number, 2 text…).
ingenierie|BESSELI|BESSELI|3|Fonction de Bessel I(x).|Bessel function I(x).
ingenierie|BESSELJ|BESSELJ|3|Fonction de Bessel J(x).|Bessel function J(x).
ingenierie|BESSELK|BESSELK|3|Fonction de Bessel K(x).|Bessel function K(x).
ingenierie|BESSELY|BESSELY|3|Fonction de Bessel Y(x).|Bessel function Y(x).
ingenierie|BIN2DEC|BIN2DEC|3|Binaire → décimal.|Binary → decimal.
ingenierie|BIN2HEX|BIN2HEX|3|Binaire → hexadécimal.|Binary → hexadecimal.
ingenierie|BIN2OCT|BIN2OCT|3|Binaire → octal.|Binary → octal.
ingenierie|BITAND|BITAND|3|ET binaire bit à bit.|Bitwise AND.
ingenierie|BITLSHIFT|BITLSHIFT|3|Décalage de bits à gauche.|Bit shift left.
ingenierie|BITOR|BITOR|3|OU binaire bit à bit.|Bitwise OR.
ingenierie|BITRSHIFT|BITRSHIFT|3|Décalage de bits à droite.|Bit shift right.
ingenierie|BITXOR|BITXOR|3|OU exclusif binaire.|Bitwise XOR.
ingenierie|COMPLEXE|COMPLEX|3|Crée un nombre complexe.|Builds a complex number.
ingenierie|CONVERTIR|CONVERT|2|Convertit des unités (m→pi…).|Converts units (m→ft…).
ingenierie|DEC2BIN|DEC2BIN|3|Décimal → binaire.|Decimal → binary.
ingenierie|DEC2HEX|DEC2HEX|3|Décimal → hexadécimal.|Decimal → hexadecimal.
ingenierie|DEC2OCT|DEC2OCT|3|Décimal → octal.|Decimal → octal.
ingenierie|DELTA|DELTA|3|1 si deux nombres sont égaux.|1 if two numbers are equal.
ingenierie|ERF|ERF|3|Fonction erreur erf(x).|Error function erf(x).
ingenierie|ERF.PRECIS|ERF.PRECISE|3|Fonction erreur précise.|Precise error function.
ingenierie|ERFC|ERFC|3|Fonction erreur complémentaire.|Complementary error function.
ingenierie|ERFC.PRECIS|ERFC.PRECISE|3|Fonction erreur complémentaire précise.|Precise complementary error function.
ingenierie|GESTEP|GESTEP|3|Pas de Heaviside (ligne de seuil).|Heaviside step function.
ingenierie|HEX2BIN|HEX2BIN|3|Hexadécimal → binaire.|Hexadecimal → binary.
ingenierie|HEX2DEC|HEX2DEC|3|Hexadécimal → décimal.|Hexadecimal → decimal.
ingenierie|HEX2OCT|HEX2OCT|3|Hexadécimal → octal.|Hexadecimal → octal.
ingenierie|IMABS|IMABS|3|Module d'un nombre complexe.|Complex modulus.
ingenierie|IMAGINAIRE|IMAGINARY|3|Partie imaginaire.|Imaginary part.
ingenierie|ARGUMENT.IM|IMARGUMENT|3|Argument (angle) d'un complexe.|Complex argument (angle).
ingenierie|CONJUGUE.IM|IMCONJUGATE|3|Conjugué d'un complexe.|Complex conjugate.
ingenierie|IMCOS|IMCOS|3|Cosinus d'un complexe.|Cosine of a complex number.
ingenierie|IMCOSH|IMCOSH|3|Cosinus hyperbolique complexe.|Hyperbolic cosine (complex).
ingenierie|IMCOT|IMCOT|3|Cotangente d'un complexe.|Cotangent of a complex number.
ingenierie|IMCSC|IMCSC|3|Cosécante d'un complexe.|Cosecant of a complex number.
ingenierie|IMCSCH|IMCSCH|3|Cosécante hyperbolique complexe.|Hyperbolic cosecant (complex).
ingenierie|IMDIV|IMDIV|3|Quotient de deux complexes.|Quotient of two complex numbers.
ingenierie|IMEXP|IMEXP|3|Exponentielle d'un complexe.|Exponential of a complex number.
ingenierie|IMLN|IMLN|3|Logarithme népérien complexe.|Complex natural logarithm.
ingenierie|IMLOG10|IMLOG10|3|Logarithme décimal complexe.|Complex base-10 logarithm.
ingenierie|IMLOG2|IMLOG2|3|Logarithme binaire complexe.|Complex base-2 logarithm.
ingenierie|IMPUISSANCE|IMPOWER|3|Complexe élevé à une puissance.|Complex power.
ingenierie|IMPRODUIT|IMPRODUCT|3|Produit de complexes.|Product of complex numbers.
ingenierie|REEL.IM|IMREAL|3|Partie réelle d'un complexe.|Real part of a complex number.
ingenierie|IMSEC|IMSEC|3|Sécante d'un complexe.|Secant of a complex number.
ingenierie|IMSECH|IMSECH|3|Sécante hyperbolique complexe.|Hyperbolic secant (complex).
ingenierie|IMSIN|IMSIN|3|Sinus d'un complexe.|Sine of a complex number.
ingenierie|IMSINH|IMSINH|3|Sinus hyperbolique complexe.|Hyperbolic sine (complex).
ingenierie|IMRACINE|IMSQRT|3|Racine carrée d'un complexe.|Square root of a complex number.
ingenierie|IMDIFF|IMSUB|3|Différence de complexes.|Difference of complex numbers.
ingenierie|IM|IMSUM|3|Sommer des complexes.|Sums complex numbers.
ingenierie|IMTAN|IMTAN|3|Tangente d'un complexe.|Tangent of a complex number.
ingenierie|IMTANH|IMTANH|3|Tangente hyperbolique complexe.|Hyperbolic tangent (complex).
ingenierie|OCT2BIN|OCT2BIN|3|Octal → binaire.|Octal → binary.
ingenierie|OCT2DEC|OCT2DEC|3|Octal → décimal.|Octal → decimal.
ingenierie|OCT2HEX|OCT2HEX|3|Octal → hexadécimal.|Octal → hexadecimal.
cube|MEMBRE.KPI.CUBE|CUBEKPIMEMBER|3|Clé KPI d'un cube OLAP.|KPI property of an OLAP cube.
cube|MEMBRECUBE|CUBEMEMBER|3|Membre d'un cube par son nom.|Cube member by name.
cube|PROPRIETE.MEMBRE|CUBEMEMBERPROPERTY|3|Propriété d'un membre du cube.|Property of a cube member.
cube|MEMBRE.CLASSÉ|CUBERANKEDMEMBER|3|Membre classé dans un ensemble.|Ranked member in a set.
cube|ENSEMBLE.CUBE|CUBESET|3|Ensemble de membres d'un cube.|Set of cube members.
cube|NB.ENSEMBLE|CUBESETCOUNT|3|Nombre de membres d'un ensemble.|Count of set members.
cube|VALEURCUBE|CUBEVALUE|3|Valeur agrégée d'un cube.|Aggregated cube value.
web|IMAGE|IMAGE|3|Affiche une image depuis une URL.|Displays an image from a URL.
web|ENCODERURL|ENCODEURL|3|Encode une URL pour l'utiliser.|Encodes a URL for use.
web|FILTREXML|FILTERXML|3|Extrait des données d'un XML.|Extracts data from XML.
web|WEBSERVICE|WEBSERVICE|3|Appelle un service web.|Calls a web service.
web|COPILOT|COPILOT|3|Génère du texte par IA dans la cellule.|Generates AI text in a cell.
web|GROUPBY|GROUPBY|3|Regroupe et agrège un tableau.|Groups and aggregates a table.
web|PIVOTBY|PIVOTBY|3|Tableau croisé par formules.|Formula-driven pivot table.
web|REGEXEXTRAIRE|REGEXEXTRACT|3|Extrait du texte par motif regex.|Extracts text by regex pattern.
web|REGEXREMPLACER|REGEXREPLACE|3|Remplace par motif regex.|Replaces by regex pattern.
web|REGEXTESTER|REGEXTEST|3|Teste un motif regex.|Tests a regex pattern.
web|VALEURTERRAIN|FIELDVALUE|3|Valeur d'un champ de données lié.|Value of a linked data field.
web|HISTORIQUE.ACTION|STOCKHISTORY|3|Historique de cours d'action.|Stock price history.
web|TRADUIRE|TRANSLATE|3|Traduit un texte automatiquement.|Auto-translates a text.
web|DETECTLANGUE|DETECTLANGUAGE|3|Détecte la langue d'un texte.|Detects a text's language.
web|TRIMRANGE|TRIMRANGE|3|Supprime lignes/colonnes vides en bordure.|Trims empty edge rows/columns.
web|PY|PY|3|Exécute du code Python dans la cellule.|Runs Python code in the cell.
heritage|AJOUTER|ADDIN|3|Active une fonction complémentaire.|Activates an add-in function.
heritage|APPEL|CALL|3|Appelle une procédure externe.|Calls an external procedure.
heritage|ENREGISTRER|REGISTER.ID|3|Identifie une fonction externe.|Registers an external function.
heritage|REQUETE.SQL|SQL.REQUEST|3|Interroge une base via SQL.|Queries a database via SQL.
heritage|CONVERT.EURO|EUROCONVERT|3|Conversion de devises historiques.|Legacy currency conversion.
heritage|GET.CELLULE|GET.CELL|3|Info de cellule (macro héritée).|Cell info (legacy macro).
heritage|GET.CLASSEUR|GET.WORKBOOK|3|Infos du classeur (macro héritée).|Workbook info (legacy macro).
heritage|GET.ESPACE|GET.WORKSPACE|3|Infos de l'espace de travail.|Workspace info (legacy).
heritage|GET.NOM|GET.NAME|3|Détails d'un nom défini.|Defined-name details (legacy).
heritage|GET.GRAPHIQUE|GET.CHART|3|Infos de graphique (macro héritée).|Chart info (legacy macro).
heritage|GET.TABLEAU|GET.PIVOT.TABLE|3|Infos de tableau croisé dynamique.|Pivot-table info (legacy).
heritage|ACTIVATEUR|ON.TIME|3|Exécute à une heure planifiée (héritée).|Runs at a scheduled time (legacy).
heritage|ATTENTE|WAIT|3|Pause d'exécution programmée (héritée).|Timed execution pause (legacy).
heritage|MESSAGE|MESSAGE|3|Affiche un message à l'écran (héritée).|Shows an on-screen message (legacy).
heritage|DEFINIR.NOM|DEFINE.NAME|3|Définit un nom de plage (héritée).|Defines a range name (legacy).
heritage|SUPPRIMER.NOM|DELETE.NAME|3|Supprime un nom défini (héritée).|Deletes a defined name (legacy).
heritage|ALLER.A|GOTO|3|Saute à une référence (héritée).|Jumps to a reference (legacy).
heritage|COPIER.COLLER|PASTE|3|Colle du contenu (macro héritée).|Pastes content (legacy macro).
heritage|EXECUTER|RUN|3|Exécute une macro (héritée).|Runs a macro (legacy).
heritage|ANNULER.CLE|CANCEL.KEY|3|Annule l'attente d'une touche (héritée).|Cancels a key wait (legacy).
heritage|LISTE.ENUM|ENUMERATE|3|Énumère une liste (héritée).|Enumerates a list (legacy).
heritage|REMPLACER.TOUT|REPLACE.ALL|3|Remplacement global hérité.|Legacy global replace.
heritage|DEPLACER.FENETRE|MOVE.WINDOW|3|Déplace une fenêtre (héritée).|Moves a window (legacy).
heritage|FERMER.FENETRE|CLOSE.WINDOW|3|Ferme une fenêtre (héritée).|Closes a window (legacy).
heritage|OBTENIR.CHEMIN|GET.PATH|3|Chemin du classeur (héritée).|Workbook path (legacy).
heritage|ACTIV.OUVERT|ACTIVATE|3|Active une fenêtre (héritée).|Activates a window (legacy).
heritage|VERIFIE.CELLULE|CHECK.CELL|3|Vérifie une cellule (héritée).|Checks a cell (legacy).
heritage|RECUPFORMULE|GET.FORMULA|3|Formule d'une cellule (héritée).|Cell formula (legacy).
heritage|RECUPDONNEES|GET.DATA|3|Données externes (héritée).|External data (legacy).
heritage|SOURCE.DONNEES|GET.SOURCE|3|Source de données (héritée).|Data source (legacy).
maths|AGREGAT|AGGREGATE|2|Total en ignorant les erreurs (fonction, options).|Ignores-errors aggregate (function, options).
maths|PLAFOND.PRECIS|CEILING.PRECISE|2|Plafond précis, signe indifférent.|Precise ceiling, sign-blind.
maths|COT|COT|3|Cotangente d'un angle.|Cotangent of an angle.
maths|CSC|CSC|3|Cosécante d'un angle.|Cosecant of an angle.
maths|CSCH|CSCH|3|Cosécante hyperbolique.|Hyperbolic cosecant.
maths|PLANCHER.PRECIS|FLOOR.PRECISE|2|Plancher précis, signe indifférent.|Precise floor, sign-blind.
heritage|ARGUMENT|ARGUMENT|3|Valeur d'un argument de macro (héritée).|Macro argument value (legacy).
heritage|COPIER|COPY|3|Copie une sélection (macro héritée).|Copies a selection (legacy macro).
heritage|DEREF|DEREF|3|Résout une référence texte (héritée).|Resolves a text reference (legacy).
heritage|DOCUMENTS|DOCUMENTS|3|Liste des documents ouverts (héritée).|Open documents list (legacy).
heritage|EXEC|EXEC|3|Lance un programme externe (héritée).|Launches an external program (legacy).
heritage|GET.DOCUMENT|GET.DOCUMENT|3|Infos du document actif (héritée).|Active document info (legacy).
heritage|GET.SAISIE|GET.INPUT|3|Lit une saisie utilisateur (héritée).|Reads user input (legacy).
heritage|GET.OBJET|GET.OBJECT|3|Infos d'un objet (héritée).|Object info (legacy).
heritage|GET.OUVERTURE|GET.OPEN|3|État d'ouverture (héritée).|Open state (legacy).
heritage|GET.REQUETE|GET.QUERY.TABLE|3|Infos de requête externe (héritée).|External query info (legacy).
heritage|GET.FENETRE|GET.WINDOW|3|Infos de la fenêtre active (héritée).|Active window info (legacy).
heritage|AIDE|HELP|3|Affiche l'aide contextuelle (héritée).|Shows contextual help (legacy).
heritage|LANCEMENT|LAUNCH|3|Lance une application (héritée).|Launches an application (legacy).
heritage|ON.TOUCHE|ON.KEY|3|Procédure sur appui de touche (héritée).|Procedure on key press (legacy).
heritage|ON.RECALCUL|ON.RECALC|3|Procédure au recalcul (héritée).|Procedure on recalculation (legacy).
heritage|ON.FENETRE|ON.WINDOW|3|Procédure sur événement fenêtre (héritée).|Procedure on window event (legacy).
heritage|OPTIONS.ECRAN|OPTIONS|3|Options du classeur (héritée).|Workbook options (legacy).
heritage|RETOUR|RETURN|3|Rend une valeur de macro (héritée).|Returns a macro value (legacy).
heritage|PAS|STEP|3|Avance en mode pas à pas (héritée).|Steps through execution (legacy).
heritage|DEREGISTRER|UNREGISTER|3|Désenregistre une fonction (héritée).|Unregisters a function (legacy).
heritage|TANTQUE|WHILE|3|Boucle de macro (héritée).|Macro loop (legacy).
heritage|FERMER.TOUT|CLOSE.ALL|3|Ferme tous les documents (héritée).|Closes all documents (legacy).
heritage|IMPRIMER|PRINT|3|Imprime la feuille active (héritée).|Prints the active sheet (legacy).
heritage|ENREGISTRER|SAVE|3|Enregistre le classeur (héritée).|Saves the workbook (legacy).
heritage|SELECTIONNER|SELECT|3|Sélectionne une plage (héritée).|Selects a range (legacy).
`;

/* Parcours d'apprentissage (clés EN) */
const PATHS = [
{id:"demarrer",c:"#0E7A4D",bg:"#E2F1E8",t:["Bien commencer","Getting started"],d:["Les fondations : une formule par jour, sans prise de tête.","The foundations: one formula a day, no headaches."],f:["SUM","AVERAGE","IF","MAX","MIN","COUNTIF","ROUND","TODAY","CONCAT","ABS"]},
{id:"recherche",c:"#2563EB",bg:"#E4EDFD",t:["Recherche et données","Lookup & data"],d:["Trouvez, filtrez, triez : le cœur du travail sur tableaux.","Find, filter, sort: the heart of table work."],f:["XLOOKUP","VLOOKUP","INDEX","MATCH","XMATCH","FILTER","UNIQUE","SORT","TEXTSPLIT","OFFSET"]},
{id:"conditions",c:"#7C3AED",bg:"#EFE9FB",t:["Conditions et synthèse","Conditions & summaries"],d:["SI, NB.SI, SOMME.SI : découper le réel par critères.","IF, COUNTIF, SUMIF: slice reality by criteria."],f:["IF","IFS","SWITCH","AND","OR","IFERROR","SUMIF","SUMIFS","COUNTIF","COUNTIFS"]},
{id:"texte",c:"#B45309",bg:"#FBF0DC",t:["Texte et dates","Text & dates"],d:["Nettoyez, découpez, assemblez — et maîtrisez le calendrier.","Clean, split, join — and master the calendar."],f:["LEFT","RIGHT","MID","TEXTJOIN","CONCAT","TRIM","SUBSTITUTE","DATE","EOMONTH","NETWORKDAYS","WORKDAY"]},
{id:"finance",c:"#0369A1",bg:"#E0F0F9",t:["Finance pratique","Practical finance"],d:["Prêts, VAN, TRI : les formules qui parlent d'argent.","Loans, NPV, IRR: formulas that talk money."],f:["PMT","FV","PV","NPV","IRR","XNPV","XIRR","RATE","NPER","EFFECT"]},
{id:"stats",c:"#8B5CF6",bg:"#F0E9FD",t:["Statistiques sans peur","Fearless statistics"],d:["Moyenne, médiane, dispersion, corrélation : décrire vos données.","Mean, median, spread, correlation: describe your data."],f:["AVERAGE","MEDIAN","MODE.SNGL","STDEV.S","CORREL","SLOPE","FORECAST.LINEAR","PERCENTILE.INC","LARGE","SMALL"]}
];

/* Bacs à sable interactifs (clés EN).
   rows : lignes du tableau à partir de la ligne 1 (colonnes A, B, C…). Une cellule texte peut être [fr,en].
   result : cellule qui reçoit la formule de l'apprenant.
   challenges : q = consigne, sol = solution [fr,en], hint = indice, fn = fonction à utiliser obligatoirement,
   bonus = défi facultatif (non requis pour que la fonction compte comme « pratiquée »).
   La réponse attendue est recalculée à partir de sol sur les données courantes (l'apprenant peut les modifier). */
const PLAYGROUNDS = {
SUMIF:{
  result:"D2", resultLabel:["Résultat","Result"], unit:"€",
  rows:[
    [["Ville","City"],["Produit","Product"],["Montant","Amount"]],
    ["Paris",["Café","Coffee"],1250],
    ["Lyon",["Thé","Tea"],840],
    ["Paris",["Thé","Tea"],1530],
    ["Lille",["Café","Coffee"],610],
    ["Lyon",["Café","Coffee"],920],
    ["Paris",["Chocolat","Chocolate"],480],
    ["Lille",["Thé","Tea"],1100],
    ["Lyon",["Chocolat","Chocolate"],700]
  ],
  challenges:[
    {fn:"SUMIF",
     q:["Calculez le total des ventes réalisées à Paris.","Work out the total sales made in Paris."],
     hint:["On teste la colonne des villes (A2:A9), le critère est \"Paris\" entre guillemets, et on additionne la colonne des montants (C2:C9).","Test the city column (A2:A9), the criterion is \"Paris\" in quotes, and add up the amount column (C2:C9)."],
     sol:["=SOMME.SI(A2:A9;\"Paris\";C2:C9)","=SUMIF(A2:A9,\"Paris\",C2:C9)"]},
    {fn:"SUMIF",
     q:["Quel est le total des ventes de café, toutes villes confondues ?","What is the total coffee sales, across all cities?"],
     hint:["Même formule, mais c'est maintenant la colonne des produits (B2:B9) qu'on teste.","Same formula, but now it's the product column (B2:B9) you test."],
     sol:["=SOMME.SI(B2:B9;\"Café\";C2:C9)","=SUMIF(B2:B9,\"Coffee\",C2:C9)"]},
    {fn:"SUMIF",
     q:["Additionnez uniquement les ventes supérieures à 1 000 €.","Add up only the sales above €1,000."],
     hint:["Le critère porte sur les montants eux-mêmes : la plage testée est C2:C9, et le troisième argument devient inutile. L'opérateur se met dans les guillemets : \">1000\".","The criterion is about the amounts themselves: the tested range is C2:C9, and the third argument becomes optional. The operator goes inside the quotes: \">1000\"."],
     sol:["=SOMME.SI(C2:C9;\">1000\")","=SUMIF(C2:C9,\">1000\")"]},
    {fn:"SUMIF",
     q:["Calculez le total de toutes les villes sauf Paris.","Work out the total for every city except Paris."],
     hint:["« Différent de » s'écrit <> dans Excel. Collez-le devant le texte, dans les guillemets.","\"Not equal to\" is written <> in Excel. Put it right before the text, inside the quotes."],
     sol:["=SOMME.SI(A2:A9;\"<>Paris\";C2:C9)","=SUMIF(A2:A9,\"<>Paris\",C2:C9)"]},
    {fn:"SUMIF", bonus:true,
     q:["Additionnez les ventes de tous les produits qui commencent par la lettre C.","Add up the sales of every product starting with the letter C."],
     hint:["L'étoile * remplace « n'importe quelle suite de lettres ». Le critère \"C*\" veut donc dire « commence par C ».","The star * stands for \"any run of characters\". So the criterion \"C*\" means \"starts with C\"."],
     sol:["=SOMME.SI(B2:B9;\"C*\";C2:C9)","=SUMIF(B2:B9,\"C*\",C2:C9)"]}
  ]
}
};
