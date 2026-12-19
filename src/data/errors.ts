/* Décodeur d'erreurs : une fiche par erreur Excel.
   Les exemples avec formule sont calculés par le moteur sur DEMO_ROWS (cf. errors.test.ts) :
   formula doit donner l'erreur de la fiche, fix doit donner une valeur.
   Les cas sans formule décrivent une situation que le bac à sable ne peut pas reproduire. */
import type { Bi, CellInit } from "./types";

export type ErrorId = "na" | "value" | "name" | "div0" | "ref" | "num" | "spill" | "null" | "calc" | "hash";

export interface ErrorCase {
  cause: Bi;
  explain: Bi;
  /** Formule qui provoque l'erreur, puis sa version réparée. */
  formula?: Bi;
  fix?: Bi;
}

export interface ExcelError {
  id: ErrorId;
  code: Bi;
  name: Bi;
  meaning: Bi;
  cases: ErrorCase[];
  protect: Bi;
  /** Fonctions liées (noms anglais), affichées en liens vers leur fiche. */
  fns: string[];
}

/** Petite feuille commune à tous les exemples. */
export const DEMO_ROWS: CellInit[][] = [
  [["Produit", "Product"], ["Prix", "Price"], ["Qté", "Qty"]],
  [["Café", "Coffee"], 4.5, 10],
  [["Thé", "Tea"], 3, 0],
  [["Jus", "Juice"], ["N/D", "TBD"], 5],
  [["Eau", "Water"], 1, 20],
];

export const ERRORS: ExcelError[] = [
  {
    id: "na",
    code: ["#N/A", "#N/A"],
    name: ["Valeur introuvable", "Value not available"],
    meaning: ["Une fonction de recherche (RECHERCHEV, RECHERCHEX, EQUIV…) n'a pas trouvé ce qu'elle cherchait. C'est souvent normal : la valeur n'est simplement pas dans la liste.", "A lookup function (VLOOKUP, XLOOKUP, MATCH…) didn't find what it was looking for. That's often normal: the value just isn't in the list."],
    cases: [
      {
        cause: ["La valeur cherchée n'existe pas dans la liste", "The value isn't in the list"],
        explain: ["Il n'y a pas de chocolat dans la colonne A. Si c'est un cas prévu, affichez un message à la place de l'erreur avec SI.NON.DISP.", "There's no chocolate in column A. If that can happen, show a message instead of the error with IFNA."],
        formula: ["=RECHERCHEV(\"Chocolat\";A2:C5;2;FAUX)", "=VLOOKUP(\"Chocolate\",A2:C5,2,FALSE)"],
        fix: ["=SI.NON.DISP(RECHERCHEV(\"Chocolat\";A2:C5;2;FAUX);\"Introuvable\")", "=IFNA(VLOOKUP(\"Chocolate\",A2:C5,2,FALSE),\"Not found\")"],
      },
      {
        cause: ["Un espace en trop, ou une orthographe différente", "An extra space, or a different spelling"],
        explain: ["Pour Excel, « Thé » et « Thé » suivi d'un espace sont deux textes différents. Nettoyez la colonne avec SUPPRESPACE, et comparez les longueurs avec NBCAR en cas de doute.", "To Excel, \"Tea\" and \"Tea\" followed by a space are two different texts. Clean the column with TRIM, and compare lengths with LEN when in doubt."],
      },
      {
        cause: ["Un nombre enregistré comme du texte", "A number stored as text"],
        explain: ["Un code 1001 tapé comme texte (souvent aligné à gauche, avec un petit triangle vert) ne correspond pas au nombre 1001. Convertissez la colonne, par exemple avec CNUM.", "A code 1001 stored as text (often left-aligned, with a small green triangle) doesn't match the number 1001. Convert the column, for example with VALUE."],
      },
      {
        cause: ["RECHERCHEV approchée sur une liste non triée", "An approximate VLOOKUP on an unsorted list"],
        explain: ["Sans FAUX en 4e argument, RECHERCHEV suppose une liste triée : elle peut renvoyer #N/A, ou pire, une mauvaise ligne sans prévenir. Ajoutez toujours FAUX pour une recherche exacte.", "Without FALSE as the 4th argument, VLOOKUP assumes a sorted list: it may return #N/A, or worse, a wrong row without warning. Always add FALSE for an exact match."],
      },
    ],
    protect: ["SI.NON.DISP(formule; valeur) ne remplace que #N/A. Préférez-la à SIERREUR, qui masque aussi les vraies erreurs (une faute de frappe, une division par zéro…).", "IFNA(formula, value) only replaces #N/A. Prefer it to IFERROR, which also hides real errors (a typo, a division by zero…)."],
    fns: ["VLOOKUP", "XLOOKUP", "MATCH", "IFNA", "TRIM"],
  },
  {
    id: "value",
    code: ["#VALEUR!", "#VALUE!"],
    name: ["Mauvais type de valeur", "Wrong type of value"],
    meaning: ["Un élément de la formule n'a pas le type attendu : du texte là où il faut un nombre, ou des plages qui n'ont pas la même taille.", "Something in the formula has the wrong type: text where a number is expected, or ranges that aren't the same size."],
    cases: [
      {
        cause: ["Du texte dans un calcul", "Text in a calculation"],
        explain: ["B4 contient « N/D », du texte : on ne peut pas le multiplier. Vérifiez d'abord que la cellule contient un nombre.", "B4 holds \"TBD\", which is text: it can't be multiplied. Check first that the cell holds a number."],
        formula: ["=B4*C4", "=B4*C4"],
        fix: ["=SI(ESTNUM(B4);B4*C4;0)", "=IF(ISNUMBER(B4),B4*C4,0)"],
      },
      {
        cause: ["Des plages de tailles différentes", "Ranges of different sizes"],
        explain: ["La plage additionnée (4 lignes) et la plage testée (3 lignes) doivent avoir exactement la même taille.", "The range added up (4 rows) and the tested range (3 rows) must be exactly the same size."],
        formula: ["=SOMME.SI.ENS(B2:B5;A2:A4;\"Café\")", "=SUMIFS(B2:B5,A2:A4,\"Coffee\")"],
        fix: ["=SOMME.SI.ENS(B2:B5;A2:A5;\"Café\")", "=SUMIFS(B2:B5,A2:A5,\"Coffee\")"],
      },
      {
        cause: ["Une cellule qui a l'air vide, mais ne l'est pas", "A cell that looks empty, but isn't"],
        explain: ["Un espace tapé par erreur dans une cellule suffit : =A1+B1 donne #VALEUR!. Sélectionnez la cellule et appuyez sur Suppr pour la vider vraiment.", "A space typed by mistake in a cell is enough: =A1+B1 gives #VALUE!. Select the cell and press Delete to really empty it."],
      },
    ],
    protect: ["ESTNUM(cellule) vérifie qu'une cellule contient bien un nombre avant de calculer. SOMME, elle, ignore le texte : =SOMME(B2:B5) marche là où =B2+B3+B4+B5 échoue.", "ISNUMBER(cell) checks that a cell really holds a number before calculating. SUM ignores text: =SUM(B2:B5) works where =B2+B3+B4+B5 fails."],
    fns: ["ISNUMBER", "SUM", "SUMIFS", "VALUE"],
  },
  {
    id: "name",
    code: ["#NOM?", "#NAME?"],
    name: ["Nom inconnu", "Unknown name"],
    meaning: ["Excel ne reconnaît pas un mot de la formule : une fonction mal écrite, un texte sans guillemets, ou une fonction qui n'existe pas dans cette version d'Excel.", "Excel doesn't recognise a word in the formula: a misspelled function, text without quotes, or a function that doesn't exist in this version of Excel."],
    cases: [
      {
        cause: ["Une fonction mal écrite", "A misspelled function"],
        explain: ["Il manque un E à SOMME. En tapant = puis les premières lettres, Excel propose la liste des fonctions : cliquez plutôt que de tout taper.", "SUM is missing its last letter. Type = then the first letters, and Excel suggests the list of functions: click rather than typing it all."],
        formula: ["=SOMM(B2:B5)", "=SU(B2:B5)"],
        fix: ["=SOMME(B2:B5)", "=SUM(B2:B5)"],
      },
      {
        cause: ["Du texte sans guillemets", "Text without quotes"],
        explain: ["Sans guillemets, Excel prend Café pour un nom de cellule ou de plage, qui n'existe pas.", "Without quotes, Excel takes Coffee for a cell or range name, which doesn't exist."],
        formula: ["=NB.SI(A2:A5;Café)", "=COUNTIF(A2:A5,Coffee)"],
        fix: ["=NB.SI(A2:A5;\"Café\")", "=COUNTIF(A2:A5,\"Coffee\")"],
      },
      {
        cause: ["Une fonction dans la mauvaise langue", "A function in the wrong language"],
        explain: ["Dans un Excel en français, =SUM(B2:B5) donne #NOM? : il faut écrire =SOMME(B2:B5). Le traducteur de formules fait la conversion d'un clic.", "In an English Excel, =SOMME(B2:B5) gives #NAME?: you need =SUM(B2:B5). The formula translator converts it in one click."],
      },
      {
        cause: ["Une fonction trop récente pour votre Excel", "A function too recent for your Excel"],
        explain: ["RECHERCHEX, FILTRE ou UNIQUE n'existent que dans Microsoft 365 et Excel 2021 ou plus. Dans Excel 2016, elles donnent #NOM?.", "XLOOKUP, FILTER or UNIQUE only exist in Microsoft 365 and Excel 2021 or later. In Excel 2016, they give #NAME?."],
      },
    ],
    protect: ["Laissez Excel compléter les noms de fonctions (touche Tab), et mettez toujours les textes entre guillemets droits : \"Café\".", "Let Excel complete function names (Tab key), and always put text in straight quotes: \"Coffee\"."],
    fns: ["SUM", "COUNTIF", "XLOOKUP"],
  },
  {
    id: "div0",
    code: ["#DIV/0!", "#DIV/0!"],
    name: ["Division par zéro", "Division by zero"],
    meaning: ["La formule divise par zéro, ou par une cellule vide (qu'Excel compte comme zéro).", "The formula divides by zero, or by an empty cell (which Excel counts as zero)."],
    cases: [
      {
        cause: ["Le diviseur vaut zéro", "The divisor is zero"],
        explain: ["La quantité de thé (C3) est 0. Testez le diviseur avant de diviser.", "The tea quantity (C3) is 0. Test the divisor before dividing."],
        formula: ["=B3/C3", "=B3/C3"],
        fix: ["=SI(C3=0;0;B3/C3)", "=IF(C3=0,0,B3/C3)"],
      },
      {
        cause: ["Une moyenne sans aucun nombre", "An average with no numbers at all"],
        explain: ["La colonne A ne contient que du texte : il n'y a rien à moyenner. Même chose avec MOYENNE.SI quand aucune ligne ne remplit le critère.", "Column A only holds text: there's nothing to average. Same with AVERAGEIF when no row meets the criterion."],
        formula: ["=MOYENNE(A2:A5)", "=AVERAGE(A2:A5)"],
        fix: ["=MOYENNE(C2:C5)", "=AVERAGE(C2:C5)"],
      },
    ],
    protect: ["SI(diviseur=0; …; calcul) garde la main sur ce qui s'affiche. SIERREUR(calcul; 0) est plus court, mais masque aussi les autres erreurs.", "IF(divisor=0, …, calculation) keeps control over what shows. IFERROR(calculation, 0) is shorter, but also hides other errors."],
    fns: ["IF", "IFERROR", "AVERAGE", "AVERAGEIF"],
  },
  {
    id: "ref",
    code: ["#REF!", "#REF!"],
    name: ["Référence invalide", "Invalid reference"],
    meaning: ["La formule pointe vers une cellule qui n'existe pas ou plus : une ligne ou une colonne supprimée, ou une position en dehors du tableau.", "The formula points to a cell that doesn't (or no longer) exist: a deleted row or column, or a position outside the table."],
    cases: [
      {
        cause: ["Une ligne ou une colonne supprimée", "A deleted row or column"],
        explain: ["Si on supprime la colonne B, =B2*C2 devient =#REF!*C2. Annulez tout de suite (Ctrl+Z), ou réécrivez la référence.", "If column B is deleted, =B2*C2 becomes =#REF!*C2. Undo right away (Ctrl+Z), or rewrite the reference."],
      },
      {
        cause: ["Un numéro de colonne trop grand", "A column number that's too large"],
        explain: ["Le tableau A2:C5 n'a que 3 colonnes : RECHERCHEV ne peut pas renvoyer la 4e.", "The table A2:C5 has only 3 columns: VLOOKUP can't return the 4th."],
        formula: ["=RECHERCHEV(\"Thé\";A2:C5;4;FAUX)", "=VLOOKUP(\"Tea\",A2:C5,4,FALSE)"],
        fix: ["=RECHERCHEV(\"Thé\";A2:C5;2;FAUX)", "=VLOOKUP(\"Tea\",A2:C5,2,FALSE)"],
      },
      {
        cause: ["Une position en dehors de la plage", "A position outside the range"],
        explain: ["B2:B5 n'a que 4 lignes : INDEX ne peut pas renvoyer la 6e.", "B2:B5 has only 4 rows: INDEX can't return the 6th."],
        formula: ["=INDEX(B2:B5;6)", "=INDEX(B2:B5,6)"],
        fix: ["=INDEX(B2:B5;4)", "=INDEX(B2:B5,4)"],
      },
    ],
    protect: ["INDEX + EQUIV ou RECHERCHEX résistent mieux qu'un numéro de colonne écrit en dur quand on ajoute ou déplace des colonnes.", "INDEX + MATCH or XLOOKUP hold up better than a hard-coded column number when columns are added or moved."],
    fns: ["VLOOKUP", "INDEX", "MATCH", "XLOOKUP"],
  },
  {
    id: "num",
    code: ["#NOMBRE!", "#NUM!"],
    name: ["Nombre impossible", "Impossible number"],
    meaning: ["Le calcul donne un nombre impossible ou trop grand pour Excel, ou une fonction n'arrive pas à trouver de solution.", "The calculation gives a number that's impossible or too large for Excel, or a function can't find a solution."],
    cases: [
      {
        cause: ["Deux dates dans le mauvais ordre", "Two dates in the wrong order"],
        explain: ["DATEDIF veut la date de début d'abord, puis la date de fin. Dans l'autre sens, elle renvoie #NOMBRE! au lieu d'un nombre négatif.", "DATEDIF wants the start date first, then the end date. The other way round, it returns #NUM! instead of a negative number."],
        formula: ['=DATEDIF(DATE(2026;12;31);DATE(2026;1;1);"M")', '=DATEDIF(DATE(2026,12,31),DATE(2026,1,1),"M")'],
        fix: ['=DATEDIF(DATE(2026;1;1);DATE(2026;12;31);"M")', '=DATEDIF(DATE(2026,1,1),DATE(2026,12,31),"M")'],
      },
      {
        cause: ["Une opération impossible", "An impossible operation"],
        explain: ["=RACINE(-4) : un nombre négatif n'a pas de racine carrée. Vérifiez le signe de la valeur, ou utilisez ABS.", "=SQRT(-4): a negative number has no square root. Check the value's sign, or use ABS."],
      },
      {
        cause: ["Un calcul qui ne converge pas", "A calculation that doesn't converge"],
        explain: ["TRI ou TAUX cherchent leur résultat par essais successifs. Sans solution proche, ils renvoient #NOMBRE! : donnez-leur une estimation en dernier argument.", "IRR or RATE find their result by successive tries. Without a nearby solution, they return #NUM!: give them a guess as the last argument."],
      },
    ],
    protect: ["Contrôlez les valeurs d'entrée (signe, ordre de grandeur) avant le calcul, par exemple avec SI.", "Check the input values (sign, order of magnitude) before calculating, for example with IF."],
    fns: ["DATEDIF", "SQRT", "ABS", "IRR", "RATE"],
  },
  {
    id: "spill",
    code: ["#PROPAGATION!", "#SPILL!"],
    name: ["Débordement bloqué", "Spill blocked"],
    meaning: ["Une formule qui renvoie plusieurs valeurs (FILTRE, TRIER, UNIQUE, SEQUENCE…) a besoin de cellules vides pour « déborder », et quelque chose les occupe.", "A formula that returns several values (FILTER, SORT, UNIQUE, SEQUENCE…) needs empty cells to \"spill\" into, and something is in the way."],
    cases: [
      {
        cause: ["La zone de débordement n'est pas vide", "The spill range isn't empty"],
        explain: ["=UNIQUE(A2:A100) a besoin des cellules en dessous. Si l'une d'elles contient une valeur (même un espace), videz-la ou déplacez la formule. Cliquez sur l'erreur : Excel encadre la zone en pointillés.", "=UNIQUE(A2:A100) needs the cells below it. If one of them holds a value (even a space), clear it or move the formula. Click the error: Excel outlines the area with dashes."],
      },
      {
        cause: ["La formule est dans un tableau structuré", "The formula is inside an Excel table"],
        explain: ["Les formules qui débordent ne fonctionnent pas à l'intérieur d'un tableau structuré (Insertion > Tableau). Placez-la à côté du tableau.", "Spilling formulas don't work inside an Excel table (Insert > Table). Put it next to the table."],
      },
    ],
    protect: ["Gardez de la place libre sous et à droite des formules FILTRE, TRIER et UNIQUE.", "Keep free space below and to the right of FILTER, SORT and UNIQUE formulas."],
    fns: ["FILTER", "SORT", "UNIQUE", "SEQUENCE"],
  },
  {
    id: "null",
    code: ["#NUL!", "#NULL!"],
    name: ["Intersection vide", "Empty intersection"],
    meaning: ["Une espace entre deux plages veut dire « intersection » pour Excel. Si les plages ne se croisent pas, le résultat est #NUL!.", "To Excel, a space between two ranges means \"intersection\". If the ranges don't cross, the result is #NULL!."],
    cases: [
      {
        cause: ["Une espace à la place du séparateur", "A space instead of the separator"],
        explain: ["=SOMME(A1:A5 B1:B5) cherche les cellules communes aux deux plages : il n'y en a aucune. Il fallait =SOMME(A1:A5;B1:B5).", "=SUM(A1:A5 B1:B5) looks for the cells both ranges share: there are none. You needed =SUM(A1:A5,B1:B5)."],
      },
    ],
    protect: ["Séparez toujours les arguments par « ; » dans un Excel en français, et par « , » dans un Excel en anglais.", "Always separate arguments with \",\" in an English Excel, and with \";\" in a French Excel."],
    fns: ["SUM"],
  },
  {
    id: "calc",
    code: ["#CALC!", "#CALC!"],
    name: ["Calcul impossible", "Calculation error"],
    meaning: ["Une formule de tableau dynamique ne peut pas produire de résultat, le plus souvent parce qu'il est vide.", "A dynamic array formula can't produce a result, most often because it's empty."],
    cases: [
      {
        cause: ["FILTRE ne trouve aucune ligne", "FILTER finds no rows"],
        explain: ["=FILTRE(A2:A10;B2:B10>1000) renvoie #CALC! si aucune valeur ne dépasse 1 000. Le 3e argument dit quoi afficher dans ce cas : =FILTRE(A2:A10;B2:B10>1000;\"Aucun résultat\").", "=FILTER(A2:A10,B2:B10>1000) returns #CALC! if no value is above 1,000. The 3rd argument says what to show in that case: =FILTER(A2:A10,B2:B10>1000,\"No results\")."],
      },
    ],
    protect: ["Donnez toujours à FILTRE son 3e argument, si_vide.", "Always give FILTER its 3rd argument, if_empty."],
    fns: ["FILTER"],
  },
  {
    id: "hash",
    code: ["#####", "#####"],
    name: ["Colonne trop étroite", "Column too narrow"],
    meaning: ["Ce n'est pas vraiment une erreur : la valeur est juste trop large pour la colonne. Parfois, c'est une date ou une heure négative.", "It's not really an error: the value is just too wide for the column. Sometimes, it's a negative date or time."],
    cases: [
      {
        cause: ["Le nombre ne tient pas dans la colonne", "The number doesn't fit in the column"],
        explain: ["Double-cliquez sur la bordure droite de l'en-tête de colonne : Excel l'élargit à la bonne taille.", "Double-click the right border of the column header: Excel widens it to fit."],
      },
      {
        cause: ["Une date ou une heure négative", "A negative date or time"],
        explain: ["=A2-B2 sur deux dates donne ##### si le résultat est négatif. Inversez la soustraction, ou affichez le résultat en format Nombre.", "=A2-B2 on two dates gives ##### if the result is negative. Swap the subtraction, or show the result in Number format."],
      },
    ],
    protect: ["Ajustez la largeur des colonnes après avoir collé des données, et vérifiez l'ordre des dates dans les soustractions.", "Adjust column widths after pasting data, and check the order of dates in subtractions."],
    fns: ["DAYS", "DATEDIF"],
  },
];

export const ERROR_BY_ID = Object.fromEntries(ERRORS.map((e) => [e.id, e])) as Record<ErrorId, ExcelError>;
